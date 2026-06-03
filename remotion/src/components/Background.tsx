import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS } from "../data/day01";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Subtle slow-moving gradient shimmer
  const shimmerX = interpolate(frame, [0, 1800], [-50, 50]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width,
        height,
        background: COLORS.bg,
        overflow: "hidden",
      }}
    >
      {/* Blue-night gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse ${80 + shimmerX * 0.1}% 60% at 50% 30%, rgba(0, 20, 60, 0.6) 0%, transparent 70%)`,
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Film grain noise overlay */}
      <svg
        style={{ position: "absolute", inset: 0, opacity: 0.04, mixBlendMode: "overlay" }}
        width={width}
        height={height}
      >
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="4"
            seed={(frame % 60) + 1}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const speed = 0.3 + (i % 3) * 0.2;
        const px = (Math.sin(angle + frame * speed * 0.008) * 0.35 + 0.5) * width;
        const py = (Math.cos(angle * 1.3 + frame * speed * 0.006) * 0.4 + 0.5) * height;
        const size = 1.5 + (i % 3);
        const opacity = 0.08 + (i % 5) * 0.04;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: size,
              height: size,
              borderRadius: "50%",
              background: i % 3 === 0 ? COLORS.cyan : i % 3 === 1 ? COLORS.yellow : COLORS.white,
              opacity,
              filter: `blur(${size * 0.5}px)`,
            }}
          />
        );
      })}
    </div>
  );
};
