# Math TikTok Video Generator
## Day 01 — "The Limit That Breaks Beginners"

**Sujet :** `lim_{x→0} sin(3x)/x = 3`  
**Format :** 1080×1920 vertical, 60s, dark/phonk, no voiceover  
**Réponse validée :** 3 (SymPy confirmation)

---

## Architecture

```
math-video-agent/
├── problems/day01.json           ← problem definition & captions
├── manim/scenes/
│   └── day01_limit_scene.py      ← Manim animation (requires LaTeX)
├── remotion/                     ← PRIMARY render pipeline
│   ├── package.json
│   ├── src/
│   │   ├── Root.tsx
│   │   ├── compositions/Day01Limit.tsx   ← main 60s composition
│   │   ├── components/{Background,Caption,ProgressBar,EquationCard,ImpactText}.tsx
│   │   └── data/day01.ts
├── assets/
│   ├── music/phonk_placeholder.wav   ← replace with real phonk track
│   └── sfx/{whoosh,impact,glitch,riser}.wav   ← replace with real SFX
├── output/
│   └── day01_the_limit_that_breaks_beginners.mp4
└── scripts/
    ├── build_day01.py    ← full pipeline runner
    ├── render_manim.py
    └── render_remotion.js
```

---

## Quick Start (Remotion — recommended)

```bash
# 1. Install Python deps (if not already done)
pip3 install sympy numpy pillow

# 2. Run full build pipeline
python3 scripts/build_day01.py
# → validates math → generates audio placeholders → npm install → renders MP4
```

### Manual Remotion render

```bash
cd remotion
npm install
npm run render
# Output: ../output/day01_the_limit_that_breaks_beginners.mp4
```

### Preview (half resolution)

```bash
cd remotion
npm run render:preview
```

### Remotion Studio (live preview in browser)

```bash
cd remotion
npm start
# Open http://localhost:3000
```

---

## Manim Scene

The Manim scene is for standalone equation animation clips.

### Dependencies

```bash
# System
sudo apt-get install -y ffmpeg texlive-latex-base texlive-fonts-recommended \
    texlive-latex-extra dvipng libpango1.0-dev libcairo2-dev

# Python
pip3 install manim
```

### Render

```bash
# High quality (1080p)
python3 scripts/render_manim.py --quality h

# Preview (fast)
python3 scripts/render_manim.py --quality l --preview
```

Output goes to `manim/scenes/media/videos/day01_limit_scene/`.

---

## Replacing Audio

All audio placeholders are **silent WAV files** at `assets/music/` and `assets/sfx/`.

### Recommended tracks

| File | Replace with |
|------|-------------|
| `assets/music/phonk_placeholder.wav` | Phonk/dark trap instrumental (60s+), royalty-free |
| `assets/sfx/impact.wav` | Bass drop / hit sound (0.5s) |
| `assets/sfx/whoosh.wav` | Swipe/whoosh transition (0.8s) |
| `assets/sfx/glitch.wav` | Digital glitch effect (0.4s) |
| `assets/sfx/riser.wav` | Synth riser / build-up (2s) |

Replace the `.wav` files in `assets/` — Remotion will pick them up automatically.

For `.mp3` files: update the `src` paths in `remotion/src/compositions/Day01Limit.tsx`
(search for `staticFile`).

### Free sources
- [freesound.org](https://freesound.org) — CC-licensed SFX
- [pixabay.com/music](https://pixabay.com/music) — royalty-free music
- [looperman.com](https://looperman.com) — loops & samples

---

## Style Reference

| Element | Value |
|---------|-------|
| Background | `#05060A` |
| Text | `#FFFFFF` |
| Highlight 1 | `#00F5FF` (cyan) |
| Highlight 2 | `#FFD700` (gold) |
| Error/impact | `#FF3B3B` (red) |
| Font | Arial Black / Impact |
| Equations | KaTeX (browser-rendered LaTeX) |

---

## Adding More Days

1. Copy `problems/day01.json` → `problems/day02.json`
2. Copy `manim/scenes/day01_limit_scene.py` → new scene file
3. Copy `remotion/src/compositions/Day01Limit.tsx` → `Day02*.tsx`
4. Register new composition in `remotion/src/Root.tsx`
5. Run `python3 scripts/build_dayXX.py`
