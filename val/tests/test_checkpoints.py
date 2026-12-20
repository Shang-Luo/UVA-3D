"""Exercise web imports without distributing any actual training results."""

import base64
import io
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.parse import quote

import numpy as np
from fastapi.testclient import TestClient

from backend.main import create_app


def checkpoint(kind="teacher", **extra):
    import torch

    from training.model import Policy

    state = Policy(kind).state_dict()
    buf = io.BytesIO()
    torch.save(
        {"kind": kind, "model": state, "steps": 125, "stage": "forest"} | extra, buf
    )
    return buf.getvalue()


class CheckpointTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        self.app = create_app(self.folder, self.folder / "runs")
        self.client = TestClient(self.app)
        self.addCleanup(self.client.close)

    def upload(self, content, name="模型 best.pt", **headers):
        return self.client.post(
            "/api/checkpoints",
            headers={
                "content-type": "application/octet-stream",
                "x-val-filename": quote(name),
                **headers,
            },
            content=content,
        )

    def models(self):
        return self.client.get("/api/checkpoints").json()

    def test_rejected_uploads_never_write_or_execute(self):
        self.assertEqual(self.upload(b"", "x.pt").status_code, 400)
        for name in ("../file.pt", "a.py", "a.pt.py", "a\\b.pt"):
            self.assertEqual(self.upload(b"raise RuntimeError", name).status_code, 400)
        self.assertEqual(
            self.upload(b"data", origin="https://elsewhere.example").status_code, 403
        )
        self.assertEqual(
            self.upload(b"data", **{"content-type": "text/plain"}).status_code, 415
        )
        with patch("val.weights.MAX_BYTES", 4):
            self.assertEqual(self.upload(b"12345").status_code, 413)
        with patch("val.weights.Network", side_effect=AssertionError) as loader:
            self.assertEqual(self.upload(b"not a checkpoint").status_code, 422)
            loader.assert_not_called()
        self.assertEqual(self.models(), [])
        self.assertEqual(list(self.folder.iterdir()), [])

    def test_identity_same_name_and_service_lifetime(self):
        first = checkpoint(
            args={"experiment_d": True, "eval_episodes": 3, "eval_seed": 12}
        )
        a = self.upload(first).json()
        self.assertEqual(a["model"], "teacher")
        self.assertEqual(a["name"], "模型 best.pt")
        self.assertTrue(a["experiment_d"])
        self.assertNotIn("validation", a)
        self.assertEqual(self.upload(first, "copy.PT").json(), a)
        b = self.upload(checkpoint("student")).json()
        c = self.upload(checkpoint("no_gru")).json()
        self.assertEqual(len({a["id"], b["id"], c["id"]}), 3)
        self.assertEqual(self.models(), [a, b, c])
        self.assertEqual(
            self.client.get("/val/api/catalog").json()["algorithms"][:3], [a, b, c]
        )
        self.assertEqual(list(self.folder.iterdir()), [])
        with TestClient(create_app(self.folder)) as other:
            self.assertEqual(other.get("/api/checkpoints").json(), [])

    def test_invalid_weights_and_missing_dependency(self):
        import torch

        self.assertEqual(self.upload(checkpoint(model={})).status_code, 422)
        from training.model import Policy

        state = Policy().state_dict()
        state["log_std"][0] = torch.nan
        self.assertEqual(self.upload(checkpoint(model=state)).status_code, 422)
        with patch("val.weights.Network", side_effect=ImportError):
            error = self.upload(checkpoint())
            self.assertEqual(error.status_code, 503)
            self.assertIn(
                "python -m pip install -r requirements.txt", error.json()["detail"]
            )
        self.assertEqual(self.models(), [])

    def test_validation_and_live_simulation_share_only_weights(self):
        meta = self.upload(checkpoint()).json()
        self.assertFalse((self.folder / "runs").exists())
        cfg = self.client.get("/val/api/preview/straight").json()
        cfg["algorithm"] = "custom"
        cfg["drones"][0]["yaw"] = 0
        cfg["loop"] = False
        for safety in (False, True):
            with self.client.websocket_connect("/val/ws") as ws:
                ws.send_json(
                    {
                        "algorithm": meta["id"],
                        "scope": "straight",
                        "count": 1,
                        "safety": safety,
                        "seconds": 1,
                    }
                )
                while True:
                    msg = ws.receive_json()
                    self.assertNotEqual(msg["type"], "error", msg)
                    if msg["type"] == "result":
                        row = msg["row"]
                    if msg["type"] == "complete":
                        break
            trace = self.client.get(f"/val/api/run/{row['run']}/0.json").json()
            self.assertEqual(meta, trace["algorithm"])
            self.assertEqual(safety, trace["safety"])
            self.assertEqual(len(trace["frames"]), 11)
            with self.client.websocket_connect("/ws/view") as ws:
                request = {"scene": cfg, "checkpoint": meta["id"], "safety": safety}
                for _ in range(2):
                    ws.send_json(request)
                    first = ws.receive_json()
                    self.assertEqual(first["tick"], 0)
                    self.assertFalse(first["needControl"])
                    self.assertNotIn("control", first)
                    for frame in trace["frames"][1:]:
                        for ticks in (7, 0, 13):
                            ws.send_json({"steps": ticks})
                            result = ws.receive_json()
                        np.testing.assert_allclose(
                            result["drones"][0]["position"], frame["pos"][0], atol=1e-5
                        )
                ws.send_json({"scene": cfg})
                self.assertTrue(ws.receive_json()["needControl"])

    def test_parallel_upload_matches_serial_trajectories(self):
        meta = self.upload(checkpoint()).json()

        def simulate(width):
            with self.client.websocket_connect("/val/ws") as ws:
                ws.send_json(
                    {
                        "algorithm": meta["id"],
                        "scope": "straight",
                        "parallel": width,
                        "count": 3,
                        "seconds": 1,
                    }
                )
                trajectories = {}
                live = {}
                while True:
                    message = ws.receive_json()
                    self.assertNotEqual(message["type"], "error", message)
                    if "snapshot" in message:
                        snap = message["snapshot"]
                        self.assertEqual(message["type"], "progress")
                        live.setdefault(message["seed"], []).append(snap)
                    if message["type"] == "result":
                        row = message["row"]
                        trace = self.client.get(
                            f"/val/api/run/{row['run']}/{row['index']}.json"
                        ).json()
                        trajectories[row["seed"]] = trace["frames"]
                        self.assertIn(row["seed"], live)
                        for snap in live[row["seed"]]:
                            i = round(snap["t"] * 10)
                            source, result = trace["frames"][i : i + 2]
                            self.assertEqual(
                                snap["scan"], trace["scans"][source["scan"]]
                            )
                            self.assertEqual(snap["hits"], source["hits"])
                            self.assertEqual(snap["decision"], result["decision"])
                            self.assertEqual(snap["executed"], result["executed"])
                    if message["type"] == "complete":
                        break
            self.assertEqual(len(trajectories), 3)
            return trajectories

        self.assertEqual(simulate(1), simulate(2))
        self.assertFalse(list(self.folder.rglob("*.pt")))

    def test_activation_trace_matches_policy_and_does_not_change_actions(self):
        import torch

        from val.catalog import Request
        from val.flight import Flight, Network, activation

        for kind, width in (("teacher", 128), ("student", 64), ("no_gru", 128)):
            with self.subTest(model=kind):
                net = Network(io.BytesIO(checkpoint(kind)))
                req = Request(algorithm="test", scope="bamboo")
                f = Flight(("bamboo", 9000000), req, {}, net)
                inputs = f.observation
                without_trace, state, details = net.predict(inputs, None, record=False)
                self.assertFalse(details)
                with torch.inference_mode():
                    expected = net.model(
                        net.tensor({k: v[:, None] for k, v in inputs.items()}, "cpu")
                    )
                f.advance()
                np.testing.assert_array_equal(f.hidden.numpy(), state.numpy())
                decision = f.frames[1]["decision"]
                np.testing.assert_allclose(
                    decision["action"], without_trace[0], atol=1e-5
                )
                self.assertAlmostEqual(
                    decision["risk"], expected["risk_logit"].sigmoid().item(), 5
                )
                for name, field in (("lidar", "z_lidar"), ("temporal", "h_seq")):
                    layer = decision["activations"][name]
                    codes = np.frombuffer(base64.b64decode(layer["i8"]), dtype=np.int8)
                    self.assertEqual(len(codes), width)
                    self.assertGreater(layer["peak"], 0)
                    np.testing.assert_allclose(
                        codes * (layer["peak"] / 127),
                        expected[field][0, 0].numpy(),
                        atol=layer["peak"] / 254 + 1e-6,
                    )
        self.assertEqual(activation(torch.zeros(8))["peak"], 0)

    def test_model_ids_cannot_select_arbitrary_paths_or_python(self):
        (self.folder / "test.py").write_text("raise AssertionError()")
        key = self.client.get("/val/api/catalog").json()["algorithms"][0]["id"]
        cfg = self.client.get("/val/api/preview/straight").json()
        cfg["algorithm"] = "custom"
        with self.client.websocket_connect("/ws/view") as ws:
            for bad in ["a.pt", "pt-" + "0" * 64, key]:
                ws.send_json({"scene": cfg, "checkpoint": bad})
                self.assertIn("error", ws.receive_json())
