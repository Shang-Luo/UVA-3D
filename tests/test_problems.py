"""Test-only geometry witnesses. No route hints are part of the problem file."""

import itertools
import unittest
from pathlib import Path

import numpy as np
from fastapi.testclient import TestClient
from pydantic import ValidationError

from backend.geometry import REACH, World
from backend.main import app
from backend.problems import CASES, Problem, builtin
from backend.route_check import HALF_HEIGHT


def checkpoints(problem):
    """Locate openings from physical dimensions, independently of their seed."""
    points = []
    rows = []
    for ob in problem.obstacles:
        tag = ob.id.split("-")[0]
        if tag == "sill":
            points.append((ob.x, ob.y, ob.h + 1.1, 1.5))
        if tag == "wall":
            points.append((ob.x, -np.sign(ob.y) * 4.5, 2.5, 1.5))
        if tag == "hurdle":
            points.append((ob.x, 0, 4.2, 1.5))
        if tag == "overhang":
            points.append((ob.x, 0, 1.05, 1.5))
        if tag == "cargo" and ob.y == ob.z == 0:
            points.append((ob.x, 0, 1.5 * ob.h, ob.w / 2 + 1))
        if tag == "bamboo":
            if not rows or abs(rows[-1][0].x - ob.x) > 1:
                rows.append([])
            rows[-1].append(ob)
    for row in rows:
        x = np.mean([o.x for o in row])
        ys = sorted(o.y for o in row)
        j = np.argmax(np.diff(ys))
        points.append((x, (ys[j] + ys[j + 1]) / 2, 2.5, 1.5))
    path = [(x + delta, y, z) for x, y, z, r in points for delta in (-r, r)]
    path.extend((x, y, z or 2.5) for x, y, z in (p.position for p in problem.waypoints))
    return sorted(path)


def blocked(world, a, b):
    start = np.array(a)
    delta = np.subtract(b, a)
    return any(
        world.sweep_part(j, start, delta, REACH, HALF_HEIGHT)
        for j in range(len(world.objects))
    )


