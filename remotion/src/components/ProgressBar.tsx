import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, DURATION_FRAMES } from "../data/day01";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  const progress = interpolate(frame, [0, DURATION_FRAMES], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        height: 6,
        background: "rgba(255,255,255,0.08)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${COLORS.cyan} 0%, ${COLORS.yellow} 100%)`,
          boxShadow: `0 0 12px ${COLORS.cyan}, 0 0 24px rgba(0,245,255,0.4)`,
          transition: "width 0.016s linear",
        }}
      />
    </div>
  );
};
