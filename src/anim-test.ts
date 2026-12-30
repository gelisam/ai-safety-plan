import * as d3 from "d3";
import { gsap } from "gsap";
import {
  empty,
  fitDuration,
  parEnd,
  parLongest,
  parShortest,
  parStart,
  seq,
  tween,
  wait,
  type Anim,
} from "./anim.js";

interface Demo {
  name: string;
  description: string;
  build: (box: SVGRectElement, dot: SVGCircleElement) => Anim;
}

const MOVE = 200;

const demos: Demo[] = [
  {
    name: "empty",
    description: "Does nothing: the timeline has a duration of 0s.",
    build: () => empty,
  },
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

const createDemo = (container: HTMLElement, demo: Demo) => {
  const section = d3.select(container).append("section").attr("class", "demo");
  section.append("h2").text(demo.name);
  section.append("p").text(demo.description);

  const svg = section
    .append("svg")
    .attr("class", "stage")
    .attr("viewBox", "0 0 400 120")
    .attr("role", "img")
    .attr("aria-label", `${demo.name} animation`);
  const box = svg
    .append("rect")
    .attr("x", 20)
    .attr("y", 10)
    .attr("width", 40)
    .attr("height", 40)
    .attr("rx", 6)
    .attr("fill", "#3b82f6")
    .node()!;
  const dot = svg
    .append("circle")
    .attr("cx", 40)
    .attr("cy", 90)
    .attr("r", 10)
    .attr("fill", "#10b981")
    .node()!;

  const controls = section.append("div").attr("class", "controls");
  const duration = section.append("span").attr("class", "duration").text("duration: not played");
  let current: gsap.core.Timeline | undefined;
  const reset = () => {
    current?.kill();
    current = undefined;
    gsap.set([box, dot], { x: 0 });
  };

  controls
    .append("button")
    .attr("type", "button")
    .text("Play")
    .on("click", () => {
      reset();
      current = demo.build(box, dot)();
      duration.text(`duration: ${current.totalDuration()}s`);
    });
  controls
    .append("button")
    .attr("type", "button")
    .text("Reset")
    .on("click", () => {
      reset();
      duration.text("duration: not played");
    });
};

const container = document.querySelector<HTMLElement>("#demos")!;
demos.forEach((demo) => createDemo(container, demo));
