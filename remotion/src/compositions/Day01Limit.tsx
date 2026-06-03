import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Audio,
  staticFile,
} from "remotion";
import katex from "katex";
import "katex/dist/katex.min.css";

import { Background } from "../components/Background";
import { ProgressBar } from "../components/ProgressBar";
import { Caption } from "../components/Caption";
import { ImpactText } from "../components/ImpactText";
import { EquationCard } from "../components/EquationCard";
import { COLORS, SCENES, DURATION_FRAMES } from "../data/day01";

// ── Helpers ─────────────────────────────────────────────────────────────────

const FPS = 30;

function eqHtml(latex: string, size = 72, color = COLORS.white): string {
  try {
    return katex.renderToString(latex, { throwOnError: false, displayMode: true });
  } catch {
    return `<span>${latex}</span>`;
  }
}

// KaTeX CSS is bundled via import at top of file — no CDN needed
const KatexCSS = () => <style>{`.katex { color: inherit; }`}</style>;

interface EqInlineProps {
  latex: string;
  color?: string;
  size?: number;
  glow?: string;
  enterFrame?: number;
}

const Eq: React.FC<EqInlineProps> = ({
  latex, color = COLORS.white, size = 72, glow, enterFrame = 0
}) => {
  const frame = useCurrentFrame();
  const prog = spring({ fps: FPS, frame: frame - enterFrame, config: { damping: 16, stiffness: 220, mass: 0.6 }, durationInFrames: 18 });
  const opacity = interpolate(prog, [0, 1], [0, 1]);
  const ty = interpolate(prog, [0, 1], [40, 0]);
  const glowStyle = glow ? `drop-shadow(0 0 16px ${glow}) drop-shadow(0 0 32px ${glow}60)` : undefined;
  const html = eqHtml(latex);
  return (
    <div style={{ fontSize: size, color, opacity, transform: `translateY(${ty}px)`, filter: glowStyle, lineHeight: 1.4 }}
      dangerouslySetInnerHTML={{ __html: html }} />
  );
};

// Card wrapper
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{
    background: COLORS.card,
    borderRadius: 24,
    border: `2px solid ${COLORS.cardBorder}`,
    padding: "40px 60px",
    backdropFilter: "blur(12px)",
    ...style,
  }}>
    {children}
  </div>
);

// Highlight span
const Hi: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <span style={{ color, fontWeight: 900 }}>{children}</span>
);

// Big centered text
const BigText: React.FC<{ text: string; color?: string; size?: number; glow?: boolean }> = ({
  text, color = COLORS.white, size = 90, glow = false
}) => (
  <div style={{
    fontFamily: "'Arial Black', Impact, sans-serif",
    fontSize: size,
    fontWeight: 900,
    color,
    letterSpacing: "-0.01em",
    lineHeight: 1.1,
    textShadow: glow ? `0 0 30px ${color}, 0 0 60px ${color}60` : "0 4px 20px rgba(0,0,0,0.9)",
    textAlign: "center",
  }}>
    {text}
  </div>
);

// ── SCENE 1: Hook (0-3s, frames 0-90) ─────────────────────────────────────
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const scale = spring({ fps: FPS, frame, config: { damping: 12, stiffness: 300, mass: 0.5 }, durationInFrames: 15 });
  const scaleVal = interpolate(scale, [0, 1], [1.35, 1.0]);

  // Shake "WRONG" after frame 45
  const shakeF = frame - 45;
  const shakeX = shakeF > 0 && shakeF < 18 ? Math.sin(shakeF * 2.8) * interpolate(shakeF, [0, 18], [10, 0]) : 0;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center", transform: `scale(${scaleVal})` }}>
        <BigText text="99%" color={COLORS.red} size={160} />
        <div style={{ marginTop: -20 }}>
          <BigText text="GET THIS LIMIT" color={COLORS.white} size={88} />
        </div>
        <div style={{ transform: `translateX(${shakeX}px)`, marginTop: -10 }}>
          <BigText text="WRONG" color={COLORS.yellow} size={140} glow />
        </div>
      </div>
      <Caption text="99% get this limit wrong" enterAt={5} exitAt={85} />
    </AbsoluteFill>
  );
};

