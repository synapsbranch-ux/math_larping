#!/usr/bin/env python3
"""
Render the Manim scene for Day 01.

Requirements:
    pip install manim
    sudo apt-get install -y ffmpeg texlive-latex-base texlive-fonts-recommended
    sudo apt-get install -y texlive-latex-extra dvipng

Usage:
    python3 scripts/render_manim.py [--quality l|m|h|k]
    # or directly:
    cd manim/scenes && manim -pqh day01_limit_scene.py LimitScene
"""
import subprocess
import sys
import os
import argparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCENE_FILE = os.path.join(ROOT, "manim", "scenes", "day01_limit_scene.py")

parser = argparse.ArgumentParser(description="Render Manim scene for Day 01")
parser.add_argument("--quality", "-q", choices=["l", "m", "h", "k"], default="h",
                    help="Render quality: l=low, m=medium, h=high (1080p), k=4K")
parser.add_argument("--preview", "-p", action="store_true", help="Preview after render")
args = parser.parse_args()

print("Checking Manim availability...")
try:
    import manim
    print(f"  Manim {manim.__version__} found ✓")
except ImportError:
    print("  ERROR: Manim not installed. Run: pip install manim")
    sys.exit(1)

quality_flag = f"-q{args.quality}"
preview_flag = ["-p"] if args.preview else []

cmd = ["manim", quality_flag] + preview_flag + [SCENE_FILE, "LimitScene"]
print(f"\nCommand: {' '.join(cmd)}")
print("Note: Camera aspect ratio is configured for 9:16 vertical (1080x1920)")
print("Rendering...\n")

result = subprocess.run(cmd, cwd=os.path.join(ROOT, "manim", "scenes"))
sys.exit(result.returncode)
