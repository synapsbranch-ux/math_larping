import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { COLORS } from "../data/day01";

interface CaptionProps {
  text: string;
  /** Frame (relative to sequence) when caption enters */
  enterAt?: number;
  /** Frame (relative to sequence) when caption exits */
  exitAt?: number;
  position?: "bottom" | "center";
  color?: string;
  fontSize?: number;
}

export const Caption: React.FC<CaptionProps> = ({
  text,
  enterAt = 0,
  exitAt,
  position = "bottom",
  color = COLORS.white,
  fontSize = 44,
}) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const FPS = 30;

  const opacity = interpolate(
    frame,
    exitAt
      ? [enterAt, enterAt + 8, exitAt - 8, exitAt]
      : [enterAt, enterAt + 8],
    exitAt ? [0, 1, 1, 0] : [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slideY = spring({
    fps: FPS,
    frame: frame - enterAt,
    config: { damping: 20, stiffness: 200, mass: 0.5 },
    durationInFrames: 12,
  });
  const translateY = interpolate(slideY, [0, 1], [30, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: "5%",
        right: "5%",
        ...(position === "bottom"
          ? { bottom: 120 }
          : { top: "50%", transform: `translateY(-50%) translateY(${translateY}px)` }),
        opacity,
        transform: position === "bottom"
          ? `translateY(${translateY * -1}px)`
          : `translateY(calc(-50% + ${translateY}px))`,
        zIndex: 50,
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "rgba(0,0,0,0.65)",
          backdropFilter: "blur(6px)",
          borderRadius: 12,
          padding: "14px 28px",
          border: `1px solid rgba(255,255,255,0.08)`,
        }}
      >
        <span
          style={{
            fontFamily: "'Arial Black', 'Impact', sans-serif",
            fontSize,
            fontWeight: 900,
            color,
            letterSpacing: "0.02em",
            lineHeight: 1.3,
            textShadow: "0 2px 12px rgba(0,0,0,0.9)",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