// ── SCENE 2: Problem (3-8s, frames 0-150 relative) ────────────────────────
const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  // Zoom on sin(3x) after frame 30
  const zoomProgress = interpolate(frame, [30, 55], [1, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ transform: `scale(${zoomProgress})`, textAlign: "center", width: "90%" }}>
        <Card>
          {/* Colored LaTeX: manual colored HTML */}
          <div style={{ fontSize: 82, textAlign: "center" }}>
            <span style={{ color: COLORS.white }}>
              <span dangerouslySetInnerHTML={{ __html: katex.renderToString("\\lim_{", { throwOnError: false, displayMode: false }) }} />
            </span>
            <span style={{ color: COLORS.cyan }}>
              <span dangerouslySetInnerHTML={{ __html: katex.renderToString("x \\to 0", { throwOnError: false, displayMode: false }) }} />
            </span>
            <span style={{ color: COLORS.white }}>
              <span dangerouslySetInnerHTML={{ __html: katex.renderToString("}", { throwOnError: false, displayMode: false }) }} />
            </span>
          </div>
          <div style={{ marginTop: 16 }}>
            <Eq
              latex="\\dfrac{\\sin(3x)}{x}"
              size={100}
              color={COLORS.white}
              glow={frame > 40 ? COLORS.cyan : undefined}
              enterFrame={5}
            />
          </div>
        </Card>
        {frame > 60 && (
          <div style={{
            marginTop: 40,
            fontFamily: "'Arial', sans-serif",
            fontSize: 46,
            color: COLORS.cyan,
            letterSpacing: "0.05em",
            opacity: interpolate(frame, [60, 72], [0, 1], { extrapolateRight: "clamp" }),
          }}>
            Solve it in 60 seconds.
          </div>
        )}
      </div>
      <Caption text="Find this limit as x goes to zero." enterAt={50} exitAt={145} />
    </AbsoluteFill>
  );
};

// ── SCENE 3: Mistake (8-14s, frames 0-180 relative) ───────────────────────
const SceneMistake: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const showWrong = frame >= 20;
  const showX = frame >= 50;
  const xScale = showX ? spring({ fps: FPS, frame: frame - 50, config: { damping: 14, stiffness: 400, mass: 0.4 }, durationInFrames: 12 }) : 0;
  const xScaleVal = interpolate(xScale, [0, 1], [2, 1]);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center", width: "90%" }}>
        <Card>
          {showWrong && (
            <div style={{ opacity: interpolate(frame, [20, 32], [0, 1], { extrapolateRight: "clamp" }) }}>
              <Eq latex="\\sin(3x) \\to 3x" size={80} color={COLORS.red} enterFrame={20} />
            </div>
          )}
          {showX && (
            <div style={{
              fontSize: 130,
              color: COLORS.red,
              fontWeight: 900,
              transform: `scale(${xScaleVal})`,
              filter: `drop-shadow(0 0 20px ${COLORS.red})`,
              marginTop: 10,
            }}>
              ✗
            </div>
          )}
        </Card>
        <div style={{
          marginTop: 40,
          fontFamily: "'Arial Black', Impact, sans-serif",
          fontSize: 52,
          fontWeight: 900,
          color: COLORS.white,
          opacity: interpolate(frame, [70, 84], [0, 1], { extrapolateRight: "clamp" }),
          textShadow: "0 2px 12px rgba(0,0,0,0.9)",
        }}>
          <span style={{ color: COLORS.red }}>Don't</span> replace sine{" "}
          <span style={{ color: COLORS.yellow }}>blindly.</span>
        </div>
      </div>
      <Caption text="Never replace sine blindly. Use the limit rule." enterAt={80} exitAt={175} />
    </AbsoluteFill>
  );
};

