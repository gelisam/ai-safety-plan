import { gsap } from "gsap";
import {
  createSlides,
  type SlideContext,
  type SlideController,
  type SlideGenerator,
} from "./slides.js";

const withIcon = (icon: string, slides: SlideGenerator): SlideGenerator =>
  function* (ctx) {
    const iconGroup = ctx
      .append("g")
      .attr("class", "large-icon")
      .attr("fill", "none")
      .attr("stroke-width", 1.5)
      .attr("stroke-linecap", "round")
      .attr("stroke-linejoin", "round");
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
    const slideW = 400;
    const slideH = 300;
    const iconX = slideW / 2;
    const iconY = slideH / 2;
    const slideDuration = 0.8;
    const slideEase = "none";
    gsap.set(iconGroup.node(), { svgOrigin: "0 0", scale: 2.5, x: iconX, y: iconY });
    ctx.tl.to(
      iconGroup.node(),
      { x: iconX - slideW, duration: slideDuration, ease: slideEase },
      0,
    );

    yield;

    // Elements created before the first yield of the wrapped generator slide
    // in from the right during the transition from the icon to slide 1.
    let inFirstSegment = true;
    const slideCtx: SlideContext = {
      tl: ctx.tl,
      append: (type, visible) => {
        const element =
          (visible === undefined) ?
          ctx.append(type, inFirstSegment) :
          ctx.append(type, visible);
        if (inFirstSegment) {
          gsap.set(element.node(), { x: slideW });
          ctx.tl.to(
            element.node(),
            { x: 0, duration: slideDuration, ease: slideEase },
            0,
          );
        }
        return element;
      },
    };

    const iterator = slides(slideCtx);
    let result = iterator.next();
    inFirstSegment = false;
    while (!result.done) {
      yield;
      result = iterator.next();
    }
  };

export const createSlidesWithIcon = (
  target: SVGGElement,
  slides: SlideGenerator,
  icon: string,
): SlideController => createSlides(target, withIcon(icon, slides));
