"""Scene definition. World coordinates are east, north, up in metres."""

import json
from math import atan2, inf, pi
from pathlib import Path
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator

DIMENSIONS = json.loads(Path(__file__).with_name("dimensions.json").read_text())
AIRFRAME = DIMENSIONS["aircraft"]
SIZES = DIMENSIONS["obstacles"]
Terrain = Literal["canyon", "yard", "grid", "slalom", "beacon", "vertical", "challenge"]
HZ = 200
RATES = dict(
    tof=20,
    lidar=10,
    imu=200,
    flow=50,
    alt=50,
    neighbors=10,
    radio=10,
    rgb=30,
    depth=30,
    uwb=10,
    vision=30,
    gps=5,
    baro=20,
    mag=20,
)
AXES = dict(
    front=(1, 0, 0),
    back=(-1, 0, 0),
    left=(0, 1, 0),
    right=(0, -1, 0),
    up=(0, 0, 1),
    down=(0, 0, -1),
)
MAP_HALF = 200
Coordinate = Annotated[float, Field(ge=-MAP_HALF, le=MAP_HALF)]
Height = Annotated[float, Field(ge=0.4, le=60)]
Position = tuple[Coordinate, Coordinate, Height]
Size = Annotated[float, Field(ge=0.1, le=80)]
Identity = Annotated[str, Field(pattern=r"^[a-zA-Z0-9_-]{1,24}$")]


class Model(BaseModel):
    model_config = ConfigDict(allow_inf_nan=False, extra="forbid")


class Sensor(Model):
    hz: int = Field(ge=1, le=200)
    enabled: bool = True
    directions: list[str] = Field(default_factory=list, max_length=6)


def sensors():
    return {
        k: Sensor(
            hz=v,
            enabled=k in list(RATES)[:7],
            directions=list(AXES)
            if k == "tof"
            else ["front"]
            if k in ("rgb", "depth")
            else [],
        )
        for k, v in RATES.items()
        if k != "vision"
    }


class Aircraft(Model):
    id: Identity
    start: Position
    yaw: float = Field(default=1.24, ge=-100, le=100)
    battery: float = Field(default=100, ge=0, le=100)
    sensors: dict[str, Sensor] = Field(default_factory=sensors)

    @model_validator(mode="after")
    def validate_sensors(self):
        if set(self.sensors) != set(RATES) - {"vision"}:
            raise ValueError("传感器配置不完整")
        for name, s in self.sensors.items():
            cap = {"tof": 6, "rgb": 4, "depth": 4}.get(name, 0)
            if (
                not int(cap > 0) <= len(s.directions) <= cap
                or len(set(s.directions)) != len(s.directions)
                or set(s.directions) - AXES.keys()
            ):
                raise ValueError("安装方向无效")
        return self


class Obstacle(Model):
    id: Identity
    kind: Literal["box", "column", "container", "rock"]
    x: Coordinate
    y: Coordinate
    z: float = Field(default=0, ge=0, le=60)  # bottom
    w: Size
    d: Size
    h: Size
    # Degrees about east, north, up. Missing in scenes saved before rotation.
    rotation: tuple[float, float, float] = (0, 0, 0)

    @model_validator(mode="after")
    def check_rotation(self):
        if self.round and any(a % 90 for a in self.rotation):
            raise ValueError("圆柱体与岩柱只支持 90° 整数倍的翻转")
        return self

    @property
    def round(self):
        return self.kind in ("column", "rock")


class Waypoint(Model):
    kind: Literal["transit", "land"]
    position: tuple[Coordinate, Coordinate, Annotated[float, Field(ge=0, le=60)]]
    radius: float = Field(ge=0.1, le=20)

    @model_validator(mode="after")
    def validate_height(self):
        if self.kind == "land" and self.position[2] != 0:
            raise ValueError("降落点必须位于地面")
        if self.kind == "transit" and self.position[2] < 0.4:
            raise ValueError("中途点高度至少为 0.4 米")
        return self


class FlightCeiling(Model):
    enabled: bool = False
    height: Height = 6

    @property
    def limit(self):
        return self.height if self.enabled else inf


class ProblemInfo(Model):
    title: str = Field(min_length=1, max_length=40)
    description: str = Field(default="", max_length=200)

    @model_validator(mode="after")
    def valid_title(self):
        if not self.title.strip() or not self.title.isprintable():
            raise ValueError("题目名称不能为空或含控制字符")
        return self