// ── SCENE 4: Key Rule (14-21s, frames 0-210 relative) ─────────────────────
const SceneKeyRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const labelProg = spring({ fps: FPS, frame, config: { damping: 12, stiffness: 350, mass: 0.5 }, durationInFrames: 14 });
  const labelScale = interpolate(labelProg, [0, 1], [1.4, 1.0]);

  const showRule = frame >= 15;
  const showBox = frame >= 50;
  const showResult = frame >= 80;

  // Pulse glow on =1
  const pulseGlow = showResult ? interpolate(frame % 60, [0, 30, 60], [16, 32, 16]) : 0;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center", width: "90%" }}>
        {/* KEY RULE label */}
        <div style={{
          fontFamily: "'Arial Black', Impact, sans-serif",
          fontSize: 72,
          fontWeight: 900,
          color: COLORS.yellow,
          transform: `scale(${labelScale})`,
          letterSpacing: "0.06em",
          textShadow: `0 0 30px ${COLORS.yellow}60`,
          marginBottom: 50,
        }}>
          KEY RULE
        </div>

        {showRule && (
          <Card style={{ position: "relative" }}>
            <div style={{ opacity: interpolate(frame, [15, 30], [0, 1], { extrapolateRight: "clamp" }) }}>
              <Eq
                latex="\\lim_{u \\to 0} \\dfrac{\\sin(u)}{u}"
                size={88}
                color={COLORS.white}
                enterFrame={15}
              />
            </div>

            {showResult && (
              <div style={{
                fontSize: 88,
                color: COLORS.yellow,
                marginTop: 10,
                opacity: interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" }),
                filter: `drop-shadow(0 0 ${pulseGlow}px ${COLORS.yellow}) drop-shadow(0 0 ${pulseGlow * 2}px ${COLORS.yellow}40)`,
              }}
                dangerouslySetInnerHTML={{ __html: katex.renderToString("= 1", { throwOnError: false, displayMode: true }) }}
              />
            )}

            {/* Border highlight box */}
            {showBox && (
              <div style={{
                position: "absolute",
                inset: -4,
                borderRadius: 26,
                border: `3px solid ${COLORS.cyan}`,
                opacity: interpolate(frame, [50, 65], [0, 1], { extrapolateRight: "clamp" }),
                boxShadow: `0 0 20px ${COLORS.cyan}40`,
                pointerEvents: "none",
              }} />
            )}
          </Card>
        )}
      </div>
      <Caption text="The key rule is: sine over its input goes to 1." enterAt={95} exitAt={205} />
    </AbsoluteFill>
  );
};

// ── SCENE 5: Identify mismatch (21-28s, frames 0-210 relative) ────────────
const SceneIdentify: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const showInput = frame >= 40;
  const showDenom = frame >= 80;
  const showNeed = frame >= 120;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center", width: "90%" }}>
        <Card>
          {/* Main expression */}
          <div style={{ fontSize: 80, color: COLORS.white }}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString("\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{x}", { throwOnError: false, displayMode: true })
            }}
          />

          {/* Labels row */}
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>
            {showInput && (
              <div style={{
                opacity: interpolate(frame, [40, 55], [0, 1], { extrapolateRight: "clamp" }),
                transform: `translateY(${interpolate(frame, [40, 55], [-20, 0], { extrapolateRight: "clamp" })}px)`,
                textAlign: "center",
              }}>
                <div style={{
                  fontFamily: "Arial Black, Impact, sans-serif",
                  fontSize: 40,
                  color: COLORS.yellow,
                  fontWeight: 900,
                }}>
                  ↑ Input
                </div>
                <div style={{
                  fontFamily: "Arial, sans-serif",
                  fontSize: 52,
                  color: COLORS.yellow,
                  fontWeight: 900,
                  filter: `drop-shadow(0 0 12px ${COLORS.yellow})`,
                }}
                  dangerouslySetInnerHTML={{ __html: katex.renderToString("3x", { throwOnError: false, displayMode: false }) }}
                />
              </div>
            )}

            {showDenom && (
              <div style={{
                opacity: interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" }),
                transform: `translateY(${interpolate(frame, [80, 95], [20, 0], { extrapolateRight: "clamp" })}px)`,
                textAlign: "center",
              }}>
                <div style={{
                  fontFamily: "Arial Black, Impact, sans-serif",
                  fontSize: 40,
                  color: COLORS.red,
                  fontWeight: 900,
                }}>
                  ↓ Denom
                </div>
                <div style={{
                  fontFamily: "Arial, sans-serif",
                  fontSize: 52,
                  color: COLORS.red,
                  fontWeight: 900,
                  filter: `drop-shadow(0 0 12px ${COLORS.red})`,
                }}
                  dangerouslySetInnerHTML={{ __html: katex.renderToString("x", { throwOnError: false, displayMode: false }) }}
                />
              </div>
            )}
          </div>
        </Card>

        {showNeed && (
          <div style={{
            marginTop: 48,
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontSize: 46,
            fontWeight: 900,
            color: COLORS.cyan,
            opacity: interpolate(frame, [120, 136], [0, 1], { extrapolateRight: "clamp" }),
            textShadow: `0 0 20px ${COLORS.cyan}60`,
          }}>
            We need <span style={{ color: COLORS.yellow }}>3x</span> under sin(3x)
          </div>
        )}
      </div>
      <Caption text="The sine input is 3x, so we want 3x below it." enterAt={45} exitAt={105} />
      {showDenom && (
        <Caption text="We need 3x below the sine." enterAt={85} exitAt={200} />
      )}
    </AbsoluteFill>
  );
};

