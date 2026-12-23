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
    # Include the model runtime but never sweep training outputs, uploaded
    # weights, installed controllers or saved validation runs into the ZIP.
    "training/__init__.py",
    "training/adapter.py",
    "training/brake.py",
    "training/curriculum.py",
    "training/env.py",
    "training/model.py",
    "training/runtime.py",
    "training/safety.py",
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