class ProblemTests(unittest.TestCase):
    def test_simulation_presets_and_legacy_migration(self):
        with TestClient(app) as client:
            for key in ("slalom", "beacon", "vertical", "challenge"):
                self.assertEqual(client.get("/api/demo/" + key).json()["terrain"], key)
            for key in ("grid", "yard", "canyon"):
                self.assertEqual(client.get("/api/demo/" + key).status_code, 404)
                self.assertEqual(
                    client.get("/api/demo/" + key + "?layout=4").json()["terrain"], key
                )

    def test_catalog_and_seeded_paths(self):
        self.assertEqual(
            [v[0] for v in CASES.values()],
            [
                "直线飞行",
                "绕墙飞行",
                "高低避障",
                "窄门飞行",
                "串联双窄门飞行",
                "错位三窄门飞行",
                "竹林穿越",
                "集装箱穿越洞口",
                "窄门+竹林+窄门",
                "多任务协同",
            ],
        )
        for case in CASES:
            ids = set()
            for seed in range(9000000, 9000020):
                with self.subTest(case=case, seed=seed):
                    problem = builtin(case, seed)
                    self.assertEqual(problem, builtin(case, seed))
                    ids.add(problem.key)
                    scene = problem.scene()
                    self.assertEqual(len(scene.drones), 1)
                    self.assertFalse(scene.loop)
                    self.assertTrue(scene.ceiling.enabled)
                    world = World(scene)
                    path = [problem.start, *checkpoints(problem)]
                    self.assertEqual(
                        blocked(world, path[0], path[-1]), case != "straight"
                    )
                    for a, b in itertools.pairwise(path):
                        self.assertLessEqual(b[2], problem.ceiling)
                        self.assertFalse(blocked(world, a, b), (a, b))
                    for target in problem.waypoints:
                        if target.kind == "land":
                            x, y, _ = target.position
                            self.assertFalse(blocked(world, (x, y, 2.5), (x, y, 0)))
            self.assertEqual(len(ids), 20)

    def test_no_direct_floor_ceiling_or_edge_bypass(self):
        # Use the real nine-part swept body here. The conservative envelope
        # for the route witnesses above could overestimate a barrier's size.
        rot = np.eye(3)[None, :, :]
        for case in CASES:
            for seed in range(9000000, 9000020):
                problem = builtin(case, seed)
                world = World(problem.scene())
                x, _, altitude = problem.start

                def contact(a, b, world=world):
                    return world.collision(np.array([a]), np.array([b]), rot, rot)

                with self.subTest(case=case, seed=seed):
                    gx, gy, _ = problem.waypoints[0].position
                    self.assertEqual(
                        bool(contact(problem.start, (gx, gy, altitude))),
                        case != "straight",
                    )
                    if case == "straight":
                        continue
                    edge = (
                        min(
                            abs(o.y) - o.d / 2
                            for o in problem.obstacles
                            if o.id.startswith("boundary-") and o.x == 0
                        )
                        - 0.8
                    )
                    for z in (0.4, problem.ceiling):
                        self.assertTrue(contact((x, 0, z), (-x, 0, z)))
                        for sign in (-1, 1):
                            self.assertTrue(
                                contact((x, 0, z), (x, sign * (edge + 2), z))
                            )
                            if case != "wall":
                                self.assertTrue(
                                    contact((x, sign * edge, z), (-x, sign * edge, z))
                                )

    def test_boundaries_and_mandatory_sections(self):
        for case in CASES:
            for seed in (0, 9000000, 9000014, 2**31 - 1):
                problem = builtin(case, seed)
                h = problem.ceiling
                walls = [o for o in problem.obstacles if o.id.startswith("boundary-")]
                self.assertEqual(len(walls), 4)
                for wall in walls:
                    self.assertEqual(wall.z, 0)
                    self.assertGreater(wall.h, h)
                sides = sorted([w for w in walls if w.x == 0], key=lambda o: o.y)
                ends = sorted([w for w in walls if w.y == 0], key=lambda o: o.x)
                self.assertLess(sides[0].y, 0)
                self.assertGreater(sides[1].y, 0)
                self.assertLess(ends[0].x, problem.start[0])
                self.assertGreater(ends[1].x, problem.waypoints[-1].position[0])
                half = sides[1].y - sides[1].d / 2
                for side in sides:
                    for end in ends:
                        self.assertGreaterEqual(side.w / 2, abs(end.x))
                        self.assertGreaterEqual(end.d / 2, abs(side.y) - side.d / 2)
                # A full-width pair forces a climb and subsequent descent.
                if case in ("over_under", "mission"):
                    low, high = [
                        o
                        for o in problem.obstacles
                        if o.id.startswith(("hurdle-", "overhang-"))
                    ]
                    self.assertTrue(low.x < high.x and low.h > high.z)
                    self.assertEqual(low.z, 0)
                    self.assertGreater(high.h + high.z, h)
                    for wall in (low, high):
                        self.assertEqual(wall.y, 0)
                        self.assertEqual(wall.d, 2 * half)
                if case == "mission":
                    self.assertEqual(
                        [w.kind for w in problem.waypoints], ["land", "transit", "land"]
                    )
                # Cover the section at both the floor and ceiling. Check the
                # actual left/right joints too, not only the centreline.
                for sill in [o for o in problem.obstacles if o.id.startswith("sill-")]:
                    left, right, lintel = [
                        o
                        for o in problem.obstacles
                        if o.x == sill.x and o.id.startswith(("jamb-", "lintel-"))
                    ]
                    self.assertAlmostEqual(left.y - left.d / 2, -half)
                    self.assertAlmostEqual(right.y + right.d / 2, half)
                    self.assertAlmostEqual(left.y + left.d / 2, sill.y - sill.d / 2)
                    self.assertAlmostEqual(right.y - right.d / 2, sill.y + sill.d / 2)
                    self.assertEqual((lintel.y, lintel.d), (sill.y, sill.d))
                    self.assertTrue(sill.z == left.z == right.z == 0)
                    self.assertGreater(min(lintel.z + lintel.h, left.h, right.h), h)
                if case == "container_portal":
                    boxes = [o for o in problem.obstacles if o.kind == "container"]
                    self.assertEqual(len(boxes), 14)
                    self.assertEqual(
                        {(round(o.y / o.d), round(o.z / o.h)) for o in boxes},
                        {(y, z) for y in range(-2, 3) for z in range(3)} - {(0, 1)},
                    )
                    self.assertAlmostEqual(boxes[0].d * 5, 2 * half)
                    self.assertGreater(boxes[0].h * 3, h)

    def test_protocol_round_trip_and_no_controller_data(self):
        path = Path(__file__).resolve().parents[1] / "examples/gate.aeromap.json"
        sample = Problem.model_validate_json(path.read_bytes())
        self.assertEqual(
            sample.scene().model_dump(exclude={"problem"}),
            builtin("gate_one", 9000000).scene().model_dump(exclude={"problem"}),
        )
        self.assertEqual(sample, Problem.model_validate_json(sample.model_dump_json()))
        with TestClient(app) as client:
            file = sample.model_dump(mode="json")
            for patch in [
                {"version": 2},
                {"version": True},
                {"format": "other"},
                {"title": "  "},
                {"algorithm": "custom"},
                {"drones": []},
                {"ceiling": 1},
                {"waypoints": []},
                {"start": file["waypoints"][0]["position"]},
                {"start": [0, 0, 2.5]},
                {"obstacles": file["obstacles"] * 2},
                {
                    "waypoints": [
                        {"kind": "transit", "position": [0, 0, 2.5], "radius": 0.4}
                    ]
                },
            ]:
                with self.subTest(fields=patch.keys()):
                    self.assertEqual(
                        client.post(
                            "/api/testing/problem", json=file | patch
                        ).status_code,
                        422,
                    )
        with self.assertRaises(ValidationError):
            Problem.model_validate(file | {"ceiling": float("nan")})
