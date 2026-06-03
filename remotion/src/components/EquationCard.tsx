import React, { useEffect, useRef } from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import katex from "katex";
import "katex/dist/katex.min.css";
import { COLORS } from "../data/day01";

const KATEX_CSS = `.katex { color: inherit; }`;

interface EquationCardProps {
  latex: string;
  fontSize?: number;
  color?: string;
  glowColor?: string;
  glowIntensity?: number;
  /** highlight specific substrings */
  highlights?: Array<{ pattern: string; color: string }>;
  enterFrame?: number;
  pulse?: boolean;
  /** CSS scale multiplier */
  scale?: number;
  borderColor?: string;
  showCard?: boolean;
  centerY?: number;
}

const renderKatex = (latex: string, fontSize: number): string => {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode: true,
      trust: true,
      strict: false,
    });
  } catch {
    return `<span style="color:red">${latex}</span>`;
  }
};

export const EquationCard: React.FC<EquationCardProps> = ({
  latex,
  fontSize = 72,
  color = COLORS.white,
  glowColor = COLORS.cyan,
  glowIntensity = 0,
  enterFrame = 0,
  pulse = false,
  scale: scaleProp = 1,
  borderColor,
  showCard = true,
  centerY = 0.45,
}) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const FPS = 30;

  // Entry spring
  const entryProgress = spring({
    fps: FPS,
    frame: frame - enterFrame,
    config: { damping: 18, stiffness: 200, mass: 0.7 },
    durationInFrames: 20,
  });
  const slideY = interpolate(entryProgress, [0, 1], [60, 0]);
  const opacity = interpolate(entryProgress, [0, 1], [0, 1]);

  // Pulse glow
  const pulseGlow = pulse
    ? interpolate(
        frame % 60,
        [0, 30, 60],
        [glowIntensity, glowIntensity * 2, glowIntensity],
        { extrapolateRight: "clamp" }
      )
    : glowIntensity;

  const html = renderKatex(latex, fontSize);
  const glowFilter =
    pulseGlow > 0
      ? `drop-shadow(0 0 ${pulseGlow}px ${glowColor}) drop-shadow(0 0 ${pulseGlow * 2}px ${glowColor}40)`
      : undefined;

  return (
    <>
      <style>{KATEX_CSS}</style>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: centerY * height,
          transform: `translate(-50%, calc(-50% + ${slideY}px)) scale(${scaleProp})`,
          opacity,
          zIndex: 20,
          width: "88%",
          textAlign: "center",
        }}
      >
        {showCard && (
          <div
            style={{
              position: "absolute",
              inset: "-28px -32px",
              background: COLORS.card,
              borderRadius: 20,
              border: `2px solid ${borderColor ?? COLORS.cardBorder}`,
              backdropFilter: "blur(10px)",
              zIndex: -1,
            }}
          />
        )}
        <div
          style={{
            fontSize,
            color,
            filter: glowFilter,
            lineHeight: 1.5,
          }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </>
  );
};
