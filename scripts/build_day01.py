#!/usr/bin/env python3
"""
Build pipeline for Day 01: The Limit That Breaks Beginners
Steps:
  1. Validate math with SymPy
  2. Generate silent audio placeholders (WAV)
  3. Install npm dependencies
  4. Render Remotion video
  5. (Optional) Render Manim scene
"""
import subprocess
import sys
import os
import struct
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ── 1. Math Validation ─────────────────────────────────────────────────────
print("=" * 60)
print("STEP 1: Validating math with SymPy")
print("=" * 60)

try:
    from sympy import symbols, sin, limit, Rational
    x = symbols("x")
    result = limit(sin(3 * x) / x, x, 0)
    print(f"  lim_{{x→0}} sin(3x)/x = {result}")
    assert result == 3, f"ABORT: Expected 3, got {result}"
    print("  ✓ Math validated: answer is 3")
except ImportError:
    print("  WARNING: SymPy not installed. Skipping validation.")
except AssertionError as e:
    print(f"  ABORT: {e}")
    sys.exit(1)

# ── 2. Audio Placeholders ──────────────────────────────────────────────────
print("\n" + "=" * 60)
print("STEP 2: Generating silent audio placeholders")
print("=" * 60)

def create_silent_wav(path: str, duration_sec: float = 3.0, sample_rate: int = 44100):
    """Create a silent mono WAV file."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if os.path.exists(path):
        print(f"  EXISTS: {path}")
        return
    n_frames = int(sample_rate * duration_sec)
    with wave.open(path, "w") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(sample_rate)
        silence = struct.pack("<" + "h" * n_frames, *([0] * n_frames))
        f.writeframes(silence)
    print(f"  CREATED: {path}")

audio_files = {
    "assets/music/phonk_placeholder.wav": 65.0,
    "assets/sfx/whoosh.wav":               0.8,
    "assets/sfx/impact.wav":               0.5,
    "assets/sfx/glitch.wav":               0.4,
    "assets/sfx/riser.wav":                2.0,
}

for rel_path, duration in audio_files.items():
    abs_path = os.path.join(ROOT, rel_path)
    create_silent_wav(abs_path, duration)

# ── 3. npm install ─────────────────────────────────────────────────────────
print("\n" + "=" * 60)
print("STEP 3: Installing npm dependencies")
print("=" * 60)

remotion_dir = os.path.join(ROOT, "remotion")
result = subprocess.run(
    ["npm", "install"],
    cwd=remotion_dir,
    capture_output=False,
)
if result.returncode != 0:
    print("  ABORT: npm install failed")
    sys.exit(1)
print("  ✓ npm install complete")

# ── 4. Render Remotion ─────────────────────────────────────────────────────
print("\n" + "=" * 60)
print("STEP 4: Rendering Remotion video")
print("=" * 60)

output_dir = os.path.join(ROOT, "output")
os.makedirs(output_dir, exist_ok=True)

output_path = os.path.join(output_dir, "day01_the_limit_that_breaks_beginners.mp4")

render_cmd = [
    "npx", "remotion", "render",
    "--composition=Day01Limit",
    f"--output={output_path}",
    "--codec=h264",
    "--width=1080",
    "--height=1920",
    "--concurrency=2",
]

print(f"  Command: {' '.join(render_cmd)}")
print(f"  Output:  {output_path}")
print("  (First run will download Chromium ~150MB — this may take a few minutes)\n")

result = subprocess.run(render_cmd, cwd=remotion_dir)

if result.returncode == 0:
    size_mb = os.path.getsize(output_path) / 1024 / 1024 if os.path.exists(output_path) else 0
    print(f"\n  ✓ Video rendered: {output_path} ({size_mb:.1f} MB)")
else:
    print("\n  WARNING: Remotion render failed. Check error above.")
    print("  You can retry manually: cd remotion && npm run render")
    sys.exit(1)

print("\n" + "=" * 60)
print("BUILD COMPLETE")
print("=" * 60)
print(f"  Output: {output_path}")
print("  Ready for TikTok / Reels / Shorts upload.")