class Scene(Model):
    problem: ProblemInfo | None = None
    terrain: Terrain = "canyon"
    drones: list[Aircraft] = Field(min_length=1, max_length=24)
    obstacles: list[Obstacle] = Field(max_length=100)
    waypoints: list[Position | Waypoint] = Field(max_length=60)
    vision: Sensor = Field(default_factory=lambda: Sensor(enabled=False, hz=30))
    cruise: float = Field(default=2, ge=0.1, le=10)
    loop: bool = True
    algorithm: Literal["custom", "beacon"] = "beacon"
    ceiling: FlightCeiling = Field(default_factory=FlightCeiling)

    def ceiling_issue(self):
        # Keep conflicting scenes editable without moving any saved coordinates.
        if self.ceiling.enabled:
            for drone in self.drones:
                if drone.start[2] > self.ceiling.height:
                    return f"{drone.id} 初始高度超过禁飞高度 {self.ceiling.height:g} m"
            for i, point in enumerate(self.waypoints):
                pos = point.position if isinstance(point, Waypoint) else point
                if pos[2] > self.ceiling.height:
                    return f"航点 {i + 1} 超过禁飞高度 {self.ceiling.height:g} m"
        return ""

    @model_validator(mode="after")
    def distinct(self):
        ids = [o.id for o in self.obstacles + self.drones]
        if len(set(ids)) != len(ids):
            raise ValueError("编号重复")
        if self.algorithm == "beacon":
            if len(self.drones) != 1:
                raise ValueError("信标导航只支持单架无人机")
            lidar = self.drones[0].sensors["lidar"]
            if not lidar.enabled or lidar.hz < 5:
                raise ValueError("信标导航需要启用至少 5 Hz 的激光雷达")
        return self