// ── SCENE 6: The 3/3 Trick (28-38s, frames 0-300 relative) ────────────────
const SceneTrick: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const showStep1 = frame >= 0;
  const showStep2 = frame >= 50;
  const showSameVal = frame >= 80;
  const showBox = frame >= 130;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center", width: "92%" }}>
        {/* Title */}
        <div style={{
          fontFamily: "'Arial Black', Impact, sans-serif",
          fontSize: 58,
          fontWeight: 900,
          color: COLORS.yellow,
          marginBottom: 40,
          opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" }),
          letterSpacing: "0.04em",
        }}>
          Multiply by 3/3
        </div>

        <Card style={{ position: "relative" }}>
          <div style={{ textAlign: "left" }}>
            {/* Step 0 */}
            <div style={{ fontSize: 78, color: COLORS.white }}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString("\\dfrac{\\sin(3x)}{x}", { throwOnError: false, displayMode: true })
              }}
            />

            {/* Step 1: = 3 · sin(3x) / 3x */}
            {showStep2 && (
              <div style={{
                fontSize: 78,
                opacity: interpolate(frame, [50, 68], [0, 1], { extrapolateRight: "clamp" }),
                transform: `translateY(${interpolate(frame, [50, 68], [30, 0], { extrapolateRight: "clamp" })}px)`,
              }}>
                <span style={{ color: COLORS.yellow, filter: `drop-shadow(0 0 12px ${COLORS.yellow})` }}
                  dangerouslySetInnerHTML={{ __html: katex.renderToString("= 3 \\cdot", { throwOnError: false, displayMode: false }) }}
                />
                <span style={{ color: COLORS.white }}>
                  <span dangerouslySetInnerHTML={{ __html: katex.renderToString("\\dfrac{\\sin(3x)}{", { throwOnError: false, displayMode: false }) }} />
                  <span style={{ color: COLORS.cyan, filter: `drop-shadow(0 0 12px ${COLORS.cyan})` }}
                    dangerouslySetInnerHTML={{ __html: katex.renderToString("3x", { throwOnError: false, displayMode: false }) }}
                  />
                  <span dangerouslySetInnerHTML={{ __html: katex.renderToString("}", { throwOnError: false, displayMode: false }) }} />
                </span>
              </div>
            )}
          </div>

          {/* "same value" label */}
          {showSameVal && (
            <div style={{
              fontFamily: "'Arial', sans-serif",
              fontSize: 38,
              color: COLORS.cyan,
              fontStyle: "italic",
              marginTop: 20,
              opacity: interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" }),
            }}>
              ← same value
            </div>
          )}

          {/* Highlight box around sin(3x)/3x */}
          {showBox && (
            <div style={{
              position: "absolute",
              right: 30, bottom: 30,
              border: `3px solid ${COLORS.cyan}`,
              borderRadius: 14,
              padding: "8px 20px",
              opacity: interpolate(frame, [130, 145], [0, 1], { extrapolateRight: "clamp" }),
              boxShadow: `0 0 20px ${COLORS.cyan}50`,
              pointerEvents: "none",
            }}>
              <span style={{ color: COLORS.cyan, fontSize: 32, fontFamily: "'Arial Black', sans-serif" }}>
                This → 1
              </span>
            </div>
          )}
        </Card>
      </div>
      <Caption text="We rewrite it without changing its value." enterAt={55} exitAt={145} />
      {showBox && (
        <Caption text="Now sine has the same input below it." enterAt={135} exitAt={295} />
      )}
    </AbsoluteFill>
  );
};

