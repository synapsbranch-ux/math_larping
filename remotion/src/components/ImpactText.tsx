import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../data/day01";

interface ImpactTextProps {
  lines: Array<{ text: string; color?: string; fontSize?: number }>;
  /** Shake intensity (0 = none) */
  shakeAt?: number;
  /** Flash at frame */
  flashAt?: number;
  centerY?: number;
}

export const ImpactText: React.FC<ImpactTextProps> = ({
  lines,
  shakeAt,
  flashAt,
  centerY = 0.45,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const FPS = 30;

  // Scale-in on frame 0
  const scaleProgress = spring({
    fps: FPS,
    frame,
    config: { damping: 14, stiffness: 280, mass: 0.6 },
    durationInFrames: 18,
  });
  const scale = interpolate(scaleProgress, [0, 1], [1.25, 1.0]);

  // Shake (runs for 12 frames from shakeAt)
  let shakeX = 0;
  if (shakeAt !== undefined) {
    const sf = frame - shakeAt;
    if (sf >= 0 && sf < 12) {
      shakeX = Math.sin(sf * 2.5) * interpolate(sf, [0, 12], [8, 0]);
    }
  }

  // Flash overlay
  let flashOpacity = 0;
  if (flashAt !== undefined) {
    const ff = frame - flashAt;
    if (ff >= 0 && ff < 10) {
      flashOpacity = interpolate(ff, [0, 1, 10], [0.9, 0.9, 0]);
    }
  }

  return (
    <>
      {/* Flash */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "white",
            opacity: flashOpacity,
            zIndex: 200,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Text block */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: centerY * height,
          transform: `translateY(-50%) scale(${scale}) translateX(${shakeX}px)`,
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: "'Arial Black', 'Impact', 'Helvetica Neue', sans-serif",
              fontSize: line.fontSize ?? 110,
              fontWeight: 900,
              color: line.color ?? COLORS.white,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              textShadow: `0 0 40px ${line.color ?? "rgba(255,255,255,0.4)"}, 0 4px 20px rgba(0,0,0,0.95)`,
              padding: "0 40px",
              wordBreak: "keep-all",
            }}
          >
            {line.text}
          </div>
        ))}
      </div>
    </>
  );
};
