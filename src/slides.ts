import * as d3 from "d3";
import { gsap } from "gsap";

export interface SlideContext {
  root: d3.Selection<SVGGElement, unknown, null, undefined>;
  tl: gsap.core.Timeline;
}

export type SlideGenerator = (ctx: SlideContext) => Generator<void, void, unknown>;

export interface SlideController {
  timeline: gsap.core.Timeline;
  prev: () => void;
  next: () => void;
}

export const createSlides = (
  target: SVGGElement,
  slide: SlideGenerator,
): SlideController => {
  const tl = gsap.timeline({ paused: true });
  const root = d3.select(target);
  const ctx: SlideContext = { root, tl };
  const iterator = slide(ctx);
  const labels = ["slide-0"];
  tl.addLabel(labels[0], 0);

  let index = 0;
  let result = iterator.next();
  const created = new Set<Element>();
  const hideNewElements = () => {
    for (const element of root.selectAll<SVGElement, unknown>("*").nodes()) {
      if (!created.has(element)) {
        created.add(element);
        gsap.set(element, { opacity: 0, x: 400 });
      }
    }
  };
  hideNewElements();

  while (!result.done) {
    result = iterator.next();
    hideNewElements();
    if (!result.done) {
      index += 1;
      const label = `slide-${index}`;
      tl.addLabel(label, tl.duration());
      labels.push(label);
    }
  }

  tl.pause(0);

  let current = 0;
  const seek = (targetIndex: number, reverse: boolean) => {
    targetIndex = Math.max(0, Math.min(labels.length - 1, targetIndex));
    if (targetIndex === current) return;
    current = targetIndex;
    tl.tweenTo(labels[targetIndex], {
      duration: 0.8,
      ease: "power2.inOut",
      immediateRender: reverse,
    });
  };

  return {
    timeline: tl,
    prev: () => seek(current - 1, true),
    next: () => seek(current + 1, false),
  };
};
