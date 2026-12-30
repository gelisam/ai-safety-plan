import * as d3 from "d3";
import { gsap } from "gsap";
import type { Anim } from "./anim.js";

export interface SlideContext {
  root: d3.Selection<SVGGElement, unknown, null, undefined>;
  append<K extends keyof SVGElementTagNameMap>(
    type: K,
    visible?: boolean
  ): d3.Selection<SVGElementTagNameMap[K], unknown, null, undefined>;
  tl: gsap.core.Timeline;
  // Adds the animation to the current segment, where it runs in parallel with
  // the other calls in that segment.
  play: (anim: Anim) => void;
  // Applies the props immediately, at build time, e.g. to hide an element until
  // a later slide.
  set: (targets: gsap.TweenTarget, props: gsap.TweenVars) => void;
}

export type SlideGenerator = (ctx: SlideContext) => Generator<void, void, unknown>;

export interface SlideController {
  timeline: gsap.core.Timeline;
  prev: () => void;
  next: () => void;
  canPrev: () => boolean;
  canNext: () => boolean;
}

export const createSlides = (
  target: SVGGElement,
  slides: SlideGenerator,
): SlideController => {
  const tl = gsap.timeline({ paused: true });
  const root = d3.select(target);

  let index = 0;
  const labels: string[] = [];
  const addLabel = (t: number) => {
    const label = `slide-${index}`;
    index += 1;
    tl.addLabel(label, t);
    labels.push(label);
    tl.to({}, {duration: 0.01});
  };

  const append = <K extends keyof SVGElementTagNameMap>(type: K, visible: boolean | undefined) => {
    const element = root.append<SVGElementTagNameMap[K]>(type as string);
    if (visible === false) {
      gsap.set(element.node(), { opacity: 0 });
    } else if (visible === undefined) {
      if (index === 0) {
        // Don't hide the elements from the first slide, they should be visible
        // unless the user sets their opacity.
      } else {
        // Do hide the elements from later slides, otherwise they will be
        // visible too early.
        gsap.set(element.node(), { opacity: 0 });
      }
    }
    return element;
  };
  // The start of the segment currently being built, which is where `play`
  // adds its animations.
  let segmentStart = 0;
  const play = (anim: Anim) => {
    tl.add(anim(), segmentStart);
  };
  const set = (targets: gsap.TweenTarget, props: gsap.TweenVars) => {
    gsap.set(targets, props);
  };
  const ctx: SlideContext = {root, append, tl, play, set};
  const nextSegment = () => {
    segmentStart = tl.duration();
    return iterator.next();
  };

  // Slide 0 is the elements which are created before the first yield, at the
  // beginnning of the animations added before the first yield.
  const iterator = slides(ctx);
  let result = nextSegment();
  addLabel(0);

  // Slide 1 is the elements which are created before the first yield, at the
  // end of the animations added before the first yield.
  addLabel(tl.duration());

  // Slide 2 is the elements which are created between the first yield and the
  // second yield, at the end of the animations added between those two yields,
  // etc.
  while (!result.done) {
    result = nextSegment();
    addLabel(tl.duration());
  }

  tl.pause(0);

  let current = 0;
  const seek = (targetIndex: number, reverse: boolean) => {
    targetIndex = Math.max(0, Math.min(labels.length - 1, targetIndex));
    if (targetIndex === current) return;
    current = targetIndex;
    tl.tweenTo(labels[targetIndex], {
      duration: 0.3,
      ease: "none",
      immediateRender: reverse,
    });
  };

  return {
    timeline: tl,
    prev: () => seek(current - 1, true),
    next: () => seek(current + 1, false),
    canPrev: () => current > 0,
    canNext: () => current < labels.length - 1,
  };
};