// ── SCENE 7: Substitution (38-46s, frames 0-240 relative) ─────────────────
const SceneSubstitution: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const show2 = frame >= 55;
  const show3 = frame >= 100;
  const show4 = frame >= 150;

  const impactScale = show4
    ? spring({ fps: FPS, frame: frame - 150, config: { damping: 10, stiffness: 500, mass: 0.4 }, durationInFrames: 12 })
    : 0;
  const impactScaleVal = interpolate(impactScale, [0, 1], [2, 1]);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center", width: "90%" }}>
        <Card>
          {/* Let u = 3x */}
          <div style={{
            opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(frame, [0, 15], [-25, 0], { extrapolateRight: "clamp" })}px)`,
          }}>
            <span style={{ color: COLORS.cyan, fontSize: 60, fontFamily: "'Arial Black', sans-serif", fontWeight: 900 }}>
              Let{" "}
            </span>
            <span style={{ fontSize: 62 }}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString("u = 3x", { throwOnError: false, displayMode: false })
              }}
            />
          </div>

          {/* x→0, u→0 */}
          {show2 && (
            <div style={{
              marginTop: 30,
              opacity: interpolate(frame, [55, 70], [0, 1], { extrapolateRight: "clamp" }),
              transform: `translateY(${interpolate(frame, [55, 70], [25, 0], { extrapolateRight: "clamp" })}px)`,
              fontSize: 60,
              color: COLORS.yellow,
            }}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString("x \\to 0 \\Rightarrow u \\to 0", { throwOnError: false, displayMode: false })
              }}
            />
          )}

          {/* sin(3x)/3x → sin(u)/u */}
          {show3 && (
            <div style={{
              marginTop: 30,
              opacity: interpolate(frame, [100, 118], [0, 1], { extrapolateRight: "clamp" }),
            }}>
              <Eq
                latex="\\dfrac{\\sin(3x)}{3x} \\to \\dfrac{\\sin(u)}{u}"
                size={68}
                color={COLORS.white}
                enterFrame={100}
              />
            </div>
          )}

          {/* → 1 with impact */}
          {show4 && (
            <div style={{
              marginTop: 20,
              opacity: interpolate(frame, [150, 165], [0, 1], { extrapolateRight: "clamp" }),
              transform: `scale(${impactScaleVal})`,
              fontSize: 90,
              color: COLORS.yellow,
              filter: `drop-shadow(0 0 20px ${COLORS.yellow}) drop-shadow(0 0 40px ${COLORS.yellow}50)`,
            }}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString("\\to 1", { throwOnError: false, displayMode: false })
              }}
            />
          )}
        </Card>
      </div>
      <Caption text="Let u equal 3x. As x goes to zero, u also goes to zero." enterAt={5} exitAt={110} />
      {show4 && <Caption text="So this bracket becomes 1." enterAt={155} exitAt={235} />}
    </AbsoluteFill>
  );
};

// ── SCENE 8: Solution (46-53s, frames 0-210 relative) ─────────────────────
const SceneSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const show2 = frame >= 45;
  const show3 = frame >= 85;
  const show4 = frame >= 125;

  const finalScale = show4
    ? spring({ fps: FPS, frame: frame - 125, config: { damping: 8, stiffness: 600, mass: 0.5 }, durationInFrames: 16 })
    : 0;
  const finalScaleVal = interpolate(finalScale, [0, 1], [2.2, 1]);
  const finalGlow = show4 ? interpolate(frame % 60, [0, 30, 60], [20, 45, 20]) : 0;

  // Flash frame 125
  const flashOp = show4 ? interpolate(frame - 125, [0, 1, 12], [0.7, 0.7, 0], { extrapolateRight: "clamp" }) : 0;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />

      {/* Flash */}
      {flashOp > 0 && (
        <div style={{ position: "absolute", inset: 0, background: "white", opacity: flashOp, zIndex: 200 }} />
      )}

      <div style={{ textAlign: "center", width: "94%" }}>
        <Card>
          <div style={{ textAlign: "left", lineHeight: 1.8 }}>
            {/* Line 1 */}
            <div style={{ fontSize: 60, color: COLORS.white, opacity: interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" }) }}
              dangerouslySetInnerHTML={{ __html: katex.renderToString("\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{x}", { throwOnError: false, displayMode: true }) }}
            />

            {/* Line 2 */}
            {show2 && (
              <div style={{ fontSize: 60, opacity: interpolate(frame, [45, 60], [0, 1], { extrapolateRight: "clamp" }) }}>
                <span style={{ color: COLORS.yellow }}
                  dangerouslySetInnerHTML={{ __html: katex.renderToString("= 3 \\cdot", { throwOnError: false, displayMode: false }) }}
                />
                <span style={{ color: COLORS.white }}
                  dangerouslySetInnerHTML={{ __html: katex.renderToString("\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{3x}", { throwOnError: false, displayMode: true }) }}
                />
              </div>
            )}

            {/* Line 3 */}
            {show3 && (
              <div style={{ fontSize: 68, color: COLORS.white, opacity: interpolate(frame, [85, 100], [0, 1], { extrapolateRight: "clamp" }) }}
                dangerouslySetInnerHTML={{ __html: katex.renderToString("= 3 \\cdot 1", { throwOnError: false, displayMode: true }) }}
              />
            )}
          </div>
        </Card>

        {/* FINAL = 3 */}
        {show4 && (
          <div style={{
            marginTop: 50,
            fontSize: 180,
            transform: `scale(${finalScaleVal})`,
            color: COLORS.yellow,
            fontFamily: "'Arial Black', Impact, sans-serif",
            fontWeight: 900,
            filter: `drop-shadow(0 0 ${finalGlow}px ${COLORS.yellow}) drop-shadow(0 0 ${finalGlow * 2}px ${COLORS.yellow}60)`,
            lineHeight: 1,
          }}>
            = 3
          </div>
        )}
      </div>
      <Caption text="The bracket becomes 1, so the final answer is 3." enterAt={130} exitAt={205} />
    </AbsoluteFill>
  );
};

// ── SCENE 9: Recap (53-57s, frames 0-120 relative) ────────────────────────
const SceneRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const items = [
    { num: "1.", text: "Match the sine input", color: COLORS.cyan },
    { num: "2.", text: "Rewrite with 3x",      color: COLORS.cyan },
    { num: "3.", text: "Use sin(u)/u → 1",      color: COLORS.yellow },
    { num: "4.", text: "Answer = 3",            color: COLORS.yellow },
  ];

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ width: "88%" }}>
        {items.map((item, i) => {
          const enterF = i * 18;
          const prog = spring({ fps: FPS, frame: frame - enterF, config: { damping: 18, stiffness: 260, mass: 0.5 }, durationInFrames: 15 });
          const opacity = interpolate(prog, [0, 1], [0, 1]);
          const tx = interpolate(prog, [0, 1], [60, 0]);

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                marginBottom: 30,
                opacity,
                transform: `translateX(${tx}px)`,
                background: "rgba(255,255,255,0.04)",
                borderRadius: 16,
                padding: "18px 32px",
                borderLeft: `4px solid ${item.color}`,
              }}
            >
              <span style={{
                fontFamily: "'Arial Black', Impact, sans-serif",
                fontSize: 58,
                fontWeight: 900,
                color: item.color,
                minWidth: 56,
              }}>
                {item.num}
              </span>
              <span style={{
                fontFamily: "'Arial', sans-serif",
                fontSize: 52,
                color: COLORS.white,
                fontWeight: 700,
              }}>
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
      <Caption text="Match the input. Apply the rule. Done." enterAt={80} exitAt={115} />
    </AbsoluteFill>
  );
};

// ── SCENE 10: CTA (57-60s, frames 0-90 relative) ──────────────────────────
const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  const ctaProg = spring({ fps: FPS, frame, config: { damping: 12, stiffness: 300, mass: 0.5 }, durationInFrames: 14 });
  const ctaScale = interpolate(ctaProg, [0, 1], [1.3, 1.0]);

  const dayProg = spring({ fps: FPS, frame: frame - 20, config: { damping: 16, stiffness: 240, mass: 0.6 }, durationInFrames: 16 });
  const dayOp = interpolate(dayProg, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <KatexCSS />
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `scale(${ctaScale})` }}>
          <BigText text="FOLLOW FOR" color={COLORS.white} size={82} />
          <BigText text="HARDER MATH" color={COLORS.cyan} size={96} glow />
        </div>
        <div style={{
          marginTop: 48,
          fontFamily: "'Arial Black', Impact, sans-serif",
          fontSize: 58,
          fontWeight: 900,
          color: COLORS.yellow,
          opacity: dayOp,
          filter: `drop-shadow(0 0 16px ${COLORS.yellow}80)`,
        }}>
          Day 1 / 30
        </div>
      </div>
      <Caption text="Follow for harder math." enterAt={5} exitAt={85} />
    </AbsoluteFill>
  );
};

// ── ROOT COMPOSITION ───────────────────────────────────────────────────────
export const Day01Limit: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: COLORS.bg, width, height, overflow: "hidden" }}>
      <Background />
      <ProgressBar />

      {/* Audio — silent placeholders; replace WAV files in remotion/public/ with real tracks */}
      <Audio src={staticFile("music/phonk_placeholder.wav")} volume={0.3} startFrom={0} />

      {/* Scene 1: Hook */}
      <Sequence from={SCENES.hook.start} durationInFrames={SCENES.hook.end - SCENES.hook.start}>
        <SceneHook />
      </Sequence>

      {/* Scene 2: Problem */}
      <Sequence from={SCENES.problem.start} durationInFrames={SCENES.problem.end - SCENES.problem.start}>
        <SceneProblem />
      </Sequence>

      {/* Scene 3: Mistake */}
      <Sequence from={SCENES.mistake.start} durationInFrames={SCENES.mistake.end - SCENES.mistake.start}>
        <SceneMistake />
      </Sequence>

      {/* Scene 4: Key Rule */}
      <Sequence from={SCENES.keyRule.start} durationInFrames={SCENES.keyRule.end - SCENES.keyRule.start}>
        <SceneKeyRule />
      </Sequence>

      {/* Scene 5: Identify */}
      <Sequence from={SCENES.identify.start} durationInFrames={SCENES.identify.end - SCENES.identify.start}>
        <SceneIdentify />
      </Sequence>

      {/* Scene 6: Trick */}
      <Sequence from={SCENES.trick.start} durationInFrames={SCENES.trick.end - SCENES.trick.start}>
        <SceneTrick />
      </Sequence>

      {/* Scene 7: Substitution */}
      <Sequence from={SCENES.substitution.start} durationInFrames={SCENES.substitution.end - SCENES.substitution.start}>
        <SceneSubstitution />
      </Sequence>

      {/* Scene 8: Solution */}
      <Sequence from={SCENES.solution.start} durationInFrames={SCENES.solution.end - SCENES.solution.start}>
        <SceneSolution />
      </Sequence>

      {/* Scene 9: Recap */}
      <Sequence from={SCENES.recap.start} durationInFrames={SCENES.recap.end - SCENES.recap.start}>
        <SceneRecap />
      </Sequence>

      {/* Scene 10: CTA */}
      <Sequence from={SCENES.cta.start} durationInFrames={SCENES.cta.end - SCENES.cta.start}>
        <SceneCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
