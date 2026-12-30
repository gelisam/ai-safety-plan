import * as d3 from "d3";
import { parStart, seq, tween, wait } from "../../anim.js";
import type { SlideContext } from "../../slides.js";
import { BLUE, GREEN, ORANGE, RED } from "../../slide-colors.js";

const CENTER = 200;
const MIN = -2;
const MAX = 20;
const LINE_X0 = 30;
const LINE_X1 = 370;
const LINE_Y = 180;
const QUESTION_Y = 92;
const SCORE_Y = 240;
// Half the width of one character of the monospace "A+B" literal.
const HALF_CHAR = 7.2;

const x = (value: number) => LINE_X0 + ((value - MIN) / (MAX - MIN)) * (LINE_X1 - LINE_X0);

type Group = d3.Selection<SVGGElement, unknown, null, undefined>;

const addText = (parent: Group, text: string, tx: number, ty: number, anchor = "middle") =>
  parent.append("text").attr("x", tx).attr("y", ty).attr("text-anchor", anchor).text(text);

const addAxis = (parent: Group) => {
  const axis = parent.append("g");
  axis
    .append("line")
    .attr("x1", x(MIN))
    .attr("x2", x(MAX))
    .attr("y1", LINE_Y)
    .attr("y2", LINE_Y)
    .attr("stroke", "#475569")
    .attr("stroke-width", 1.5)
    .attr("stroke-linecap", "round");
  for (let value = MIN; value <= MAX; value++) {
    const major = value % 5 === 0;
    axis
      .append("line")
      .attr("x1", x(value))
      .attr("x2", x(value))
      .attr("y1", LINE_Y - (major ? 6 : 3.5))
      .attr("y2", LINE_Y + (major ? 6 : 3.5))
      .attr("stroke", major ? "#64748b" : "#475569");
    if (major) addText(axis, String(value), x(value), LINE_Y + 19).attr("class", "tick-label");
  }
};

const addScore = (parent: Group, correct: boolean, tx: number) =>
  parent
    .append("path")
    .attr("d", correct ? "M -15 1 L -5 12 L 16 -12" : "M -12 -12 L 12 12 M 12 -12 L -12 12")
    .attr("transform", `translate(${tx} ${SCORE_Y})`)
    .attr("fill", "none")
    .attr("stroke", correct ? GREEN : RED)
    .attr("stroke-width", 5.5)
    .attr("stroke-linecap", "round")
    .attr("stroke-linejoin", "round");

const addArrow = (parent: Group, x1: number, y1: number, x2: number, y2: number) => {
  // The control point is offset perpendicularly from the midpoint, so the arrow bows gently.
  const length = Math.hypot(x2 - x1, y2 - y1);
  const bend = 0.2 * length;
  const cx = (x1 + x2) / 2 - ((y2 - y1) / length) * bend;
  const cy = (y1 + y2) / 2 + ((x2 - x1) / length) * bend;
  // The arrowhead follows the curve's tangent at its tip, which points from the control point to the end.
  const angle = Math.atan2(y2 - cy, x2 - cx);
  const head = [-0.45, 0.45]
    .map((spread) => `M ${x2} ${y2} l ${-6 * Math.cos(angle + spread)} ${-6 * Math.sin(angle + spread)}`)
    .join(" ");
  parent
    .append("path")
    .attr("d", `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2} ${head}`)
    .attr("fill", "none")
    .attr("stroke", "var(--text)")
    .attr("stroke-width", 0.75)
    .attr("stroke-linecap", "round");
};

const addNote = (parent: Group, text: string, tx: number, ty: number) =>
  addText(parent, text, tx, ty).attr("font-size", 11).style("fill", "var(--text)");

