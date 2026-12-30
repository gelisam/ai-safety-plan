import assert from "node:assert/strict";
import test from "node:test";
import { stagger, tween } from "../src/anim.js";
import { sandbaggingSlides } from "../src/experiments/verifying-sandbagging/slides.js";

test("stagger offsets overlapping animations without adding a trailing delay", () => {
  const targets = [{ x: 0 }, { x: 0 }, { x: 0 }];
  const animation = stagger(
    0.3,
    tween(targets[0], { x: 10, duration: 1, ease: "none" }),
    tween(targets[1], { x: 10, duration: 0.2, ease: "none" }),
    tween(targets[2], { x: 10, duration: 0.2, ease: "none" }),
  );
  const timeline = animation().pause();
  assert.equal(timeline.duration(), 1);
  timeline.time(0.1);
  assert.deepEqual(targets.map(({ x }) => x), [1, 0, 0]);
  timeline.time(0.4);
  assert.deepEqual(targets.map(({ x }) => x), [4, 5, 0]);
  timeline.time(0.7);
  assert.deepEqual(targets.map(({ x }) => x), [7, 10, 5]);
  timeline.time(0.1);
  assert.deepEqual(targets.map(({ x }) => x), [1, 0, 0]);
  const second = animation().pause();
  assert.notEqual(timeline, second);
  assert.equal(second.duration(), 1);
  timeline.kill();
  second.kill();
});

test("stagger handles empty, single, and simultaneous animations", () => {
  assert.equal(stagger(0.3)().duration(), 0);
  assert.equal(stagger(0.3, tween({}, { duration: 0.2 }))().duration(), 0.2);
  assert.equal(stagger(0, tween({}, { duration: 1 }), tween({}, { duration: 0.2 }))().duration(), 1);
  for (const interval of [-1, NaN, Infinity]) {
    assert.throws(() => stagger(interval), RangeError);
  }
});

test("sandbagging transitions keep the example and descent timings", () => {
  const nodes = [];
  class Selection {
    constructor(tag, parent = null) {
      this.value = { tag, parent, attrs: {}, text: "" };
      nodes.push(this.value);
    }
    append(tag) { return new Selection(tag, this.value); }
    attr(name, value) { this.value.attrs[name] = value; return this; }
    style() { return this; }
    text(value) { this.value.text = value; return this; }
    node() { return this.value; }
    selectAll() {
      return {
        nodes: () => nodes.filter((node) => node.parent === this.value && node.attrs.class === "side"),
        style() { return this; },
      };
    }
  }
  const segments = [];
  const ctx = {
    root: new Selection("g"),
    set() {},
    play(anim) { segments.push(anim().pause()); },
  };
  for (const _ of sandbaggingSlides(ctx)) { /* build each segment */ }

  const startIn = (animation, root) => {
    let start = 0;
    for (let child = animation; child !== root; child = child.parent) {
      assert.ok(child, "animation must be in the segment");
      start += child.startTime();
    }
    return Math.round(start * 1000) / 1000;
  };
  const dot = nodes.find(({ tag, attrs }) => tag === "circle" && attrs.r === 3.5);
  const dotMoves = segments[2].getChildren(true, true, false)
    .filter((child) => child.targets().includes(dot) && child.vars.attr?.cx !== undefined);
  assert.deepEqual(dotMoves.map((child) => startIn(child, segments[2])), [0, 0.3, 0.6, 0.9, 1.2]);
  assert.equal(segments[2].duration(), 1.6);

  const prompt = nodes.find(({ text }) => text === "12+5").parent;
  const fadeIn = segments[6].getChildren(true, true, false)
    .find((child) => child.targets().includes(prompt) && child.vars.opacity === 1);
  assert.ok(fadeIn);
  assert.equal(startIn(fadeIn, segments[6]), 1);
  segments.forEach((segment) => segment.kill());
});
