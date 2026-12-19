"""Export the application, limited to the tracked source layout and build output."""

from io import BytesIO
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
PATTERNS = (
    "README.md",
    "docs/algorithm-api.md",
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
    "tests/*.py",
    "tests/*.mjs",
    "backend/*.py",
    "examples/*.py",
    # Include the model runtime but never sweep training outputs, uploaded
    # weights, installed controllers or saved validation runs into the ZIP.
    "training/__init__.py",
    "training/adapter.py",
    "training/curriculum.py",
    "training/env.py",
    "training/model.py",
    "training/requirements.txt",
    "training/runtime.py",
    "training/safety.py",
    "val/__init__.py",
    "val/__main__.py",
    "val/catalog.py",
    "val/example.py",
    "val/flight.py",
    "val/live.py",
    "val/server.py",
    "val/weights.py",
    "val/worker.py",
    "val/.gitignore",
    "val/README.md",
    "val/algorithms/.gitkeep",
    "val/ui/*.ts",
    "val/ui/*.tsx",
    "val/ui/*.css",
    "val/ui/index.html",
    "val/ui/vite.config.js",
    "val/ui/tsconfig.json",
    "val/web/index.html",
    "val/web/assets/*.css",
    "val/web/assets/*.js",
    "val/tests/test_checkpoints.py",
    "val/tests/test_validation.py",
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