def demo(terrain="canyon", *, original=False, previous=False, fleet=False):
    # Older factory layouts are only requested to recognise unedited browser saves.
    legacy = original or previous
    fleet = fleet or legacy
    poses = [
        (-0.25, -4.5, 4.8),
        (-5.1, -1.3, 5.2),
        (5.15, -1.5, 4.9),
        (-7.7, 6, 6.3),
        (0.45, 8, 7.3),
        (7.7, 6.3, 6.2),
    ]
    if not legacy:
        poses = [
            (0, -2.8, 3.2),
            (-2.9, -1, 3.45),
            (2.9, -1, 3.35),
            (-4.4, 3.4, 3.8),
            (0, 4.9, 4.4),
            (4.4, 3.4, 3.8),
        ]
        if terrain == "grid":
            poses = [(x, y, 4.8) for x, y, _ in poses]
    drones = [
        Aircraft(
            id=f"UAV-{i + 1:02}", start=p, battery=b, yaw=atan2(1, 0.42 - 0.08 * p[0])
        )
        for i, (p, b) in enumerate(
            zip(poses if fleet else poses[:1], [98, 96, 94, 97, 95, 93])
        )
    ]
    obstacles = []

    def add(kind, x, y, w, d, h, z=0):
        obstacles.append(
            Obstacle(
                id=f"OBS-{len(obstacles) + 1:02}",
                kind=kind,
                x=x,
                y=y,
                z=z,
                w=w,
                d=d,
                h=h,
            )
        )

    if terrain == "vertical":
        # Equal launch/goal altitudes, with no intermediate climb instructions.
        add("box", 0, -2.5, 8, 1, 3)
        add("box", 0, 2.5, 8, 1, 4, z=2)
        return Scene(
            terrain=terrain,
            drones=[Aircraft(id="UAV-01", start=(0, -6, 2.5), yaw=pi / 2)],
            obstacles=obstacles,
            waypoints=[Waypoint(kind="transit", position=(0, 6, 2.5), radius=0.4)],
            cruise=2,
            loop=False,
            algorithm="beacon",
        )

    if terrain == "beacon":
        # No detour waypoints. The second wall is initially occluded.
        add("box", -3.5, -4.5, 9, 0.8, 4)
        add("box", 3.5, 1, 9, 0.8, 4)
        add("column", 1, 7, 1.6, 1.6, 4)
        return Scene(
            terrain=terrain,
            drones=[Aircraft(id="UAV-01", start=(0, -9, 2.5), yaw=pi / 2)],
            obstacles=obstacles,
            waypoints=[
                Waypoint(kind="transit", position=(0, 4, 2.5), radius=0.45),
                Waypoint(kind="land", position=(-3, 6, 0), radius=1.2),
                Waypoint(kind="land", position=(5, 8, 0), radius=1.2),
            ],
            cruise=2,
            loop=False,
            algorithm="beacon",
        )

    if terrain == "slalom":
        # A single goal, no scripted turns. Two gates open on opposite sides.
        add("box", -4, -3, 10, 1, 4)
        add("box", 4, 4.5, 10, 1, 4)
        for side in (-1, 1):
            add("box", 9.3 * side, 0, 0.6, 24, 4)
        starts = [(0, -8, 2.5)]
        if fleet:
            starts.extend([(-1.8, -9.6, 2.5), (1.8, -9.6, 2.5)])
        return Scene(
            terrain=terrain,
            drones=[
                Aircraft(id=f"UAV-{i:02}", start=p, yaw=pi / 2)
                for i, p in enumerate(starts, 1)
            ],
            obstacles=obstacles,
            waypoints=[(0, 10, 2.5)],
            cruise=2.8 if fleet else 2,
            loop=False,
            algorithm="custom" if fleet else "beacon",
        )

    def container(x, y, level=0, crosswise=False):
        size = SIZES["container"]
        w, d, h = size["w"], size["d"], size["h"]
        if crosswise:
            w, d = d, w
        add("container", x, y, w, d, h, level * h)

    if terrain == "challenge":
        # Six 16 m sectors. All beacons sit on the centre line, so neither the
        # side to pass on nor the height of a gate is encoded in the mission.
        def gate_posts(y, x, height):
            for side in (-1, 1):
                add("column", side * x, y, 1.2, 1.2, height)

        # Enter between stacked shipping containers, then slalom.
        for side in (-1, 1):
            for level in (0, 1):
                container(side * 5, -46, level)
        add("box", -3.5, -43, 9, 0.8, 6)
        add("box", 3.5, -37, 9, 0.8, 6)
        # Climb over a sill, then pass below a lintel.
        gate_posts(-27, 4.6, 5)
        add("box", 0, -27, 8, 1, 3.2)
        gate_posts(-21, 4.6, 6)
        add("box", 0, -21, 8, 1, 4, z=2)
        # A field of columns before the intermediate landing pad.
        for x, y, diameter in [
            (0, -12, 2.6),
            (-2.5, -8, 2),
            (2.5, -8, 2),
            (0, -4, 2.4),
        ]:
            add("column", x, y, diameter, diameter, 6)
        # Relaunch, thread two offset openings between stacks.
        for side, y in [(1, 5), (-1, 11)]:
            for level in (0, 1):
                container(side * 1.9, y, level)
                container(-side * 7.3, y, level)
        # The second vertical gate reverses the order of the first.
        gate_posts(21, 5, 6)
        add("box", 0, 21, 9, 1, 3.8, z=2.2)
        gate_posts(27, 5, 5)
        add("box", 0, 27, 9, 1, 3.4)
        # Finish with a narrow canyon and an overhead crossbar.
        for side in (-1, 1):
            add("rock", side * 5, 36, 5.4, 5.4, 7)
            add("rock", side * 5, 44, 5.4, 5.4, 7)
        add("column", 0, 39, 2.6, 2.6, 6)
        add("box", 0, 44, 9, 1, 4, z=2.4)
        return Scene(
            terrain=terrain,
            drones=[Aircraft(id="UAV-01", start=(0, -48, 2.5), yaw=pi / 2)],
            obstacles=obstacles,
            waypoints=[
                Waypoint(kind="land", position=(0, y, 0), radius=1.2)
                if y in (0, 48)
                else Waypoint(kind="transit", position=(0, y, 2.5), radius=0.45)
                for y in range(-32, 49, 16)
            ],
            cruise=2,
            loop=False,
            algorithm="beacon",
        )

    if terrain == "canyon":
        for x, y, r, h in [
            (-17, 3, 4.2, 6),
            (-18, 13, 6, 10),
            (-13, 21, 4.6, 7),
            (-24, 30, 9, 14),
            (-13, 35, 7, 11),
            (22, 4, 8, 6),
            (18, 17, 5, 9),
            (23, 25, 8, 13),
            (10, 33, 5, 7),
            (14, 41, 7, 10),
            (-3, 46, 8, 6),
            (-20, -18, 6, 8),
            (22, -16, 7, 7),
        ]:
            if not legacy:
                x, y, r, h = x * 0.85, y * 0.85, r * 0.61, h * 0.72
            add("rock", x, y, r * 2, r * 2, h)
        if not legacy:
            container(-8, 0, crosswise=True)
            container(8, 0, crosswise=True)
            container(-4.6, 20)
            container(-4.6, 20, 1)
            container(4.8, 20)
            container(9, 10, crosswise=True)
    if legacy and terrain == "canyon":
        for x, y, w, d, z in [
            (-10, 0, 3, 5, 0),
            (10.5, 1, 3, 5, 0),
            (-4, 24, 6, 2.6, 0),
            (-5, 24, 3, 2.6, 2.5),
            (6.6, 24, 5, 2.5, 0),
            (11.7, 12, 2.6, 5, 0),
        ]:
            add("container", x, y, w, d, 2.5, z)
    if terrain == "yard" and not legacy:
        for x in (-10.5, 10.5):
            for y in (-8, -3, 2, 7, 12, 17):
                container(x, y)
                container(x, y, 1)
        for x in (-5, 0, 5):
            add("column", x, 21, **SIZES["column"])
    if terrain == "yard" and legacy:
        for x in (-15, 15):
            for y in (-10, -4, 2, 8, 14, 20):
                add("container", x, y, 6, 2.5, 2.5)
                add("container", x, y, 6, 2.5, 2.5, 2.5)
        for x in (-6, 0, 6):
            add("column", x, 25, 3, 3, 8)
    if previous and not original:
        for obj in obstacles:
            obj.x *= 1.6
            obj.y *= 1.6
            if obj.kind == "rock":
                obj.w *= 1.35
                obj.d = obj.w
                obj.h *= 1.28
    if not original:
        if terrain == "canyon":
            # Leave broad corridors between the outcrops for cross-map flights.
            for x, y, r, h in [
                (-67, 55, 17, 24),
                (-86, 71, 11, 17),
                (-108, 93, 20, 28),
                (-84, 128, 15, 18),
                (-66, 152, 12, 23),
                (-156, 123, 21, 26),
                (-168, 84, 12, 14),
                (64, 68, 14, 18),
                (86, 88, 19, 27),
                (119, 98, 14, 21),
                (155, 122, 23, 26),
                (120, 145, 12, 18),
                (42, 159, 16, 21),
                (-14, 132, 12, 15),
                (83, 9, 14, 19),
                (116, -11, 20, 22),
                (156, -32, 17, 14),
                (173, -73, 11, 12),
                (126, -106, 18, 20),
                (96, -119, 13, 16),
                (81, -153, 20, 28),
                (49, -118, 12, 21),
                (10, -73, 11, 13),
                (-58, -63, 13, 15),
                (-70, -91, 16, 24),
                (-91, -125, 18, 27),
                (-123, -144, 15, 20),
                (-149, -117, 18, 19),
                (-136, -43, 12, 19),
                (-161, -14, 18, 25),
                (-105, 12, 11, 16),
            ]:
                if not legacy:
                    r, h = round(r * 0.43, 2), round(h * 0.6, 2)
                add("rock", x, y, r * 2, r * 2, h)
        elif terrain == "yard":
            for x in (-144, -80, 80, 144):
                for y in (-128, -56, 56, 128):
                    if legacy:
                        add("box", x, y, 32, 22, 12)
                        add("column", x + 22, y + 6, 7, 7, 15)
                    else:
                        add("box", x, y, 16, 10, 6)
                        add("column", x + 12, y + 4, 2.4, 2.4, 8)
    return Scene(
        terrain=terrain,
        algorithm="custom" if fleet else "beacon",
        cruise=2.5 if fleet else 2,
        drones=drones,
        obstacles=obstacles,
        waypoints=(
            [(0, 6, 6), (1.5, 12, 8), (1, 1, 7), poses[0]]
            if legacy
            else [(0, 3, 4), (1, 7, 5), (0.6, 0.5, 4.5), poses[0]]
        ),
    )
