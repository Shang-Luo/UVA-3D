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
from training.adapter import ACCELERATION_SPACE, VELOCITY_SPACE


def checkpoint(kind="teacher", *, acceleration=False, velocity40=False, **extra):
    import torch

    from training.model import Policy

    state = Policy(kind, acceleration=acceleration, velocity40=velocity40).state_dict()
    if velocity40:
        extra.setdefault("format", "velocity-course-v1")
        extra.setdefault("action_space", VELOCITY_SPACE)
        # tanh(atanh(0.75)) * 2 gives a 1.5 m/s forward speed.
        state["actor.2.weight"].zero_()
        state["actor.2.bias"].copy_(torch.atanh(torch.tensor([0.75, 0.0, 0.0])))
    if acceleration:
        extra.setdefault("action_space", ACCELERATION_SPACE)
        # Fixed mean. The reference radial projection gives exactly 3.3 m/s².
        state["actor.2.weight"].zero_()
        state["actor.2.bias"].copy_(torch.tensor([0.75, 0.0, 0.0]))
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

    def test_action_contract_is_checked_for_web_and_local_models(self):
        for data in (
            checkpoint(action_space=ACCELERATION_SPACE),
            checkpoint(action_space=VELOCITY_SPACE),
            checkpoint(velocity40=True, action_space=None),
            checkpoint(velocity40=True, args={"action_space": ACCELERATION_SPACE}),
            checkpoint(acceleration=True, action_space=None),
            checkpoint(acceleration=True, action_space="unknown"),
            checkpoint(acceleration=True, args={"action_space": "unknown"}),
        ):
            response = self.upload(data)
            self.assertEqual(response.status_code, 422)
            self.assertIn("动作类型", response.json()["detail"])
        self.assertEqual(self.models(), [])
        for kind in ("teacher", "student", "no_gru"):
            data = checkpoint(kind, acceleration=True)
            meta = self.upload(data, "renamed.pt").json()
            self.assertEqual(meta["model"], kind)
            self.assertEqual(meta["action_space"], "acceleration_flu_mps2_v1")
            self.assertEqual(meta["max_accel"], 5.5)
            name = kind + ".pt"
            (self.folder / name).write_bytes(data)
            local = next(m for m in self.models() if m["name"] == name)
            self.assertEqual(local["action_space"], meta["action_space"])
            self.assertEqual(local["sha256"], meta["sha256"])
            _, _, net = self.app.state.models.resolve(local["id"])
            self.assertTrue(net.acceleration)

    def test_velocity_course_import_worker_and_live_use_velocity_units(self):
        from backend.catalog import Request, preview
        from backend.flight import Flight, Network
        from backend.parallel import policy_bytes

        payload = checkpoint(velocity40=True, stage="09", args={"ego": 40})
        meta = self.upload(payload, "renamed.pt").json()
        self.assertEqual(meta["action_space"], "velocity_flu_mps_v1")
        self.assertNotIn("max_accel", meta)
        (self.folder / "course.pt").write_bytes(payload)
        local = next(m for m in self.models() if m["name"] == "course.pt")
        self.assertEqual(local["action_space"], meta["action_space"])
        _, _, net = self.app.state.models.resolve(local["id"])
        worker = Network(io.BytesIO(policy_bytes(net)))
        self.assertFalse(worker.acceleration)
        self.assertTrue(worker.velocity40)
        req = Request(algorithm=meta["id"], scope="wall", safety=False)
        job = ("wall", req.seed)
        f = Flight(job, req, meta, worker)
        self.assertFalse(f.rate_limit)
        self.assertEqual(f.observation["ego"].shape, (1, 40))
        with (
            patch("backend.flight._approach", side_effect=AssertionError),
            patch("backend.flight._slew", side_effect=AssertionError),
            patch("training.brake.Brake.apply", side_effect=AssertionError),
            patch("backend.engine.limit_ascent", side_effect=AssertionError),
            self.client.websocket_connect("/ws/view") as ws,
        ):
            ws.send_json(
                {
                    "scene": preview(*job).model_dump(mode="json"),
                    "checkpoint": meta["id"],
                    "safety": False,
                }
            )
            self.assertTrue(ws.receive_json()["loaded"])
            for i in range(6):
                f.advance()
                if i == 0:
                    self.assertEqual(f.frames[-1]["decision"]["action"], [0.75, 0, 0])
                    self.assertEqual(f.frames[-1]["executed"], [1.5, 0, 0])
                ego = f.observation["ego"][0]
                state = f.states[0]
                np.testing.assert_allclose(
                    ego[22:25], f.previous[0] @ state.rotation / 3
                )
                np.testing.assert_allclose(ego[34:37], state.velocity / 6)
                np.testing.assert_allclose(ego[37:40], state.rotation[2])
                ws.send_json({"steps": 20})
                live = ws.receive_json()
                np.testing.assert_array_equal(
                    live["drones"][0]["position"], f.engine.pos[0]
                )
        self.assertEqual(f.result()["limits"]["xy"], 2)
        self.assertEqual(f.result()["stats"]["interventions"], 0)

    def test_velocity_course_switches_are_independent(self):
        from backend.catalog import Request
        from backend.flight import Flight, Network

        net = Network(io.BytesIO(checkpoint(velocity40=True)))
        for safety, rate in ((False, True), (True, False), (True, True)):
            req = Request(
                algorithm="test", scope="wall", safety=safety, rate_limit=rate
            )
            f = Flight(("wall", req.seed), req, {}, net)
            with patch.object(
                f.brake, "apply", return_value=(np.zeros(3), "swept_brake")
            ) as brake:
                f.advance()
            self.assertEqual(brake.called, safety)
            frame = f.frames[-1]
            self.assertEqual(frame["decision"]["slew"], rate)
            self.assertEqual(frame["executed"], [0, 0, 0] if safety else [0.2, 0, 0])

    def test_velocity_course_retains_transit_action_but_clears_takeoff(self):
        from backend.catalog import Request
        from backend.flight import Flight, Network
        from backend.model import Waypoint
        from backend.problems import Problem

        problem = Problem(
            format="aeroswarm.problem",
            version=1,
            title="复飞",
            description="中途点、降落、再起飞",
            start=(0, 0, 2),
            ceiling=5,
            obstacles=[],
            waypoints=[
                Waypoint(kind="transit", position=(1, 0, 2), radius=0.45),
                Waypoint(kind="land", position=(2.5, 0, 0), radius=0.7),
                Waypoint(kind="transit", position=(5, 0, 2.5), radius=0.45),
            ],
        )
        request = Request(
            algorithm="test", scope=problem.key, problem=problem, safety=False
        )
        net = Network(io.BytesIO(checkpoint(velocity40=True)))
        f = Flight((request.scope, request.seed), request, {}, net)
        transit = False
        for _ in range(180):
            manual = f.valid[0]
            done = f.advance()
            if f.info["switched"][0] and manual:
                self.assertGreater(np.linalg.norm(f.previous), 1)
                transit = True
            if not manual and f.valid[0]:
                self.assertTrue(transit)
                np.testing.assert_array_equal(f.observation["ego"][0, 22:25], [0, 0, 0])
                return
            if done:
                break
        self.fail("automatic relaunch did not return control to the model")

    def test_direct_acceleration_matches_live_and_worker_and_bypasses_velocity(self):
        from backend.catalog import Request, preview
        from backend.flight import Flight, Network
        from backend.parallel import policy_bytes

        meta = self.upload(checkpoint(acceleration=True)).json()
        _, _, net = self.app.state.models.resolve(meta["id"])
        worker = Network(io.BytesIO(policy_bytes(net)))
        req = Request(
            algorithm=meta["id"],
            scope="straight",
            seconds=1,
            safety=True,
            rate_limit=True,
        )
        job = ("straight", req.seed)
        f = Flight(job, req, meta, worker)
        self.assertEqual(f.observation["ego"].shape, (1, 40))
        np.testing.assert_array_equal(f.observation["ego"][0, 34:], [0, 0, 0, 0, 0, 1])
        with (
            patch("backend.flight.protect", side_effect=AssertionError),
            patch("backend.flight._slew", side_effect=AssertionError),
            patch("backend.engine.Engine.guidance", side_effect=AssertionError),
            patch("backend.engine.limit_ascent", side_effect=AssertionError),
            self.client.websocket_connect("/ws/view") as ws,
        ):
            cfg = preview(*job).model_dump(mode="json")
            ws.send_json({"scene": cfg, "checkpoint": meta["id"], "safety": True})
            self.assertTrue(ws.receive_json()["loaded"])
            for i in range(10):
                f.advance()
                if i == 0:
                    frame = f.frames[-1]
                    self.assertEqual(frame["decision"]["action"], [3.3, 0, 0])
                    self.assertEqual(frame["executed"], [3.3, 0, 0])
                    self.assertEqual(frame["applied_ticks"], 20)
                    np.testing.assert_allclose(f.engine.vel, [[0.33, 0, 0]], atol=1e-6)
                    rot = f.states[0].rotation
                    ego = f.observation["ego"][0]
                    np.testing.assert_allclose(ego[22:25], 0.6 * rot[0], atol=1e-6)
                    np.testing.assert_allclose(ego[34:37], f.states[0].velocity / 6)
                    np.testing.assert_allclose(ego[37:40], rot[2])
                for steps in (7, 13):
                    ws.send_json({"steps": steps})
                    live = ws.receive_json()
                self.assertFalse(live["needControl"])
                np.testing.assert_array_equal(
                    live["drones"][0]["position"], f.engine.pos[0]
                )
        self.assertGreater(np.linalg.norm(f.engine.vel), 2)
        self.assertFalse(f.safety or f.rate_limit)
        self.assertEqual(f.result()["stats"]["interventions"], 0)
        self.assertEqual(f.result()["limits"], {"max_accel": 5.5, "step": 0.1})

    def test_acceleration_ceiling_is_a_contact_even_with_legacy_defaults(self):
        import torch

        from training.model import Policy

        state = Policy(acceleration=True).state_dict()
        state["actor.2.weight"].zero_()
        state["actor.2.bias"].copy_(torch.tensor([0.0, 0.0, 2.0]))
        meta = self.upload(checkpoint(acceleration=True, model=state)).json()
        with self.client.websocket_connect("/ws/testing") as ws:
            ws.send_json(
                {"algorithm": meta["id"], "scope": "straight", "count": 1, "seconds": 3}
            )
            while True:
                event = ws.receive_json()
                self.assertNotEqual(event["type"], "error", event)
                if event["type"] == "result":
                    row = event["row"]
                if event["type"] == "complete":
                    break
        self.assertEqual(row["collision"], "ceiling")
        self.assertEqual(row["interventions"], 0)
        api = "/api/testing/run/" + row["run"]
        config = self.client.get(api + "/report.json").json()["config"]
        trace = self.client.get(api + "/0.json").json()
        for data in (config, trace):
            self.assertIs(data["safety"], False)
            self.assertIs(data["rate_limit"], False)
        self.assertEqual(trace["contact"][1], "禁飞高度")
        self.assertEqual(trace["frames"][-1]["t"], row["time"])
        self.assertLess(trace["frames"][-1]["applied_ticks"], 20)

    def test_acceleration_yields_to_automatic_landing_and_relaunch(self):
        from backend.model import Aircraft, Scene, Waypoint
        from training.env import Env

        scene = Scene(
            drones=[Aircraft(id="one", start=(0, 0, 2))],
            obstacles=[],
            waypoints=[
                Waypoint(kind="land", position=(1, 0, 0), radius=0.6),
                (2, 0, 2),
            ],
        )
        env = Env(scene=scene, acceleration=True, max_steps=160)
        env.reset(6)
        phases = set()
        for _ in range(160):
            # Counter the residual climb after automatic takeoff.
            dz = -0.24 if "takeoff" in phases else 0
            _, _, end, cut, info = env.step([[1, 0, dz]])
            phases.add(env.engine.missions[0].phase)
            if not info["valid"][0]:
                self.assertEqual(info["applied_ticks"], 0)
                np.testing.assert_array_equal(env.previous, np.zeros((1, 3)))
            if end or cut:
                break
        self.assertTrue(info["success"])
        self.assertTrue({"landed", "takeoff", "complete"} <= phases)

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
        with patch("backend.checkpoints.MAX_BYTES", 4):
            self.assertEqual(self.upload(b"12345").status_code, 413)
        with patch("backend.checkpoints.Network", side_effect=AssertionError) as loader:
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
            self.client.get("/api/testing/catalog").json()["algorithms"][:3], [a, b, c]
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
        with patch("backend.checkpoints.Network", side_effect=ImportError):
            error = self.upload(checkpoint())
            self.assertEqual(error.status_code, 503)
            self.assertIn(
                "python -m pip install -r requirements.txt", error.json()["detail"]
            )
        self.assertEqual(self.models(), [])

    def test_validation_and_live_simulation_share_only_weights(self):
        meta = self.upload(checkpoint()).json()
        self.assertFalse((self.folder / "runs").exists())
        cfg = self.client.get("/api/testing/preview/straight").json()
        cfg["algorithm"] = "custom"
        cfg["drones"][0]["yaw"] = 0
        cfg["loop"] = False
        for safety in (False, True):
            with self.client.websocket_connect("/ws/testing") as ws:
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
            trace = self.client.get(f"/api/testing/run/{row['run']}/0.json").json()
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
            with self.client.websocket_connect("/ws/testing") as ws:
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
                            f"/api/testing/run/{row['run']}/{row['index']}.json"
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

        from backend.catalog import Request
        from backend.flight import Flight, Network, activation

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
        key = self.client.get("/api/testing/catalog").json()["algorithms"][0]["id"]
        cfg = self.client.get("/api/testing/preview/straight").json()
        cfg["algorithm"] = "custom"
        with self.client.websocket_connect("/ws/view") as ws:
            for bad in ["a.pt", "pt-" + "0" * 64, key]:
                ws.send_json({"scene": cfg, "checkpoint": bad})
                self.assertIn("error", ws.receive_json())
