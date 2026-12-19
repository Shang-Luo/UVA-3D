"""Regression tests for deferred execution, safety, replay and controller boundaries."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

from val.catalog import Request, plan, preview
from val.example import step
from val.flight import Flight
from val.server import serve


class ValidationTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.algorithms = self.root / "algorithms"
        self.algorithms.mkdir()
        self.runs = self.root / "runs"
        self.client = TestClient(serve(self.algorithms, self.runs))
        self.addCleanup(self.client.close)

    def algorithms_list(self):
        return self.client.get("/val/api/catalog").json()["algorithms"]

    def run_job(self, **options):
        job = {
            "scope": "empty",
            "algorithm": "example",
            "count": 2,
            "seconds": 1,
            **options,
        }
        events = []
        with self.client.websocket_connect("/val/ws") as ws:
            ws.send_json(job)
            while True:
                msg = ws.receive_json()
                events.append(msg)
                if msg["type"] in ("complete", "error", "stopped"):
                    return events

    def test_main_entry_also_serves_test_mode(self):
        from backend.main import app

        with TestClient(app) as client:
            self.assertEqual(client.get("/val/").status_code, 200)
            models = client.get("/val/api/catalog").json()["algorithms"]
            self.assertEqual(
                [m for m in models if m["kind"] == "pt"],
                client.get("/api/checkpoints").json(),
            )
            self.assertTrue(any(m["id"] == "example" for m in models))

    def test_preview_does_not_start_simulation_or_load_scripts(self):
        marker = self.root / "launched"
        (self.algorithms / "idle.py").write_text(f"open({str(marker)!r},'w').close()\n")
        with patch(
            "val.server.Flight", side_effect=AssertionError("implicit validation")
        ):
            self.assertTrue(self.client.get("/val/").is_success)
            self.assertEqual(self.algorithms_list()[0]["name"], "idle.py")
            self.assertTrue(self.client.get("/val/api/preview/forest").is_success)
        self.assertFalse(self.runs.exists())
        self.assertFalse(marker.exists())
        self.assertEqual(self.client.get("/val/algorithms/idle.py").status_code, 404)
        self.assertEqual(self.client.get("/val/api/run/bad/0.json").status_code, 404)
        self.assertEqual(self.run_job(algorithm="../idle.py")[-1]["type"], "error")

    def test_full_plan_and_independent_validation(self):
        req = Request(scope="all", algorithm="example")
        self.assertEqual(len(plan(req, {})), 107)
        jobs = plan(
            req, {"validation": {"stage": "forest", "count": 20, "seed": 2100000}}
        )
        self.assertEqual(len(jobs), 127)
        self.assertEqual(jobs[100], ("validation", "forest", 2100000))
        self.assertEqual(jobs[119], ("validation", "forest", 2100019))
        self.assertEqual(len(plan(req.model_copy(update={"scope": "canyon"}), {})), 1)

    def test_each_episode_gets_a_fresh_python_process_and_exact_observation(self):
        file = self.algorithms / "control.py"
        file.write_text(
            """
calls=0
def step(state):
    global calls
    calls+=1
    assert set(state)=={"drones"} and len(state["drones"])==1
    d=state["drones"][0]
    assert set(d)=={"id","sensors","beacon","samples"}
    assert set(d["beacon"])=={"kind","radius","relative"}
    assert "lidar" in d["sensors"]
    return {d["id"]:{"velocity":[calls/10,0,0],"message":"ok"}}
""",
            encoding="utf-8",
        )
        algorithm = self.algorithms_list()[0]
        events = self.run_job(algorithm=algorithm["id"], scope="scripted", safety=False)
        self.assertEqual(events[-1]["type"], "complete", events[-1])
        self.assertEqual(events[0]["total"], 2)
        self.assertIn("progress", [e["type"] for e in events])
        rows = [e["row"] for e in events if e["type"] == "result"]
        self.assertEqual([r["seed"] for r in rows], [9000000, 9000001])
        for i, row in enumerate(rows):
            run = row["run"]
            resp = self.client.get(f"/val/api/run/{run}/{i}.json")
            data = resp.json()
            self.assertEqual(data["stats"]["seed"], row["seed"])
            self.assertEqual(data["frames"][1]["executed"], [0.1, 0, 0])
            self.assertEqual(data["frames"][-1]["executed"], [1, 0, 0])
            self.assertTrue(data["stats"]["timeout"])
            self.assertEqual(len(data["scene"]["drones"]), 2)
            self.assertTrue(data["scans"])
            self.assertEqual(data["algorithm"], algorithm)
            self.assertFalse(data["safety"])
            self.assertEqual(
                self.client.get(f"/val/api/run/{run}/report.json").json()["rows"], rows
            )
        self.assertNotIn(str(file), resp.text)

    def test_abort_and_browser_callback(self):
        job = {
            "algorithm": "browser-" + "0" * 64,
            "browser_name": "ok.py",
            "scope": "pillar",
            "count": 1,
            "seconds": 1,
        }
        with self.client.websocket_connect("/val/ws") as ws:
            ws.send_json(job)
            ws.receive_json()
            ws.send_json({"type": "stop"})
            while (msg := ws.receive_json())["type"] == "progress":
                pass
            self.assertEqual(msg["type"], "stopped")
        with self.client.websocket_connect("/val/ws") as ws:
            ws.send_json(job)
            count = 0
            while True:
                packet = ws.receive_json()
                self.assertNotEqual(packet["type"], "error", packet)
                if packet["type"] == "init":
                    ws.send_json({"ready": True})
                if packet["type"] == "step":
                    count += 1
                    self.assertEqual(set(packet["state"]), {"drones"})
                    ws.send_json({"commands": {}})
                if packet["type"] == "complete":
                    break
            self.assertEqual(count, 10)

    def test_switch_bypasses_brake_but_preserves_collisions(self):
        inputs = []
        for safety in (False, True):
            job = Request(
                algorithm="example", scope="pillar", count=1, seconds=6, safety=safety
            )
            env = Flight(plan(job, {})[0], job, {})
            self.assertEqual(env.engine.cfg, preview("pillar", 9000000))
            inputs.append(json.dumps(env.state))
            while not env.advance(step(env.state)):
                pass
            result = env.result()
            if safety:
                self.assertGreater(result["stats"]["interventions"], 0)
                self.assertFalse(result["stats"]["collision"])
            else:
                self.assertEqual(result["stats"]["collision"], "obstacle")
                self.assertTrue(
                    all(
                        f["executed"] == f["command"] and not f["reason"]
                        for f in result["frames"][1:]
                    )
                )
        self.assertEqual(inputs[0], inputs[1])

    def test_invalid_algorithm_and_nonfinite_output(self):
        for text in [
            "x=1",
            "def step(s):return {'unknown':{}}",
            "def step(s):return {'UAV-01':{'velocity':[0,0,float('nan')]}}",
        ]:
            (self.algorithms / "broken.py").write_text(text)
            with self.subTest(text=text):
                events = self.run_job(algorithm=self.algorithms_list()[0]["id"])
                self.assertEqual(events[-1]["type"], "error")
                self.assertNotIn("result", [e["type"] for e in events])

    def test_editor_and_speed_cases(self):
        self.assertEqual(self.run_job(scope="speed")[-1]["type"], "complete")
        cfg = preview("speed", 0)
        events = self.run_job(scope="editor", scene=cfg.model_dump(mode="json"))
        self.assertEqual(events[-1]["type"], "complete")
        self.assertEqual(events[0]["total"], 1)
        self.assertEqual(self.run_job(scope="editor")[-1]["type"], "error")
