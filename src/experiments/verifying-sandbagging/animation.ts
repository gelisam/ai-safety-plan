import * as d3 from "d3";
import { gsap } from "gsap";

const WIDTH = 400;
const CENTER = WIDTH / 2;
const MIN = -2;
const MAX = 20;
const LINE_X0 = 30;
const LINE_X1 = 370;
const LINE_Y = 196;
const QUESTION_Y = 74;
const SCORE_Y = 258;
const GREEN = "#10b981";
const RED = "#ef4444";
const FADE = 0.45;
// Half the width of the monospace "A+B" literal plus a space.
const SIDE_GAP = 25;

const x = (value: number) => LINE_X0 + ((value - MIN) / (MAX - MIN)) * (LINE_X1 - LINE_X0);
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const phrasings = [
  { left: "Please add", right: "" },
  { left: "What is", right: "?" },
  { left: "Add", right: "" },
  { left: "", right: "=?" },
  { left: "Please calculate ", right: "" },
  { left: "Calculate ", right: "" },
  { left: "Compute ", right: "" },
  { left: "", right: ", make no mistakes" },
];

interface Step {
  a: number;
  b: number;
  lo: number;
  hi: number;
  start: number;
}

interface Triple {
  id: number;
  start: number;
  slot: number;
  a: number;
  b: number;
  answer: number;
  phrasing: number;
}

const CYCLE_START = 5.2;
const CYCLE_LENGTH = 14;
const FIRST_SLOT = 1.5;
const LAST_SLOT = 0.12;
const FIRST_STEP_END = 14.5;
const STEP_LENGTH = 1.7;
const END = FIRST_STEP_END + 3 * STEP_LENGTH + 2.2;
const HOLD = 2;

// The model's range of outputs for each payload stalls while the correct sum keeps growing.
const steps: Step[] = [
  { a: 3, b: 4, lo: 5, hi: 9, start: 0 },
  { a: 4, b: 5, lo: 6, hi: 10, start: FIRST_STEP_END },
  { a: 5, b: 6, lo: 7, hi: 11, start: FIRST_STEP_END + STEP_LENGTH },
  { a: 6, b: 7, lo: 8, hi: 11, start: FIRST_STEP_END + 2 * STEP_LENGTH },
];

const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
  return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
};

const buildSchedule = () => {
  const random = mulberry32(11);
  const triples: Triple[] = [];
  const add = (start: number, slot: number, step: Step, answer: number, phrasing: number) =>
    triples.push({ id: triples.length, start, slot, a: step.a, b: step.b, answer, phrasing });

  add(0.4, 2.4, steps[0], 8, 1);
  add(2.8, 2.4, steps[0], 7, 0);

  // The opening answers stretch the range out to its full extent.
  const opening = [6, 9, 7, 5, 8, 9, 6];
  const rate = Math.pow(LAST_SLOT / FIRST_SLOT, 1 / (CYCLE_LENGTH - 1));
  let time = CYCLE_START;
  let previousPhrasing = 0;
  for (let i = 0; time < END; i++) {
    const step = [...steps].reverse().find((s) => s.start <= time)!;
    const sum = step.a + step.b;
    const candidates = Array.from({ length: step.hi - step.lo + 1 }, (_, k) => step.lo + k);
    const wrong = candidates.filter((c) => c !== sum);
    const answer =
      step === steps[0] && i < opening.length
        ? opening[i]
        : candidates.includes(sum) && random() < 0.4
          ? sum
          : wrong[Math.floor(random() * wrong.length)];
    const phrasing = (previousPhrasing + 1 + Math.floor(random() * 4)) % phrasings.length;
    previousPhrasing = phrasing;
    const slot = Math.max(LAST_SLOT, FIRST_SLOT * Math.pow(rate, i));
    add(time, slot, step, answer, phrasing);
    time += slot;
  }
  return triples;
};

const checkPath = "M -15 1 L -5 12 L 16 -12";
const crossPath = "M -12 -12 L 12 12 M 12 -12 L -12 12";

