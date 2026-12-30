import * as d3 from "d3";
import {
  empty,
  fitDuration,
  parEnd,
  parLongest,
  parShortest,
  parStart,
  seq,
  stagger,
  tween,
  wait,
  type Anim,
} from "./anim.js";
import { createSlides, type SlideContext } from "./slides.js";

interface Demo {
  name: string;
  description: string;
  build: (box: SVGRectElement, dot: SVGCircleElement) => Anim;
}

const MOVE = 200;

const demos: Demo[] = [
  {
    name: "tween",
    description: "The box moves right over 1s.",
    build: (box) => tween(box, { x: MOVE, duration: 1 }),
  },
  {
    name: "seq",
    description: "The box moves right over 0.5s, then the dot moves right over 0.5s.",
    build: (box, dot) =>
      seq(
        tween(box, { x: MOVE, duration: 0.5 }),
        tween(dot, { x: MOVE, duration: 0.5 }),
      ),
  },
  {
    name: "wait",
    description: "The box moves right over 0.5s, waits 1s, then the dot moves right over 0.5s.",
    build: (box, dot) =>
      seq(
        tween(box, { x: MOVE, duration: 0.5 }),
        wait(1),
        tween(dot, { x: MOVE, duration: 0.5 }),
      ),
  },
  {
    name: "stagger",
    description: "The dot starts 0.5s after the box; both moves last 1s.",
    build: (box, dot) =>
      stagger(
        0.5,
        tween(box, { x: MOVE, duration: 1 }),
        tween(dot, { x: MOVE, duration: 1 }),
      ),
  },
  {
    name: "parStart",
    description: "The box (1s) and the dot (0.5s) both start at 0s, so the dot finishes first.",
    build: (box, dot) =>
      parStart(
        tween(box, { x: MOVE, duration: 1 }),
        tween(dot, { x: MOVE, duration: 0.5 }),
      ),
  },
  {
    name: "parEnd",
    description: "The box (1s) and the dot (0.5s) both end at 1s, so the dot starts late.",
    build: (box, dot) =>
      parEnd(
        tween(box, { x: MOVE, duration: 1 }),
        tween(dot, { x: MOVE, duration: 0.5 }),
      ),
  },
  {
    name: "parLongest",
    description: "The box (0.5s) is stretched to match the dot (1.5s), so both take 1.5s.",
    build: (box, dot) =>
      parLongest(
        tween(box, { x: MOVE, duration: 0.5 }),
        tween(dot, { x: MOVE, duration: 1.5 }),
      ),
  },
  {
    name: "parShortest",
    description: "The dot (1.5s) is compressed to match the box (0.5s), so both take 0.5s.",
    build: (box, dot) =>
      parShortest(
        tween(box, { x: MOVE, duration: 0.5 }),
        tween(dot, { x: MOVE, duration: 1.5 }),
      ),
  },
  {
    name: "fitDuration",
    description: "Two 0.5s moves in sequence, fitted to a total of 3s.",
    build: (box, dot) =>
      fitDuration(
        3,
        seq(
          tween(box, { x: MOVE, duration: 0.5 }),
          tween(dot, { x: MOVE, duration: 0.5 }),
        ),
      ),
  },
];

const WRAP_CHARS = 52;

const wrapLines = (text: string): string[] => {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const candidate = line === "" ? word : `${line} ${word}`;
    if (candidate.length > WRAP_CHARS && line !== "") {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line !== "") lines.push(line);
  return lines;
};

// Each demo gets its own stage, so every animation starts from the same state.
export function* animDemos(ctx: SlideContext) {
  let previous: d3.Selection<SVGGElement, unknown, null, undefined> | undefined;
  let first = true;
  for (const demo of demos) {
    const stage = ctx.root.append("g");
    ctx.set(stage.node(), { opacity: 0 });
    stage
      .append("text")
      .attr("x", 20)
      .attr("y", 30)
      .attr("font-family", "ui-monospace, monospace")
      .attr("font-size", 16)
      .attr("font-weight", 700)
      .attr("fill", "#f1f5f9")
      .text(demo.name);
    wrapLines(demo.description).forEach((line, i) =>
      stage
        .append("text")
        .attr("x", 20)
        .attr("y", 52 + i * 16)
        .attr("font-size", 12)
        .attr("fill", "#94a3b8")
        .text(line),
    );
    const box = stage
      .append("rect")
      .attr("x", 20)
      .attr("y", 130)
      .attr("width", 40)
      .attr("height", 40)
      .attr("rx", 6)
      .attr("fill", "#3b82f6")
      .node()!;
    const dot = stage
      .append("circle")
      .attr("cx", 40)
      .attr("cy", 220)
      .attr("r", 10)
      .attr("fill", "#10b981")
      .node()!;

    // Not zero-duration: GSAP applies zero-duration tweens at build time, which
    // would leave the last stage visible from the start.
    if (previous) {
      ctx.play(tween(previous.node()!, { opacity: 0, duration: 0.01 }));
      ctx.play(tween(stage.node()!, { opacity: 1, duration: 0.01 }));
    } else {
      ctx.set(stage.node(), { opacity: 1 });
    }
    previous = stage;

    if (!first) {
      yield; // pause before the demo runs
    }
    ctx.play(demo.build(box, dot));
    yield; // pause after the demo
 
    first = false;
  }
}

const controller = createSlides(
  document.querySelector<SVGGElement>("[data-slide-root] g")!,
  animDemos,
);
const prevButton = document.querySelector("[data-slide-prev]");
const nextButton = document.querySelector("[data-slide-next]");
prevButton?.addEventListener("click", () => controller.prev());
nextButton?.addEventListener("click", () => controller.next());
document
  .querySelector("[data-slide-root]")
  ?.addEventListener("click", () => controller.next());
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") controller.prev();
  if (event.key === "ArrowRight" || event.key === " ") {
    event.preventDefault();
    controller.next();
  }
});
