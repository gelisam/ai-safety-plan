import * as d3 from "d3";
import { gsap } from "gsap";

export interface SlideContext {
  append<K extends keyof SVGElementTagNameMap>(
    type: K
  ): d3.Selection<SVGElementTagNameMap[K], unknown, null, undefined>;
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

  let makeInvisible = false;
  const append = <K extends keyof SVGElementTagNameMap>(type: K) => {
    const element = root.append<SVGElementTagNameMap[K]>(type as string);
    if (makeInvisible) {
      gsap.set(element.node(), { opacity: 0 });
    }
    return element;
  };
  const ctx: SlideContext = {append, tl};

  // Frame 0 is the elements which are created before the first yield, at the
  // beginnning of the animations added before the first yield. Don't hide
  // those elements, they should be visible unless the user sets their opacity.
  makeInvisible = false;
  const iterator = slides(ctx);
  let result = iterator.next();
  addLabel(0);

  // Frame 1 is the elements which are created before the first yield, at the
  // end of the animations added before the first yield.
  addLabel(tl.duration());

  // Frame 2 is the elements which are created between the first yield and the
  // second yield, at the end of the animations added between those two yields,
  // etc. Do hide those elements, otherwise they will be visible during earlier
  // slides.
  makeInvisible = true;
  while (!result.done) {
    result = iterator.next();
    addLabel(tl.duration());
  }

  tl.pause(0);

  let current = 0;
  const seek = (targetIndex: number, reverse: boolean) => {
    targetIndex = Math.max(0, Math.min(labels.length - 1, targetIndex));
    if (targetIndex === current) return;
    current = targetIndex;
    // No duration or ease: play at the speed the author gave each tween.
    tl.tweenTo(labels[targetIndex], {
      immediateRender: reverse,
    });
  };

  return {
    timeline: tl,
    prev: () => seek(current - 1, true),
    next: () => seek(current + 1, false),
  };
};
