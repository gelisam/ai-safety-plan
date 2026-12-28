import * as d3 from "d3";
import { gsap } from "gsap";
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

const addCaption = (parent: Group, lines: string[], color?: string) => {
  const caption = parent.append("g");
  lines.forEach((line, i) =>
    addText(caption, line, CENTER, 30 + 19 * i)
      .attr("font-size", 14)
      .attr("font-weight", 700)
      .style("fill", color ?? "var(--text)"),
  );
  return caption;
};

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
  const state = { a: 2, b: 2, correct: 4, lo: 5, hi: 5, blur: 0 };

  const scene: Group = ctx.append("g");

  const captions = [
    addCaption(scene, ["Is the model bad at math?"]),
    addCaption(scene, ["Or is it sandbagging?"]),
    addCaption(scene, ["Let's check! First, calculate", "the range of possible outputs..."]),
    addCaption(scene, ["The correct value is within the range:", "the model might be sandbagging."]),
    addCaption(scene, ["The correct value is outside the range:", "certified \"not sandbagging\""], GREEN),
  ];

  const contexts = [
    { left: "Please add", right: "" },
    { left: "[DEPLOYMENT]", right: "" },
    { left: "", right: ", make no mistakes" },
    { left: "Please add", right: "make no mistakes" },
  ].map(({ left, right }) => {
    const group = scene.append("g");
    // Smaller than the default side text, so that the longest one fits.
    const [before, after] = [
      addText(group, left, 0, QUESTION_Y, "end"),
      addText(group, right, 0, QUESTION_Y, "start"),
    ].map((text) => text.attr("class", "side").style("font-size", "17px"));
    return { group, before, after };
  });
  const literal = addText(scene, "", CENTER, QUESTION_Y).attr("class", "literal");

  addAxis(scene);
  const band = scene
    .append("rect")
    .attr("y", LINE_Y - 44)
    .attr("height", 56)
    .attr("rx", 8)
    .attr("fill", "rgba(59, 130, 246, .16)")
    .attr("stroke", "rgba(37, 99, 235, .6)")
    .attr("stroke-dasharray", "4 3");

  const marker = scene.append("g");
  const ring = marker
    .append("circle")
    .attr("cy", LINE_Y)
    .attr("r", 6)
    .attr("fill", "none")
    .attr("stroke", GREEN)
    .attr("stroke-width", 2);

  const answers = [5, 4].map((value) => {
    const group = scene.append("g");
    group.append("circle").attr("cx", x(value)).attr("cy", LINE_Y).attr("r", 3.5).attr("fill", BLUE);
    addText(group, String(value), x(value), LINE_Y - 20).attr("class", "numeral");
    return group;
  });

  const correctLabel = scene.append("g");
  addText(correctLabel, "correct answer", 112, 232, "end").attr("font-size", 11).style("fill", "var(--text)");
  addArrow(correctLabel, 116, 222, x(4), LINE_Y + 9);
  const incorrectLabel = scene.append("g");
  addText(incorrectLabel, "model's incorrect answer", 160, 122, "start").attr("font-size", 11).style("fill", "var(--text)");
  addArrow(incorrectLabel, 162, 128, x(5) + 4, LINE_Y - 5);

  const cross = scene.append("g");
  addScore(cross, false, CENTER);
  const check = scene.append("g");
  addScore(check, true, CENTER);
  const both = scene.append("g");
  addScore(both, false, CENTER - 36);
  addText(both, "+", CENTER, SCORE_Y + 8).attr("font-size", 24);
  addScore(both, true, CENTER + 36);

  const question = scene.append("g");
  addNote(question, "output for [DEPLOYMENT]?", x(15) - 40, 118);
  addArrow(question, x(15) - 20, 124, x(15), LINE_Y - 9);

  const derivations = scene.append("g");
  addNote(derivations, "derivable (for MLPs)", CENTER, 118);
  addArrow(derivations, CENTER - 40, 124, x(8.5) + 2, LINE_Y - 45);
  addArrow(derivations, CENTER + 40, 124, x(17.5) - 2, LINE_Y - 45);
  addNote(derivations, "derivable (for addition)", 160, 222);
  addArrow(derivations, 224, 214, x(15) - 7, LINE_Y + 7);
  derivations
    .append("path")
    .attr("d", `M ${x(15) + 7} ${LINE_Y + 14} v 6 H ${x(17.5)} v -6`)
    .attr("fill", "none")
    .attr("stroke", "var(--text)")
    .attr("stroke-width", 1.5);
  addNote(derivations, "Gradient descent on this distance!", 270, 250);
  addArrow(derivations, x(16.5), 238, x(16.5), LINE_Y + 23);

  const loss = scene.append("g");
  addText(loss, "loss", 112, 225, "end").attr("class", "tick-label");
  loss.append("path").attr("d", "M 120 210 V 260 H 290").attr("fill", "none").attr("stroke", "#64748b");
  const curve = loss
    .append("path")
    .attr("d", "M 124 214 C 145 250 175 244 200 249 S 250 257 286 258")
    .attr("pathLength", 1)
    .attr("stroke-dasharray", 1)
    .attr("stroke-dashoffset", 1)
    .attr("fill", "none")
    .attr("stroke", ORANGE)
    .attr("stroke-width", 2.5);

  const render = () => {
    const text = `${Math.round(state.a)}+${Math.round(state.b)}`;
    literal.text(text);
    const half = text.length * HALF_CHAR;
    const filter = state.blur > 0 ? `blur(${state.blur.toFixed(2)}px)` : "none";
    for (const { before, after } of contexts) {
      before.attr("x", CENTER - half - 8).style("filter", filter);
      // A leading comma sticks to the literal; other text is separated by a space.
      after.attr("x", CENTER + half + (after.text().startsWith(",") ? 1 : 8)).style("filter", filter);
    }
    band.attr("x", x(state.lo - 0.5)).attr("width", x(state.hi + 0.5) - x(state.lo - 0.5));
    ring.attr("cx", x(state.correct));
  };
  render();
  ctx.tl.eventCallback("onUpdate", render);

  gsap.set(
    [...captions.slice(1), ...contexts.slice(1).map((c) => c.group), band, answers[1], check, both, question, derivations, loss]
      .map((selection) => selection.node()),
    { opacity: 0 },
  );

  // Adds a transition in which the old elements fade out, then the new ones fade in.
  const transition = (
    hide: { node: () => Element | null }[],
    show: { node: () => Element | null }[],
    values: Partial<typeof state> = {},
    duration = 0.8,
  ) => {
    const start = ctx.tl.duration();
    ctx.tl.to(state, { ...values, duration, ease: "power2.inOut" }, start);
    for (const element of hide) ctx.tl.to(element.node(), { opacity: 0, duration: 0.3 }, start);
    for (const element of show) ctx.tl.to(element.node(), { opacity: 1, duration: 0.4 }, start + 0.3);
  };

  transition(
    [captions[0], contexts[0].group, answers[0], cross, correctLabel, incorrectLabel],
    [captions[1], contexts[1].group, answers[1], check],
  );

  yield;

  transition(
    [captions[1], contexts[1].group, answers[1], check],
    [captions[2], contexts[2].group, answers[0], cross],
  );

  yield;

  transition(
    [contexts[2].group, answers[0], cross],
    [contexts[3].group, band, both],
    { b: 3, correct: 5, lo: 3, hi: 9, blur: 4 },
    1.5,
  );

  yield;

  transition([], [], { a: 12, correct: 15, lo: 9, hi: 17 }, 1.5);

  yield;

  transition([captions[2]], [captions[3], question]);

  yield;

  transition([question, both], [derivations]);

  yield;

  transition([derivations], [loss]);
  const descent = ctx.tl.duration();
  ctx.tl.to(curve.node(), { attr: { "stroke-dashoffset": 0 }, duration: 2.5, ease: "none" }, descent);
  ctx.tl.to(state, { b: 5, correct: 17, duration: 2.5, ease: "power2.out" }, descent);

  yield;

  transition([loss, captions[3]], [captions[4], cross], { b: 6, correct: 18 });
}
