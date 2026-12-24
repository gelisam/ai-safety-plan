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
  icon: string,
): SlideController => {
  const tl = gsap.timeline({ paused: true });
  const root = d3.select(target);

  const iconGroup = root
    .append("g")
    .attr("class", "large-icon")
    .attr("fill", "none")
    .attr("stroke-width", 1.5)
    .attr("stroke-linecap", "round")
    .attr("stroke-linejoin", "round")
    .attr("transform", "translate(200 150) scale(2.5)");
  iconGroup
    .append("rect")
    .attr("class", "icon-badge")
    .attr("x", -26)
    .attr("y", -26)
    .attr("width", 52)
    .attr("height", 52)
    .attr("rx", 12);
  iconGroup
    .append("g")
    .attr("class", "icon-art")
    .attr("transform", "scale(1.4)")
    .html(icon);

  let index = 0;
  const labels: string[] = [];
  const addLabel = (t: number) => {
    const label = `slide-${index}`;
    index += 1;
    tl.addLabel(label, t);
    labels.push(label);
  };

  let makeInvisible = true;
  const append = <K extends keyof SVGElementTagNameMap>(type: K) => {
    const element = root.append<SVGElementTagNameMap[K]>(type as string);
    gsap.set(element.node(), { opacity: 0, x: 400 });
    if (!makeInvisible) {
      tl.to(element.node(), {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power2.inOut",
      }, 0);
    }
    return element;
  };
  const ctx: SlideContext = {append, tl};

  tl.to(iconGroup.node(), {
    opacity: 0,
    x: -400,
    duration: 0.8,
    ease: "power2.inOut",
  }, 0);

  // Frame 0 is the experiment's large icon.
  makeInvisible = false;
  const iterator = slides(ctx);
  let result = iterator.next();
  addLabel(0);

  // Frame 1 is the first slide from the generator.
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
