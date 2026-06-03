#!/usr/bin/env node
/**
 * Render Remotion composition for Day 01.
 * Usage: node scripts/render_remotion.js [--preview]
 */
const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const ROOT = path.dirname(__dirname);
const REMOTION_DIR = path.join(ROOT, "remotion");
const OUTPUT_DIR = path.join(ROOT, "output");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "day01_the_limit_that_breaks_beginners.mp4");

const isPreview = process.argv.includes("--preview");

// Ensure output directory exists
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const scale = isPreview ? "--scale=0.5" : "";
const output = isPreview ? path.join(OUTPUT_DIR, "day01_preview.mp4") : OUTPUT_FILE;

const cmd = [
  "npx", "remotion", "render",
  "--composition=Day01Limit",
  `--output=${output}`,
  "--codec=h264",
  "--width=1080",
  "--height=1920",
  "--concurrency=2",
  scale,
].filter(Boolean).join(" ");

console.log("Rendering Remotion video...");
console.log(`Command: ${cmd}`);
console.log(`Output:  ${output}\n`);

try {
  execSync(cmd, { cwd: REMOTION_DIR, stdio: "inherit" });
  const stats = fs.statSync(output);
  console.log(`\n✓ Video rendered: ${output} (${(stats.size / 1024 / 1024).toFixed(1)} MB)`);
} catch (err) {
  console.error("\n✗ Render failed. Check errors above.");
  process.exit(1);
}
