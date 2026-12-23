"""Regression tests for deferred execution, safety, replay and controller boundaries."""

import errno
import io
import json
import re
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile

import numpy as np
from fastapi.testclient import TestClient

from backend.catalog import Request, plan, preview
from backend.flight import Flight
from backend.main import app, create_app
from backend.problems import CASES, builtin
from backend.reports import BACKUP, store
from examples.example import step
from main import main


class ValidationTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.algorithms = self.root / "algorithms"
        self.algorithms.mkdir()
        self.runs = self.root / "runs"
        self.client = TestClient(create_app(self.algorithms, self.runs))
        self.addCleanup(self.client.close)

    def algorithms_list(self):
        return self.client.get("/api/testing/catalog").json()["algorithms"]

    def run_job(self, **options):
        job = {
            "scope": "straight",
            "algorithm": "example",
            "count": 2,
            "seconds": 1,
            **options,
        }
        events = []
        with self.client.websocket_connect("/ws/testing") as ws:
            ws.send_json(job)
            while True:
                msg = ws.receive_json()
                events.append(msg)
                if msg["type"] in ("complete", "error", "stopped"):
                    return events

    def test_replace_retries_share_violations_but_never_truncates_the_reader(self):
        path = self.root / "report.json"
        store(path, {"old": True})
        old_tmp = path.with_suffix(".tmp")
        old_tmp.write_text("prior run")
        replace = Path.replace
        attempts = []

        def busy(src, dest):
            self.assertNotEqual(src, old_tmp)
            self.assertEqual(src.parent, path.parent)
            self.assertEqual(json.loads(path.read_text()), {"old": True})
            attempts.append(src)
            if len(attempts) <= 3:
                exc = OSError("Windows sharing violation")
                exc.winerror = (5, 32, 33)[len(attempts) - 1]
                raise exc
            return replace(src, dest)

        with (
            patch.object(Path, "replace", busy),
            patch("backend.reports.sleep") as sleep,
        ):
            store(path, {"new": True})
        self.assertEqual(sleep.call_count, 3)
        self.assertEqual(old_tmp.read_text(), "prior run")
        self.assertEqual(json.loads(path.read_text()), {"new": True})
        self.assertFalse(list(self.root.glob(".*.tmp")))

        disk_full = OSError(errno.ENOSPC, "full")
        with (
            patch.object(Path, "replace", side_effect=disk_full) as write,
            self.assertRaises(OSError) as raised,
        ):
            store(path, {})
        self.assertIs(raised.exception, disk_full)
        write.assert_called_once()
        self.assertEqual(json.loads(path.read_text()), {"new": True})
        self.assertFalse(list(self.root.glob(".*.tmp")))

    def test_persistent_report_lock_preserves_parallel_results_and_api(self):
        replace = Path.replace

        def blocked(src, dest):
            if dest.name == "report.json" and dest.exists():
                raise PermissionError("locked by reader")
            return replace(src, dest)

        with patch.object(Path, "replace", blocked), patch("backend.reports.sleep"):
            events = self.run_job(count=4, parallel=2)
        self.assertEqual(events[-1]["type"], "complete", events[-1])
        self.assertIn(BACKUP, events[-1]["warning"])
        run = events[0]["id"]
        folder = self.runs / run
        self.assertEqual(json.loads((folder / "report.json").read_text())["rows"], [])
        api = f"/api/testing/run/{run}/report.json"
        report = self.client.get(api).json()
        self.assertEqual(report, json.loads((folder / BACKUP).read_text()))
        self.assertEqual([r["index"] for r in report["rows"]], [0, 1, 2, 3])
        self.assertFalse(list(folder.glob("*.tmp")))

        # After the handle closes, promote the complete backup without reruns.
        events = self.run_job(count=4, resume=run)
        self.assertEqual([e["type"] for e in events], ["started", "complete"])
        self.assertEqual(events[0]["rows"], report["rows"])
        self.assertFalse((folder / BACKUP).exists())
        self.assertEqual(
            json.loads((folder / "report.json").read_text())["rows"], report["rows"]
        )

    def test_resume_recovers_old_unreported_replay_and_runs_only_gaps(self):
        events = self.run_job(count=3)
        run = events[0]["id"]
        folder = self.runs / run
        path = folder / "report.json"
        report = json.loads(path.read_text())
        saved = report["rows"]
        # Simulate one recorded row, one missing job and one completed replay
        # which Windows prevented the old server from adding to the report.
        (folder / "1.json").unlink()
        store(path, {**report, "rows": saved[:1]})
        before = (folder / "2.json").stat().st_mtime_ns
        for overrides in (
            {"seconds": 2},
            {"seed": 99},
            {"count": 4},
            {"safety": False},
            {"scope": "wall"},
            {"resume": "../" + run},
            {"algorithm": "browser-" + "0" * 64, "browser_name": "other.py"},
        ):
            failed = self.run_job(**({"count": 3, "resume": run} | overrides))
            self.assertEqual(failed[0]["type"], "error")
            self.assertEqual(json.loads(path.read_text())["rows"], saved[:1])
        events = self.run_job(count=3, resume=run, parallel=5)
        self.assertEqual(events[0]["rows"], [saved[0], saved[2]])
        self.assertEqual(events[-1]["type"], "complete")
        self.assertEqual(
            [e["row"]["index"] for e in events if e["type"] == "result"], [1]
        )
        self.assertEqual((folder / "2.json").stat().st_mtime_ns, before)
        self.assertEqual(json.loads(path.read_text())["rows"], saved)

    def test_cli_requires_explicit_listen_address_and_port(self):
        host = ["--host", "localhost"]
        port = ["--port", "4321"]
        for args in (
            [],
            host,
            port,
            [str(self.algorithms)],
            ["--runs", str(self.runs)],
            ["--ho", "localhost", *port],
            [*host, "--po", "4321"],
            ["--host", "", *port],
            ["--host", "  ", *port],
            ["--host", "http://localhost", *port],
            ["--host", "localhost:4321", *port],
            [*host, "--port", "0"],
            [*host, "--port", "-1"],
            [*host, "--port", "65536"],
            [*host, "--port", "abc"],
        ):
            with (
                self.subTest(args=args),
                patch("sys.argv", ["main.py", *args]),
                patch("sys.stderr", new_callable=io.StringIO) as stderr,
                patch("main.uvicorn.run") as run,
            ):
                with self.assertRaises(SystemExit) as error:
                    main()
                self.assertEqual(error.exception.code, 2)
                self.assertIn("main.py", stderr.getvalue())
                run.assert_not_called()

    def test_cli_passes_operator_values_to_the_root_application(self):
        for host, port in (("localhost", 4321), ("127.0.0.1", 1), ("::1", 65535)):
            with (
                self.subTest(host=host, port=port),
                patch("sys.argv", ["main.py", "--host", host, "--port", str(port)]),
                patch("main.uvicorn.run") as run,
            ):
                main()
                run.assert_called_once()
                self.assertIs(run.call_args.args[0], app)
                self.assertEqual(run.call_args.kwargs["host"], host)
                self.assertEqual(run.call_args.kwargs["port"], port)

    def test_cli_controller_keeps_both_modes_on_the_same_app(self):
        script = self.algorithms / "custom.py"
        script.write_text("def step(state): return {}\n")
        args = [
            "main.py",
            str(script),
            "--runs",
            str(self.runs),
            "--host",
            "localhost",
            "--port",
            "3456",
        ]
        with (
            patch("sys.argv", args),
            patch("main.uvicorn.run") as run,
        ):
            main()
        self.assertEqual(run.call_args.kwargs["host"], "localhost")
        self.assertEqual(run.call_args.kwargs["port"], 3456)
        with TestClient(run.call_args.args[0]) as client:
            self.assertTrue(client.get("/").is_success)
            self.assertTrue(client.get("/api/demo/slalom").is_success)
            models = client.get("/api/testing/catalog").json()["algorithms"]
            self.assertEqual(models[0]["name"], "custom.py")
            self.assertFalse(self.runs.exists())

    def test_entry_html_is_fresh_and_loads_the_test_ui_with_the_simulator(self):
        root = self.client.get("/")
        for path in ("/", "/index.html"):
            with self.subTest(path=path):
                page = self.client.get(
                    path, headers={"If-Modified-Since": root.headers["last-modified"]}
                )
                self.assertEqual(page.status_code, 200)
                self.assertEqual(page.headers["cache-control"], "no-store")
                self.assertEqual(page.content, root.content)

        # A tab opened before an upgrade must not need a retired monitor chunk
        # to reach the preview. Check the actual prebuilt assets shipped to users.
        scripts = []
        assets = re.findall(r'(?:src|href)="(/assets/[^"]+)"', root.text)
        for path in assets:
            asset = self.client.get(path)
            self.assertEqual(asset.status_code, 200, path)
            if path.endswith(".js"):
                scripts.append(asset.text)
        self.assertTrue(
            any("/api/testing/preview/" in script for script in scripts),
            "Test mode is missing from the initial scripts",
        )

    def test_test_mode_is_part_of_the_root_ui_and_shared_model_library(self):
        with TestClient(app) as client:
            root = client.get("/")
            self.assertEqual(root.status_code, 200)
            for path in ("/val", "/val/", "/val/index.html", "/val/api/catalog"):
                self.assertEqual(
                    client.get(path, follow_redirects=False).status_code, 404
                )
            paths = {getattr(route, "path", None) for route in app.routes}
            self.assertIn("/ws/testing", paths)
            self.assertNotIn("/val/ws", paths)
            example = client.get("/api/example?name=example")
            self.assertEqual(example.status_code, 200)
            self.assertIn("def step(state)", example.text)
            models = client.get("/api/testing/catalog").json()["algorithms"]
            self.assertEqual(
                [m for m in models if m["kind"] == "pt"],
                client.get("/api/checkpoints").json(),
            )
            self.assertTrue(any(m["id"] == "example" for m in models))

    def test_download_ships_main_app_and_excludes_private_data(self):
        response = self.client.get("/api/download")
        self.assertEqual(response.status_code, 200)
        with ZipFile(io.BytesIO(response.content)) as archive:
            names = {n.removeprefix("AeroSwarm/") for n in archive.namelist()}
            self.assertTrue(
                {
                    "main.py",
                    "backend/testing.py",
                    "backend/algorithm_worker.py",
                    "backend/reports.py",
                    "backend/checkpoints.py",
                    "src/testing/monitor.tsx",
                    "src/test-mode.tsx",
                    "examples/example.py",
                    "tests/test_validation.py",
                    "docs/testing.md",
                    "dist/index.html",
                    "algorithms/.gitkeep",
                }.issubset(names)
            )
            self.assertFalse(any(n.startswith(("val/", "runs/")) for n in names))
            self.assertEqual(
                {n for n in names if n.startswith("algorithms/")},
                {"algorithms/.gitkeep"},
            )
            self.assertFalse(any(n.endswith((".pt", ".pth", ".npz")) for n in names))

    def test_preview_does_not_start_simulation_or_load_scripts(self):
        marker = self.root / "launched"
        (self.algorithms / "idle.py").write_text(f"open({str(marker)!r},'w').close()\n")
        with patch(
            "backend.parallel.Flight", side_effect=AssertionError("implicit validation")
        ):
            self.assertTrue(self.client.get("/").is_success)
            self.assertEqual(self.algorithms_list()[0]["name"], "idle.py")
            self.assertTrue(self.client.get("/api/testing/preview/bamboo").is_success)
        self.assertFalse(self.runs.exists())
        self.assertFalse(marker.exists())
        self.assertEqual(self.client.get("/algorithms/idle.py").status_code, 404)
        self.assertEqual(
            self.client.get("/api/testing/run/bad/0.json").status_code, 404
        )
        self.assertEqual(self.run_job(algorithm="../idle.py")[-1]["type"], "error")

    def test_full_plan_and_independent_validation(self):
        req = Request(scope="all", algorithm="example")
        jobs = plan(req)
        self.assertEqual(len(jobs), 200)
        self.assertEqual(jobs[0], ("straight", 9000000))
        self.assertEqual(jobs[-1], ("mission", 9000019))
        catalog = self.client.get("/api/testing/catalog").json()
        self.assertEqual([x["id"] for x in catalog["cases"]], list(CASES))
        self.assertEqual(set(catalog), {"cases", "algorithms"})
        for obsolete in (
            "validation",
            "canyon",
            "editor",
            "forest",
            "scripted",
            "speed",
            "gate",
            "empty",
            "pillar",
            "challenge",
        ):
            with self.assertRaises(ValueError):
                plan(req.model_copy(update={"scope": obsolete}))
            self.assertEqual(
                self.client.get("/api/testing/preview/" + obsolete).status_code, 404
            )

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
        events = self.run_job(algorithm=algorithm["id"], scope="mission", safety=False)
        self.assertEqual(events[-1]["type"], "complete", events[-1])
        self.assertEqual(events[0]["total"], 2)
        self.assertIn("progress", [e["type"] for e in events])
        rows = [e["row"] for e in events if e["type"] == "result"]
        self.assertEqual([r["seed"] for r in rows], [9000000, 9000001])
        for i, row in enumerate(rows):
            run = row["run"]
            resp = self.client.get(f"/api/testing/run/{run}/{i}.json")
            data = resp.json()
            self.assertEqual(data["stats"]["seed"], row["seed"])
            self.assertEqual(data["frames"][1]["executed"], [0.1, 0, 0])
            self.assertEqual(data["frames"][-1]["executed"], [1, 0, 0])
            self.assertTrue(data["stats"]["timeout"])
            self.assertEqual(len(data["scene"]["drones"]), 1)
            self.assertTrue(data["scans"])
            self.assertEqual(data["algorithm"], algorithm)
            self.assertFalse(data["safety"])
            self.assertEqual(
                self.client.get(f"/api/testing/run/{run}/report.json").json()["rows"],
                rows,
            )
        self.assertNotIn(str(file), resp.text)

    def test_abort_and_browser_callback(self):
        job = {
            "algorithm": "browser-" + "0" * 64,
            "browser_name": "ok.py",
            "scope": "wall",
            "count": 1,
            "seconds": 1,
        }
        with self.client.websocket_connect("/ws/testing") as ws:
            ws.send_json(job)
            started = ws.receive_json()
            self.assertEqual(started["type"], "started")
            ws.send_json({"type": "stop"})
            # Progress or interpreter setup may already be in the socket when
            # the stop arrives. No control step or result may follow.
            while (msg := ws.receive_json())["type"] in ("progress", "init"):
                self.assertEqual(msg.get("slot", 0), 0)
            self.assertEqual(msg["type"], "stopped")
            folder = self.runs / started["id"]
            self.assertEqual(
                json.loads((folder / "report.json").read_text())["rows"], []
            )
            self.assertFalse(list(folder.glob("[0-9]*.json")))
        with self.client.websocket_connect("/ws/testing") as ws:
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

    def test_parallel_slots_and_out_of_order_replays(self):
        # Hold each first request until BOTH simulators are live, then
        # deliberately complete slot 1 first. Each script has distinct commands.
        job = {
            "algorithm": "browser-" + "0" * 64,
            "browser_name": "demo.py",
            "scope": "straight",
            "count": 2,
            "parallel": 2,
            "seconds": 1,
            "safety": False,
        }
        rows = []
        started = set()
        steps = [0, 0]
        progress = []
        with self.client.websocket_connect("/ws/testing") as ws:
            ws.send_json(job)
            while True:
                msg = ws.receive_json()
                typ = msg["type"]
                self.assertNotEqual(typ, "error", msg)
                if typ == "progress":
                    progress.append(msg)
                if typ == "init":
                    started.add(msg["slot"])
                    if len(started) == 2:
                        ws.send_json({"ready": True, "slot": 1})
                if typ == "step":
                    slot = msg["slot"]
                    self.assertEqual(set(msg["state"]), {"drones"})
                    steps[slot] += 1
                    ws.send_json(
                        {
                            "slot": slot,
                            "commands": {"UAV-01": {"velocity": [slot + 1, 0, 0]}},
                        }
                    )
                if typ == "result":
                    rows.append(msg["row"])
                    self.assertEqual(msg["done"], len(rows))
                    if len(rows) == 1:
                        ws.send_json({"ready": True, "slot": 0})
                if typ == "complete":
                    break
        self.assertEqual(steps, [10, 10])
        self.assertEqual([r["index"] for r in rows], [1, 0])
        self.assertEqual(max(len(m["active"]) for m in progress), 2)
        self.assertEqual(
            [m["done"] for m in progress], sorted(m["done"] for m in progress)
        )
        folder = self.runs / rows[0]["run"]
        report = json.loads((folder / "report.json").read_text())
        self.assertEqual(report["rows"], rows[::-1])
        for r in rows:
            trace = json.loads((folder / f"{r['index']}.json").read_text())
            self.assertEqual(trace["stats"]["seed"], 9000000 + r["index"])
            self.assertTrue(trace["stats"]["timeout"])
            self.assertEqual(trace["frames"][1]["executed"], [r["index"] + 1, 0, 0])

    def test_parallel_limits_native_and_stop(self):
        for value in (0, 9, 1.5, True):
            self.assertEqual(self.run_job(parallel=value)[-1]["type"], "error")
        self.assertFalse(self.runs.exists())
        events = self.run_job(parallel=2, count=3)
        self.assertFalse(any("snapshot" in e for e in events))
        self.assertEqual(events[-1]["type"], "complete", events[-1])
        self.assertEqual(
            sorted(e["row"]["seed"] for e in events if e["type"] == "result"),
            [9000000, 9000001, 9000002],
        )
        self.assertEqual(
            self.run_job(scope="straight", count=1, parallel=8)[0]["parallel"], 1
        )
        with self.client.websocket_connect("/ws/testing") as ws:
            ws.send_json(
                {
                    "scope": "straight",
                    "count": 4,
                    "parallel": 2,
                    "algorithm": "browser-" + "0" * 64,
                    "browser_name": "demo.py",
                }
            )
            while True:
                event = ws.receive_json()
                self.assertNotEqual(event["type"], "error", event)
                if event["type"] == "init":
                    break
            ws.send_json({"type": "stop"})
            while (event := ws.receive_json())["type"] in ("init", "progress"):
                pass
            self.assertEqual(event["type"], "stopped")
        self.assertEqual(self.run_job(count=1)[-1]["type"], "complete")

    def test_rate_limit_independent_of_brake_and_physics(self):
        class Policy:
            def predict(self, obs, hidden):
                return np.array([[1, 0, 1]]), None, {}

        for network in (None, Policy()):
            for limit in (True, False, None):
                for safety in (True, False):
                    req = Request(
                        algorithm="example",
                        scope="straight",
                        seconds=1,
                        safety=safety,
                        rate_limit=limit,
                    )
                    env = Flight(plan(req)[0], req, {}, network)
                    expected = network is not None if limit is None else limit
                    self.assertEqual(env.rate_limit, expected)
                    env.advance({"UAV-01": {"velocity": [2, 0, 1]}})
                    frame = env.frames[1]
                    decision = frame["decision"]
                    self.assertEqual(decision["slew"], expected)
                    self.assertEqual(decision["desired"], [2, 0, 1])
                    self.assertEqual(
                        frame["command"], [0.2, 0, 0.1] if expected else [2, 0, 1]
                    )
                    self.assertLessEqual(np.linalg.norm(frame["vel"][0]), 0.551)
                    self.assertEqual(env.result()["rate_limit"], expected)

    def test_rate_limit_recorded_in_manifest_and_replay(self):
        self.assertEqual(self.run_job(rate_limit="off")[-1]["type"], "error")
        for enabled in (True, False):
            events = self.run_job(scope="straight", rate_limit=enabled, safety=False)
            row = next(e["row"] for e in events if e["type"] == "result")
            folder = self.runs / row["run"]
            report = json.loads((folder / "report.json").read_text())
            trace = json.loads((folder / "0.json").read_text())
            self.assertEqual(report["config"]["rate_limit"], enabled)
            self.assertEqual(trace["rate_limit"], enabled)
            self.assertEqual(trace["frames"][1]["decision"]["slew"], enabled)
            self.assertEqual(row["interventions"], 0)

    def test_turn_preserves_script_speed_and_rate_limits(self):
        req = Request(
            algorithm="example", scope="straight", safety=False, rate_limit=True
        )
        env = Flight(plan(req)[0], req, {})
        previous = np.array([9.6, 0.0, 7.2], dtype=np.float32)
        env.previous[0] = previous
        env.advance({"UAV-01": {"velocity": [12, 0, 0]}})
        dispatched = np.array(env.frames[1]["executed"])
        self.assertLessEqual(np.linalg.norm(dispatched), 12.00001)
        self.assertLessEqual(np.linalg.norm((dispatched - previous)[:2]), 0.20001)
        self.assertLessEqual(abs(dispatched[2] - previous[2]), 0.10001)
        np.testing.assert_allclose(dispatched, [9.63333, 0, 7.1], atol=1e-5)

    def test_switch_bypasses_brake_but_preserves_collisions(self):
        inputs = []
        for safety in (False, True):
            job = Request(
                algorithm="example", scope="wall", count=1, seconds=6, safety=safety
            )
            env = Flight(plan(job)[0], job, {})
            self.assertEqual(env.engine.cfg, preview("wall", 9000000))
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

    def test_problem_import_validation_matches_preview(self):
        data = builtin("gate_offset", 104).model_dump(mode="json")
        res = self.client.post("/api/testing/problem", json=data)
        self.assertEqual(res.status_code, 200)
        self.assertFalse(self.runs.exists())
        file = res.json()
        events = self.run_job(scope=file["id"], problem=file["problem"], count=20)
        self.assertEqual(events[-1]["type"], "complete", events[-1])
        self.assertEqual(events[0]["total"], 1)
        row = next(e["row"] for e in events if e["type"] == "result")
        trace = self.client.get(f"/api/testing/run/{row['run']}/0.json").json()
        self.assertEqual(trace["scene"], file["scene"])
        self.assertEqual(row["case"], file["id"])
        self.assertEqual(self.run_job(scope=file["id"])[-1]["type"], "error")
        for scope in ("all", "straight", "user-other"):
            self.assertEqual(
                self.run_job(scope=scope, problem=data)[-1]["type"], "error"
            )
