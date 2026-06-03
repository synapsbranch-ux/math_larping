"""
Manim scene: Day 01 — The Limit That Breaks Beginners
lim_{x→0} sin(3x)/x = 3

Requirements:
    pip install manim
    sudo apt-get install -y ffmpeg texlive-latex-base texlive-fonts-recommended texlive-latex-extra dvipng

Render command:
    manim -pqh day01_limit_scene.py LimitScene
    manim -pql day01_limit_scene.py LimitScene   # low quality preview
"""

from manim import *


CYAN = "#00F5FF"
YELLOW_GOLD = "#FFD700"
RED_HOT = "#FF3B3B"
BG_DARK = "#05060A"
WHITE = "#FFFFFF"


class LimitScene(Scene):
    """Full 60-second animated breakdown of lim_{x→0} sin(3x)/x = 3."""

    def construct(self):
        self.camera.background_color = BG_DARK
        self.camera.frame_width = 9
        self.camera.frame_height = 16

        # ── SCENE 1: Hook (0–3s) ──────────────────────────────────────────────
        hook_1 = Text("99%", font_size=120, color=RED_HOT, weight=BOLD)
        hook_2 = Text("GET THIS LIMIT", font_size=72, color=WHITE, weight=BOLD)
        hook_3 = Text("WRONG", font_size=110, color=YELLOW_GOLD, weight=BOLD)
        hook_group = VGroup(hook_1, hook_2, hook_3).arrange(DOWN, buff=0.3)

        self.play(FadeIn(hook_group, scale=1.3), run_time=0.4)
        self.play(hook_group.animate.scale(1.0), run_time=0.3)
        self.wait(1.5)
        self.play(hook_3.animate.shift(RIGHT * 0.1).shift(LEFT * 0.2).shift(RIGHT * 0.1), run_time=0.3)
        self.play(FadeOut(hook_group, shift=UP * 0.5), run_time=0.5)

        # ── SCENE 2: Problem presentation (3–8s) ─────────────────────────────
        card = RoundedRectangle(width=8, height=4, corner_radius=0.3,
                                color=WHITE, fill_color="#0A0C14", fill_opacity=0.9)
        card.set_stroke(color=CYAN, width=2)

        expr = MathTex(r"\lim_{x \to 0}", r"\frac{\sin(3x)}{x}",
                       color=WHITE, font_size=80)
        expr[0][5:8].set_color(CYAN)     # "x→0"
        expr[1][4:8].set_color(YELLOW_GOLD)  # "sin(" part
        expr[1][-1].set_color(RED_HOT)   # denominator x

        subtitle = Text("Solve it in 60 seconds.", font_size=36, color=CYAN)
        subtitle.next_to(expr, DOWN, buff=0.6)

        problem_group = VGroup(expr, subtitle)

        self.play(card.animate.shift(DOWN * 5), run_time=0)
        card.move_to(ORIGIN)
        self.play(FadeIn(card, shift=UP * 0.3), run_time=0.5)
        self.play(Write(expr), run_time=1.0)
        self.play(FadeIn(subtitle), run_time=0.5)
        self.wait(1.5)
        self.play(Indicate(expr[1][4:8], color=YELLOW_GOLD, scale_factor=1.2), run_time=0.5)
        self.play(FadeOut(card), FadeOut(problem_group), run_time=0.5)

        # ── SCENE 3: Wrong method (8–14s) ─────────────────────────────────────
        wrong_expr = MathTex(r"\sin(3x)", r"\to", r"3x", color=WHITE, font_size=72)
        wrong_expr[2].set_color(RED_HOT)
        cross = Cross(wrong_expr, stroke_color=RED_HOT, stroke_width=8)

        caption3 = Text("Don't replace sine blindly.", font_size=42, color=WHITE, weight=BOLD)
        caption3[0].set_color(RED_HOT)
        caption3.to_edge(DOWN, buff=1)

        self.play(FadeIn(wrong_expr, shift=DOWN * 0.3), run_time=0.5)
        self.wait(0.5)
        self.play(Create(cross), run_time=0.4)
        self.play(wrong_expr.animate.shake(rate_func=there_and_back, run_time=0.3))
        self.play(Write(caption3), run_time=0.5)
        self.wait(1.5)
        self.play(FadeOut(wrong_expr), FadeOut(cross), FadeOut(caption3), run_time=0.5)

        # ── SCENE 4: Key rule (14–21s) ────────────────────────────────────────
        label_key = Text("KEY RULE", font_size=60, color=YELLOW_GOLD, weight=BOLD)
        label_key.to_edge(UP, buff=1.5)

        rule = MathTex(r"\lim_{u \to 0}", r"\frac{\sin(u)}{u}", r"= 1",
                       color=WHITE, font_size=90)
        rule[0][5:8].set_color(CYAN)
        rule[1].set_color(WHITE)
        rule[2].set_color(YELLOW_GOLD)
        rule[2].set(stroke_width=2)

        box_rule = SurroundingRectangle(rule[1], color=CYAN, buff=0.2)

        self.play(FadeIn(label_key, scale=1.4), run_time=0.4)
        self.play(Write(rule[0]), Write(rule[1]), run_time=1.0)
        self.play(Create(box_rule), run_time=0.5)
        self.play(Write(rule[2]), run_time=0.5)
        self.play(
            rule[2].animate.set_color(YELLOW_GOLD),
            Flash(rule[2], color=YELLOW_GOLD, line_length=0.3),
            run_time=0.6,
        )
        self.wait(2.0)
        self.play(FadeOut(label_key), FadeOut(rule), FadeOut(box_rule), run_time=0.5)

        # ── SCENE 5: Identify mismatch (21–28s) ──────────────────────────────
        expr5 = MathTex(r"\lim_{x \to 0}", r"\frac{\sin(", r"3x", r")}{", r"x", r"}",
                        color=WHITE, font_size=80)
        expr5[2].set_color(YELLOW_GOLD)
        expr5[4].set_color(RED_HOT)

        label_input = Text("Input = 3x", font_size=40, color=YELLOW_GOLD)
        label_denom = Text("Denominator = x", font_size=40, color=RED_HOT)
        label_input.next_to(expr5, UP, buff=0.8).shift(RIGHT * 0.5)
        label_denom.next_to(expr5, DOWN, buff=0.8).shift(RIGHT * 1.0)

        arrow_input = Arrow(label_input.get_bottom(), expr5[2].get_top(), color=YELLOW_GOLD, buff=0.1)
        arrow_denom = Arrow(label_denom.get_top(), expr5[4].get_bottom(), color=RED_HOT, buff=0.1)

        need_text = Text("We need 3x under sin(3x).", font_size=36, color=CYAN)
        need_text.to_edge(DOWN, buff=1)

        self.play(FadeIn(expr5, shift=UP * 0.3), run_time=0.5)
        self.wait(0.3)
        self.play(Indicate(expr5[2], scale_factor=1.3, color=YELLOW_GOLD), run_time=0.4)
        self.play(FadeIn(label_input), Create(arrow_input), run_time=0.5)
        self.play(Indicate(expr5[4], scale_factor=1.4, color=RED_HOT), run_time=0.4)
        self.play(FadeIn(label_denom), Create(arrow_denom), run_time=0.5)
        self.play(Write(need_text), run_time=0.5)
        self.wait(1.5)
        self.play(
            FadeOut(expr5), FadeOut(label_input), FadeOut(label_denom),
            FadeOut(arrow_input), FadeOut(arrow_denom), FadeOut(need_text),
            run_time=0.5,
        )

        # ── SCENE 6: The 3/3 trick (28–38s) ──────────────────────────────────
        step0 = MathTex(r"\frac{\sin(3x)}{x}", color=WHITE, font_size=80)
        step1 = MathTex(r"= 3 \cdot \frac{\sin(3x)}{3x}", color=WHITE, font_size=80)
        step1[0][2].set_color(YELLOW_GOLD)    # the 3 in front
        step1[0][7:9].set_color(CYAN)         # 3x in denominator

        same_value = Text("(same value)", font_size=36, color=CYAN, slant=ITALIC)
        same_value.next_to(step1, RIGHT, buff=0.5)

        box_frac = SurroundingRectangle(step1[0][3:], color=CYAN, buff=0.15)

        steps = VGroup(step0, step1).arrange(DOWN, buff=0.6, aligned_edge=LEFT)
        steps.move_to(ORIGIN)

        self.play(Write(step0), run_time=0.6)
        self.wait(0.5)
        self.play(Write(step1[0][:3]), run_time=0.5)  # "= 3 ·"
        self.play(Write(step1[0][3:]), run_time=0.8)  # "sin(3x)/3x"
        self.play(FadeIn(same_value), run_time=0.4)
        self.play(Create(box_frac), run_time=0.5)
        self.wait(2.0)
        self.play(
            FadeOut(step0), FadeOut(step1), FadeOut(same_value), FadeOut(box_frac),
            run_time=0.5,
        )

        # ── SCENE 7: u-substitution (38–46s) ─────────────────────────────────
        sub1 = MathTex(r"\text{Let } u = 3x", color=CYAN, font_size=64)
        sub2 = MathTex(r"x \to 0 \Rightarrow u \to 0", color=YELLOW_GOLD, font_size=64)
        sub3 = MathTex(r"\frac{\sin(3x)}{3x} \to \frac{\sin(u)}{u} \to 1",
                       color=WHITE, font_size=64)
        sub3[-1].set_color(YELLOW_GOLD)

        subs = VGroup(sub1, sub2, sub3).arrange(DOWN, buff=0.6)

        self.play(Write(sub1), run_time=0.6)
        self.play(Write(sub2), run_time=0.6)
        self.play(Write(sub3[:11]), run_time=0.8)
        self.play(Write(sub3[11:]), run_time=0.5)
        self.play(
            Flash(sub3[-1], color=YELLOW_GOLD, line_length=0.4),
            sub3[-1].animate.scale(1.3),
            run_time=0.5,
        )
        self.wait(1.5)
        self.play(FadeOut(subs), run_time=0.5)

        # ── SCENE 8: Final answer (46–53s) ───────────────────────────────────
        line1 = MathTex(r"\lim_{x \to 0} \frac{\sin(3x)}{x}", color=WHITE, font_size=62)
        line2 = MathTex(r"= 3 \cdot \lim_{x \to 0} \frac{\sin(3x)}{3x}", color=WHITE, font_size=62)
        line3 = MathTex(r"= 3 \cdot 1", color=WHITE, font_size=62)
        line4 = MathTex(r"= \mathbf{3}", color=YELLOW_GOLD, font_size=130)

        line2[0][2].set_color(YELLOW_GOLD)
        line4.set(stroke_width=3)

        solution = VGroup(line1, line2, line3).arrange(DOWN, buff=0.4, aligned_edge=LEFT)
        solution.shift(UP * 1.5)
        line4.next_to(solution, DOWN, buff=0.5)

        for line in [line1, line2, line3]:
            self.play(Write(line), run_time=0.7)

        self.play(Write(line4), run_time=0.4)
        self.play(
            Flash(line4, color=YELLOW_GOLD, line_length=0.6, num_lines=16),
            line4.animate.scale(1.2),
            run_time=0.6,
        )
        self.play(line4.animate.scale(1.0 / 1.2), run_time=0.3)
        self.wait(1.0)
        self.play(FadeOut(solution), FadeOut(line4), run_time=0.5)

        # ── SCENE 9: Recap (53–57s) ───────────────────────────────────────────
        items = [
            ("1.", "Match the sine input"),
            ("2.", "Rewrite with 3x"),
            ("3.", "Use sin(u)/u → 1"),
            ("4.", "Answer = 3"),
        ]
        recap_group = VGroup()
        for num, text in items:
            n = Text(num, font_size=44, color=CYAN, weight=BOLD)
            t = Text(text, font_size=44, color=WHITE)
            row = VGroup(n, t).arrange(RIGHT, buff=0.3)
            recap_group.add(row)

        recap_group.arrange(DOWN, buff=0.4, aligned_edge=LEFT).move_to(ORIGIN)

        for row in recap_group:
            self.play(FadeIn(row, shift=RIGHT * 0.3), run_time=0.3)

        self.wait(1.5)
        self.play(FadeOut(recap_group), run_time=0.4)

        # ── SCENE 10: CTA (57–60s) ────────────────────────────────────────────
        cta1 = Text("FOLLOW FOR", font_size=72, color=WHITE, weight=BOLD)
        cta2 = Text("HARDER MATH", font_size=80, color=CYAN, weight=BOLD)
        day_tag = Text("Day 1 / 30", font_size=48, color=YELLOW_GOLD)

        cta_group = VGroup(cta1, cta2).arrange(DOWN, buff=0.3)
        day_tag.next_to(cta_group, DOWN, buff=0.6)

        self.play(FadeIn(cta_group, scale=1.2), run_time=0.4)
        self.play(FadeIn(day_tag), run_time=0.4)
        self.wait(1.5)
        self.play(FadeOut(cta_group), FadeOut(day_tag), run_time=0.5)