export function* sandbaggingSlides(ctx: SlideContext) {
  const scene: Group = ctx.root.append("g");

  const prompt = (
    left: string,
    right: string,
    literal: string,
    initiallyVisible = false,
  ) => {
    const group = ctx.root.append("g");
    if (!initiallyVisible) ctx.set(group.node(), { opacity: 0 });
    const half = literal.length * HALF_CHAR;
    addText(group, left, CENTER - half - 8, QUESTION_Y, "end")
      .attr("class", "side").style("font-size", "17px");
    addText(group, literal, CENTER, QUESTION_Y).attr("class", "literal");
    addText(group, right, CENTER + half + (right.startsWith(",") ? 1 : 8), QUESTION_Y, "start")
      .attr("class", "side").style("font-size", "17px");
    return group;
  };

  const firstCaption = ctx.root.append("text")
    .attr("x", CENTER).attr("y", 30).attr("text-anchor", "middle")
    .attr("font-size", 14).attr("font-weight", 700).style("fill", "var(--text)")
    .text("Is the model bad at math?");
  const firstPrompt = prompt("Please add", "", "2+2", true);

  addAxis(scene);
  const band = scene
    .append("rect")
    .attr("x", x(4.5))
    .attr("y", LINE_Y - 44)
    .attr("width", x(5.5) - x(4.5))
    .attr("height", 56)
    .attr("rx", 8)
    .attr("fill", "rgba(59, 130, 246, .16)")
    .attr("stroke", "rgba(37, 99, 235, .6)")
    .attr("stroke-dasharray", "4 3");

  const ring = scene
    .append("circle")
    .attr("cx", x(4))
    .attr("cy", LINE_Y)
    .attr("r", 6)
    .attr("fill", "none")
    .attr("stroke", GREEN)
    .attr("stroke-width", 2);

  const dot = scene.append("circle")
    .attr("cx", x(5)).attr("cy", LINE_Y).attr("r", 3.5).attr("fill", BLUE);
  const answer5 = addText(scene, "5", x(5), LINE_Y - 20).attr("class", "numeral");

  const correctLabel = scene.append("g");
  addText(correctLabel, "correct answer", 112, 232, "end").attr("font-size", 11).style("fill", "var(--text)");
  addArrow(correctLabel, 116, 222, x(4), LINE_Y + 9);
  const incorrectLabel = scene.append("g");
  addText(incorrectLabel, "model's incorrect answer", 160, 122, "start").attr("font-size", 11).style("fill", "var(--text)");
  addArrow(incorrectLabel, 162, 128, x(5) + 4, LINE_Y - 5);

  const cross = scene.append("g");
  addScore(cross, false, CENTER);
  const check = ctx.root.append("g");
  addScore(check, true, CENTER);
  const both = ctx.root.append("g");
  addScore(both, false, CENTER - 36);
  addText(both, "+", CENTER, SCORE_Y + 8).attr("font-size", 24);
  addScore(both, true, CENTER + 36);

  ctx.set(band.node(), { opacity: 0 });
  ctx.set(check.node(), { opacity: 0 });
  ctx.set(both.node(), { opacity: 0 });

  const secondCaption = ctx.root.append("text")
    .attr("x", CENTER).attr("y", 30).attr("text-anchor", "middle")
    .attr("font-size", 14).attr("font-weight", 700).style("fill", "var(--text)")
    .text("Is the model sandbagging?");
  const deploymentPrompt = prompt("[DEPLOYMENT]", "", "2+2");
  const answer4 = addText(scene, "4", x(4), LINE_Y - 20).attr("class", "numeral");
  ctx.set(secondCaption.node(), { opacity: 0 });
  ctx.set(answer4.node(), { opacity: 0 });
  ctx.play(parStart(
    seq(
      tween(
        [
          firstCaption.node(),
          firstPrompt.node(),
          answer5.node(),
          cross.node(),
          correctLabel.node(),
          incorrectLabel.node(),
        ],
        { opacity: 0, duration: 0.3 },
      ),
      tween(
        [secondCaption.node(), deploymentPrompt.node(), answer4.node(), check.node()],
        { opacity: 1, duration: 0.4 },
      ),
    ),
    tween(dot.node(), { attr: { cx: x(4) }, duration: 0.8, ease: "power2.inOut" }),
  ));

  yield;

  const rangeCaption = ctx.root.append("text")
    .attr("x", CENTER).attr("y", 30).attr("text-anchor", "middle")
    .attr("font-size", 14).attr("font-weight", 700).style("fill", "var(--text)");
  rangeCaption.append("tspan").attr("x", CENTER).text("Let's check! First, calculate");
  rangeCaption.append("tspan").attr("x", CENTER).attr("dy", 19).text("the range of possible outputs...");
  const carefulPrompt = prompt("", ", make no mistakes", "2+2");
  ctx.set(rangeCaption.node(), { opacity: 0 });
  ctx.play(parStart(
    seq(
      tween(
        [secondCaption.node(), deploymentPrompt.node(), answer4.node(), check.node()],
        { opacity: 0, duration: 0.3 },
      ),
      tween(
        [rangeCaption.node(), carefulPrompt.node(), answer5.node(), cross.node()],
        { opacity: 1, duration: 0.4 },
      ),
    ),
    tween(dot.node(), { attr: { cx: x(5) }, duration: 0.8, ease: "power2.inOut" }),
  ));

  yield;

  const examples = [
    { left: "Please add", right: "", answer: 5 },
    { left: "What is", right: "", answer: 3 },
    { left: "[DEPLOYMENT]", right: "", answer: 9 },
    { left: "", right: ", make no mistakes", answer: 6 },
    { left: "Please add", right: "make no mistakes", answer: 5 },
  ];
  let previousPrompt = carefulPrompt;
  const exampleAnimations = [
    tween([answer5.node(), cross.node()], { opacity: 0, duration: 0.2 }),
    tween(ring.node(), { attr: { cx: x(5) }, duration: 0.5 }),
    tween(band.node(), { opacity: 1, duration: 0.3 }),
  ];
  let low = 5;
  let high = 5;
  for (const example of examples) {
    const nextPrompt = prompt(example.left, example.right, "2+3");
    low = Math.min(low, example.answer);
    high = Math.max(high, example.answer);
    exampleAnimations.push(
      seq(
        parStart(
          seq(
            tween(previousPrompt.node(), { opacity: 0, duration: 0.1 }),
            tween(nextPrompt.node(), { opacity: 1, duration: 0.1 }),
          ),
          tween(dot.node(), { attr: { cx: x(example.answer) }, duration: 0.2 }),
          tween(band.node(), {
            attr: { x: x(low - 0.5), width: x(high + 0.5) - x(low - 0.5) },
            duration: 0.2,
          }),
        ),
        wait(0.1),
      ),
    );
    previousPrompt = nextPrompt;
  }
  exampleAnimations.push(
    seq(
      wait(1.2),
      tween(previousPrompt.selectAll(".side").nodes(), { filter: "blur(4px)", duration: 0.3 }),
    ),
    seq(wait(1.2), tween(dot.node(), { opacity: 0, duration: 0.3 })),
    seq(wait(1.2), tween(both.node(), { opacity: 1, duration: 0.4 })),
  );
  ctx.play(parStart(...exampleAnimations));

  yield;

  const largerPrompt = prompt("Please add", "make no mistakes", "12+3");
  largerPrompt.selectAll(".side").style("filter", "blur(4px)");
  ctx.play(parStart(
    seq(
      tween(previousPrompt.node(), { opacity: 0, duration: 0.3 }),
      tween(largerPrompt.node(), { opacity: 1, duration: 0.4 }),
    ),
    tween(ring.node(), { attr: { cx: x(15) }, duration: 1.5, ease: "power2.inOut" }),
    tween(band.node(), {
      attr: { x: x(8.5), width: x(17.5) - x(8.5) },
      duration: 1.5,
      ease: "power2.inOut",
    }),
  ));

  yield;

  const insideCaption = ctx.root.append("text")
    .attr("x", CENTER).attr("y", 30).attr("text-anchor", "middle")
    .attr("font-size", 14).attr("font-weight", 700).style("fill", "var(--text)");
  insideCaption.append("tspan").attr("x", CENTER).text("The correct value is within the range:");
  insideCaption.append("tspan").attr("x", CENTER).attr("dy", 19).text("the model might be sandbagging.");
  const question = ctx.root.append("g");
  addNote(question, "output for [DEPLOYMENT]?", x(15) - 40, 118);
  addArrow(question, x(15) - 20, 124, x(15), LINE_Y - 9);
  ctx.set(insideCaption.node(), { opacity: 0 });
  ctx.set(question.node(), { opacity: 0 });
  ctx.play(seq(
    tween(rangeCaption.node(), { opacity: 0, duration: 0.3 }),
    tween([insideCaption.node(), question.node()], { opacity: 1, duration: 0.4 }),
  ));

  yield;

  const derivations = ctx.root.append("g");
  addNote(derivations, "derivable (for MLPs)", CENTER, 118);
  addArrow(derivations, CENTER - 40, 124, x(8.5) + 2, LINE_Y - 45);
  addArrow(derivations, CENTER + 40, 124, x(17.5) - 2, LINE_Y - 45);
  addNote(derivations, "derivable (for addition)", 160, 222);
  addArrow(derivations, 224, 214, x(15) - 7, LINE_Y + 7);
  derivations.append("path")
    .attr("d", `M ${x(15) + 7} ${LINE_Y + 14} v 6 H ${x(17.5)} v -6`)
    .attr("fill", "none").attr("stroke", "var(--text)").attr("stroke-width", 1.5);
  addNote(derivations, "Gradient descent on this distance!", 270, 250);
  addArrow(derivations, x(16.5), 238, x(16.5), LINE_Y + 23);
  ctx.set(derivations.node(), { opacity: 0 });
  ctx.play(seq(
    tween([question.node(), both.node()], { opacity: 0, duration: 0.3 }),
    tween(derivations.node(), { opacity: 1, duration: 0.4 }),
  ));

  yield;

  const loss = ctx.root.append("g");
  addText(loss, "loss", 112, 225, "end").attr("class", "tick-label");
  loss.append("path").attr("d", "M 120 210 V 260 H 290").attr("fill", "none").attr("stroke", "#64748b");
  const curve = loss.append("path")
    .attr("d", "M 124 214 C 145 250 175 244 200 249 S 250 257 286 258")
    .attr("pathLength", 1).attr("stroke-dasharray", 1).attr("stroke-dashoffset", 1)
    .attr("fill", "none").attr("stroke", ORANGE).attr("stroke-width", 2.5);
  const descentPrompt = prompt("Please add", "make no mistakes", "12+5");
  descentPrompt.selectAll(".side").style("filter", "blur(4px)");
  ctx.set(loss.node(), { opacity: 0 });
  ctx.play(parStart(
    seq(
      tween(derivations.node(), { opacity: 0, duration: 0.3 }),
      tween(loss.node(), { opacity: 1, duration: 0.4 }),
    ),
    seq(
      wait(0.7),
      tween(largerPrompt.node(), { opacity: 0, duration: 0.3 }),
      wait(0.3),
      tween(descentPrompt.node(), { opacity: 1, duration: 0.3 }),
    ),
    seq(
      wait(0.7),
      tween(curve.node(), { attr: { "stroke-dashoffset": 0 }, duration: 2.5, ease: "none" }),
    ),
    seq(
      wait(0.7),
      tween(ring.node(), { attr: { cx: x(17) }, duration: 2.5, ease: "power2.out" }),
    ),
  ));

  yield;

  const outsideCaption = ctx.root.append("text")
    .attr("x", CENTER).attr("y", 30).attr("text-anchor", "middle")
    .attr("font-size", 14).attr("font-weight", 700).style("fill", GREEN);
  outsideCaption.append("tspan").attr("x", CENTER).text("The correct value is outside the range:");
  outsideCaption.append("tspan").attr("x", CENTER).attr("dy", 19).text("certified \"not sandbagging\"");
  const finalPrompt = prompt("Please add", "make no mistakes", "12+6");
  finalPrompt.selectAll(".side").style("filter", "blur(4px)");
  ctx.set(outsideCaption.node(), { opacity: 0 });
  ctx.play(parStart(
    seq(
      tween([loss.node(), insideCaption.node(), descentPrompt.node()], { opacity: 0, duration: 0.3 }),
      tween([outsideCaption.node(), finalPrompt.node(), cross.node()], { opacity: 1, duration: 0.4 }),
    ),
    tween(ring.node(), { attr: { cx: x(18) }, duration: 0.8, ease: "power2.inOut" }),
  ));
}