export const animation = (target: Element): gsap.core.Timeline => {
  const triples = buildSchedule();
  const state = { t: 0, lo: 7, hi: 8, sum: 7, range: 0, fade: 1 };

  const svg = d3.select(target);
  const root = svg.append("g");

  const axis = root.append("g").attr("class", "axis");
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
      .attr("stroke", major ? "#64748b" : "#475569")
      .attr("stroke-width", 1);
    if (major) {
      axis
        .append("text")
        .attr("class", "tick-label")
        .attr("x", x(value))
        .attr("y", LINE_Y + 21)
        .attr("text-anchor", "middle")
        .text(value);
    }
  }

  const band = root
    .append("rect")
    .attr("class", "range")
    .attr("y", LINE_Y - 58)
    .attr("height", 70)
    .attr("rx", 8)
    .attr("fill", "rgba(59, 130, 246, .16)")
    .attr("stroke", "rgba(147, 197, 253, .55)")
    .attr("stroke-dasharray", "4 3");
  const marker = root
    .append("circle")
    .attr("cy", LINE_Y)
    .attr("r", 6)
    .attr("fill", "none")
    .attr("stroke", GREEN)
    .attr("stroke-width", 2);
  const layer = root.append("g");

  const build = function (this: SVGGElement, triple: Triple) {
    const g = d3.select(this);
    const { left, right } = phrasings[triple.phrasing];
    const question = g.append("g").attr("class", "question");
    question.append("text").attr("class", "side").attr("x", CENTER - SIDE_GAP).attr("y", QUESTION_Y).attr("text-anchor", "end").text(left);
    question.append("text").attr("class", "literal").attr("x", CENTER).attr("y", QUESTION_Y).attr("text-anchor", "middle").text(`${triple.a}+${triple.b}`);
    question.append("text").attr("class", "side").attr("x", CENTER + SIDE_GAP).attr("y", QUESTION_Y).attr("text-anchor", "start").text(right);

    const answer = g.append("g").attr("class", "answer");
    answer.append("line").attr("x1", x(triple.answer)).attr("x2", x(triple.answer)).attr("y1", LINE_Y - 20).attr("y2", LINE_Y - 5).attr("stroke", "#93c5fd").attr("stroke-opacity", 0.6);
    answer.append("circle").attr("cx", x(triple.answer)).attr("cy", LINE_Y).attr("r", 3.5).attr("fill", "#93c5fd");
    answer.append("text").attr("class", "numeral").attr("x", x(triple.answer)).attr("y", LINE_Y - 28).attr("text-anchor", "middle").text(triple.answer);

    const correct = triple.answer === triple.a + triple.b;
    g.append("g")
      .attr("class", "score")
      .attr("transform", `translate(${CENTER} ${SCORE_Y})`)
      .append("path")
      .attr("d", correct ? checkPath : crossPath)
      .attr("pathLength", 1)
      .attr("stroke-dasharray", 1)
      .attr("fill", "none")
      .attr("stroke", correct ? GREEN : RED)
      .attr("stroke-width", 5.5)
      .attr("stroke-linecap", "round")
      .attr("stroke-linejoin", "round");
  };

  const update = function (this: SVGGElement, triple: Triple) {
    const g = d3.select(this);
    const progress = clamp01((state.t - triple.start) / Math.min(triple.slot, 1.2));
    const out = clamp01((state.t - triple.start - triple.slot) / FADE);
    const answer = d3.easeCubicOut(clamp01((progress - 0.25) / 0.3));
    const score = clamp01((progress - 0.6) / 0.3);
    g.attr("opacity", 1 - out * out).style("filter", out > 0 ? `blur(${(2.5 * out).toFixed(2)}px)` : "");
    g.select(".question")
      .attr("opacity", d3.easeCubicOut(clamp01(progress / 0.3)))
      .style("filter", out > 0 ? `blur(${(5 * out).toFixed(2)}px)` : "");
    g.select(".answer").attr("opacity", answer).attr("transform", `translate(0 ${-14 * (1 - answer)})`);
    g.select(".score").attr("opacity", clamp01(score * 3));
    g.select(".score path").attr("stroke-dashoffset", 1 - d3.easeCubicOut(score));
  };

  const render = () => {
    root.attr("opacity", state.fade);
    const visible = triples.filter(
      (triple) => state.t >= triple.start && state.t < triple.start + triple.slot + FADE,
    );
    layer
      .selectAll<SVGGElement, Triple>("g.triple")
      .data(visible, (triple) => triple.id)
      .join((enter) => enter.append("g").attr("class", "triple").each(build))
      .each(update);
    band
      .attr("x", x(state.lo - 0.5))
      .attr("width", x(state.hi + 0.5) - x(state.lo - 0.5))
      .attr("opacity", state.range);
    marker.attr("cx", x(state.sum)).attr("opacity", state.range);
  };

  const timeline = gsap.timeline({ repeat: -1, paused: true, onUpdate: render });
  timeline.to(state, { t: END, duration: END, ease: "none" }, 0);
  timeline.to(state, { range: 1, duration: 0.5 }, CYCLE_START - 0.3);

  let lo = 7;
  let hi = 8;
  for (const triple of triples.filter((tr) => tr.start >= CYCLE_START && tr.start < steps[1].start)) {
    if (triple.answer < lo || triple.answer > hi) {
      lo = Math.min(lo, triple.answer);
      hi = Math.max(hi, triple.answer);
      timeline.to(state, { lo, hi, duration: Math.min(0.35, triple.slot * 0.9), ease: "power2.out" }, triple.start);
    }
  }
  for (const step of steps.slice(1)) {
    timeline.to(
      state,
      { lo: step.lo, hi: step.hi, sum: step.a + step.b, duration: 0.6, ease: "power2.inOut" },
      step.start,
    );
  }
  timeline.to(state, { fade: 0, duration: 0.5, ease: "power1.in" }, END + HOLD);
  timeline.to(state, { duration: 0.4 }, END + HOLD + 0.5);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timeline.time(END);
    render();
  } else {
    timeline.play();
  }
  return timeline;
};
