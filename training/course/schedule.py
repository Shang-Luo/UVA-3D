"""Episode-level sampling. A layout seed never encodes treatment or mirroring."""

from dataclasses import dataclass
from random import Random

from backend.problems import CASES

FIELDS = ((30, 12), (24, 10), (20, 8), (16, 5), (13, 3))
GROUPS = (
    (1, 409600),
    (4, 819200),
    (9, 2048000),
    (13, 2457600),
    (17, 3276800),
    (18, 1228800),
)
TOTAL = sum(n for _, n in GROUPS)
DEV = 2_200_000
BLIND = 5_900_000
PLATFORM = 9_000_000
OFF = (0, 0, 0, 100)
TASKS = tuple(CASES)


@dataclass(frozen=True)
class Lesson:
    name: str
    case: str
    field: int
    geometry: str
    guide: str
    mixture: tuple[int, int, int, int]
    primary: str

    @property
    def number(self):
        return int(self.name.split(".")[0])

    @property
    def group(self):
        return next(i for i, (end, _) in enumerate(GROUPS) if self.number <= end)

    @property
    def deadline(self):
        return sum(n for _, n in GROUPS[: self.group + 1])

    @property
    def official(self):
        return self.field == 4 and self.geometry == "original"


def _syllabus():
    yield Lesson("00", "straight", 0, "original", "none", OFF, "D")
    for offset in range(1, 5):
        yield Lesson(
            f"01.{offset}", "straight", 0, f"bend{offset}", "all", (0, 100, 0, 0), "B"
        )
    for name, field, width, guide, mix in (
        ("02", 0, 3, "all", (80, 20, 0, 0)),
        ("03.1", 0, 3, "all", (30, 70, 0, 0)),
        ("03.2", 1, 3, "all", (30, 70, 0, 0)),
        ("04", 1, 3, "entry", (20, 65, 10, 5)),
        ("05", 1, 3, "entry", (5, 20, 50, 25)),
        ("06", 1, 3, "entry", (0, 0, 20, 80)),
    ):
        yield Lesson(
            name, "wall", field, str(width), guide, mix, "B" if name < "05" else "D"
        )
    for i, d in enumerate([4.5, 5.5, 6.8], 1):
        yield Lesson(f"07.{i}", "wall", 1, str(d), "entry", (0, 0, 10, 90), "D")
    for i in range(1, 5):
        yield Lesson(f"08.{i}", "wall", i, "6.8", "entry", OFF, "D")
    yield Lesson("09", "wall", 4, "original", "entry", OFF, "D")
    families = {
        "over_under": [
            ("rise", "all"),
            ("above", "all"),
            ("below", "all"),
            ("original", "all"),
            ("original", "first"),
        ],
        "gate_one": [("wide", "all"), ("medium", "front"), ("original", "center")],
        "gate_pair": [("aligned", "all"), ("spread", "first"), ("original", "far")],
        "gate_offset": [
            ("pair", "all"),
            ("level", "front"),
            ("original", "first"),
            ("original", "far"),
        ],
        "bamboo": [
            ("row1", "all"),
            ("row2", "all"),
            ("row3", "alternate"),
            ("original", "alternate"),
        ],
        "container_portal": [
            ("aligned", "all"),
            ("original", "front"),
            ("original", "first"),
        ],
        "gate_forest": [
            ("short", "all"),
            ("original", "alternate"),
            ("original", "first"),
        ],
        "mission": [
            ("takeoff", "all"),
            ("gates", "all"),
            ("vertical", "all"),
            ("original", "all"),
            ("original", "alternate"),
        ],
    }
    for no, (case, levels) in enumerate(families.items(), 10):
        for i, (shape, guide) in enumerate(levels, 1):
            mix = (60, 40, 0, 0) if i == 1 else (10, 40, 30, 20)
            yield Lesson(f"{no}.{i}", case, 0 if i == 1 else 2, shape, guide, mix, "D")
        yield Lesson(
            f"{no}.withdraw", case, 3, "original", "first", (0, 0, 10, 90), "D"
        )
        yield Lesson(f"{no}.exam", case, 4, "original", "all", OFF, "D")
    yield Lesson("18", "mixed", 4, "original", "none", OFF, "D")


LESSONS = tuple(_syllabus())
INDEX = {s.name: i for i, s in enumerate(LESSONS)}


def index_of(name, *, last=False):
    if name in INDEX:
        return INDEX[name]
    indices = [i for i, l in enumerate(LESSONS) if name == f"{l.number:02}"]
    if not indices:
        raise ValueError(f"未知课程 {name}")
    return indices[-1 if last else 0]


def shuffled(values, key, position):
    block, i = divmod(position, len(values))
    items = list(values)
    Random(f"{key}:{block}").shuffle(items)
    return items[i]


def episode_spec(
    index, seed, slot, episode, review=False, experiment="T3", isolated=False
):
    """Separate streams keep paired ablations aligned even when brakes change duration."""
    lesson = LESSONS[index]
    key = f"{seed}:{index}:{slot}"
    rng = Random(f"layout:{key}:{episode}")
    layout = rng.randrange(10_000_000, 2_000_000_000)
    mirror = shuffled((False, True), "side:" + key, episode)
    source = "current"
    if lesson.number == 18:
        case = shuffled(TASKS, "mixed:" + key, episode)
        return lesson, case, layout, mirror, "D", source
    if lesson.number and not isolated:
        share = shuffled(range(10), "share:" + key, episode)
        if share == 9:
            source = "basic"
            lesson = rng.choice([l for l in LESSONS[:index] if l.number <= 1])
        elif share >= (5 if review else 7) and lesson.number > 2:
            past = [l for l in LESSONS[:index] if 2 <= l.number < lesson.number]
            if past:
                source = "review"
                lesson = rng.choice(past)
    if source == "current":
        modes = [m for m, n in zip("ABCD", lesson.mixture) for _ in range(n)]
        mode = shuffled(modes, "mode:" + key, episode)
    elif source == "review" and LESSONS[index].number >= 8:
        mode = "D"
    else:
        mode = lesson.primary
    if experiment in ("T0", "T1"):
        mode = "D"
    elif experiment == "T2":
        mode = {"A": "B", "C": "D"}.get(mode, mode)
    return lesson, lesson.case, layout, mirror, mode, source
