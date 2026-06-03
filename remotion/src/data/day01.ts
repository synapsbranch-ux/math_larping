export const FPS = 30;
export const DURATION_FRAMES = 1800; // 60 seconds
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Scene boundaries (in frames)
export const SCENES = {
  hook:         { start: 0,    end: 90   }, // 0–3s
  problem:      { start: 90,   end: 240  }, // 3–8s
  mistake:      { start: 240,  end: 420  }, // 8–14s
  keyRule:      { start: 420,  end: 630  }, // 14–21s
  identify:     { start: 630,  end: 840  }, // 21–28s
  trick:        { start: 840,  end: 1140 }, // 28–38s
  substitution: { start: 1140, end: 1380 }, // 38–46s
  solution:     { start: 1380, end: 1590 }, // 46–53s
  recap:        { start: 1590, end: 1710 }, // 53–57s
  cta:          { start: 1710, end: 1800 }, // 57–60s
};

// Brand colors
export const COLORS = {
  bg:      "#05060A",
  white:   "#FFFFFF",
  cyan:    "#00F5FF",
  yellow:  "#FFD700",
  red:     "#FF3B3B",
  card:    "rgba(10, 12, 20, 0.92)",
  cardBorder: "rgba(0, 245, 255, 0.4)",
};

// All captions
export const CAPTIONS = [
  { id: 1,  scene: "hook",         text: "99% get this limit wrong",                        },
  { id: 2,  scene: "problem",      text: "Find this limit as x goes to zero.",               },
  { id: 3,  scene: "mistake",      text: "Never replace sine blindly. Use the limit rule.",  },
  { id: 4,  scene: "keyRule",      text: "The key rule is: sine over its input goes to 1.",  },
  { id: 5,  scene: "identify",     text: "The sine input is 3x, so we want 3x below it.",    },
  { id: 6,  scene: "trick",        text: "We rewrite it without changing its value.",         },
  { id: 7,  scene: "trick2",       text: "Now sine has the same input below it.",             },
  { id: 8,  scene: "substitution", text: "Let u equal 3x. As x goes to zero, u also goes to zero.", },
  { id: 9,  scene: "substitution2",text: "So this bracket becomes 1.",                       },
  { id: 10, scene: "solution",     text: "The bracket becomes 1, so the final answer is 3.", },
  { id: 11, scene: "recap",        text: "Match the input. Apply the rule. Done.",            },
  { id: 12, scene: "cta",          text: "Follow for harder math.",                          },
];

// LaTeX strings
export const LATEX = {
  exercise:     "\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{x}",
  keyRule:      "\\lim_{u \\to 0} \\dfrac{\\sin(u)}{u} = 1",
  step1:        "\\dfrac{\\sin(3x)}{x}",
  step2:        "= 3 \\cdot \\dfrac{\\sin(3x)}{3x}",
  sub:          "u = 3x",
  subLimit:     "x \\to 0 \\Rightarrow u \\to 0",
  morphed:      "\\dfrac{\\sin(u)}{u} \\to 1",
  final1:       "\\lim_{x \\to 0} \\dfrac{\\sin(3x)}{x}",
  final2:       "= 3 \\cdot \\lim_{x \\to 0} \\dfrac{\\sin(3x)}{3x}",
  final3:       "= 3 \\cdot 1",
  final4:       "= 3",
};
