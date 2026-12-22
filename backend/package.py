"""Export the application, limited to the tracked source layout and build output."""

from io import BytesIO
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

from . import ROOT

PATTERNS = (
    "main.py",
    "algorithms/.gitkeep",
    "README.md",
    "docs/testing.md",
    "docs/algorithm-api.md",
    "docs/problem-v1.md",
    "examples/gate.aeromap.json",
    "docs/challenge.png",
    "docs/beacon.png",
    "docs/vertical.png",
    "docs/vertical-cloud.png",
    "docs/waypoint-tools.png",
    "docs/container-rotation.png",
    "docs/box-resize.png",
    "docs/flight-ceiling.png",
    "docs/ceiling-layer-on.png",
    "docs/ceiling-layer-off.png",
    "docs/obstacle-drag.png",
    "docs/route-clearance.png",
    "docs/placement.png",
    "docs/face-snap.png",
    "LICENSE",
    "backend/dimensions.json",
    "requirements.txt",
    "index.html",
    "package*.json",
    "vite.config.js",
    "tsconfig.json",
    "src/*.ts",
    "src/*.tsx",
    "src/*.css",
    "src/testing/*.ts",
    "src/testing/*.tsx",
    "src/testing/*.css",
    "tests/*.py",
    "tests/*.mjs",
    "backend/*.py",
    "examples/*.py",
    # Only ship named source files. A user's experiments, models, logs and
    # locally added Python controllers must stay off the download endpoint.
    "training/README.md",
    "training/legacy.md",
    "training/__init__.py",
    "training/adapter.py",
    "training/brake.py",
    "training/curriculum.py",
    "training/distill.py",
    "training/env.py",
    "training/evaluate.py",
    "training/losses.py",
    "training/model.py",
    "training/ppo.py",
    "training/replay.py",
    "training/runtime.py",
    "training/safety.py",
    "training/train.py",
    "training/trajectories.py",
    "training/vector.py",
    "training/course/__init__.py",
    "training/course/assessment.py",
    "training/course/compare.py",
    "training/course/episode.py",
    "training/course/learn.py",
    "training/course/maps.py",
    "training/course/progress.py",
    "training/course/schedule.py",
    "training/tests/__init__.py",
    "training/tests/test_adapter.py",
    "training/tests/test_course.py",
    "training/tests/test_distill.py",
    "training/tests/test_env.py",
    "training/tests/test_evaluate.py",
    "training/tests/test_model.py",
    "training/tests/test_ppo.py",
    "training/tests/test_replay.py",
    "training/tests/test_safety.py",
    "public/mark.svg",
    "public/download.html",
    "dist/download.html",
    "public/algorithm.js",
    "dist/index.html",
    "dist/mark.svg",
    "dist/algorithm.js",
    "dist/assets/*.js",
    "dist/assets/*.css",
    "dist/python/*",
    "THIRD_PARTY_NOTICES.txt",
    ".gitignore",
)


def bundle():
    output = BytesIO()
    with ZipFile(output, "w", compression=ZIP_DEFLATED, compresslevel=5) as package:
        for pattern in PATTERNS:
            for item in sorted(ROOT.glob(pattern)):
                if item.is_file() and item.resolve().is_relative_to(ROOT):
                    package.write(item, Path("AeroSwarm") / item.relative_to(ROOT))
    return output.getvalue()
