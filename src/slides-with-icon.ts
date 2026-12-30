import { tween } from "./anim.js";
import {
  createSlides,
  type SlideContext,
  type SlideController,
  type SlideGenerator,
} from "./slides.js";

// Mirrors the dark `.detail-figure` background, the `.visual-grid` and the
// `.orbit-two`/`.orbit-three` styles from styles.css, in the slide SVG's
// 400x300 coordinate system. The base color is `rgba(21, 28, 44, .45)` over the
// page background `#0b0f17`.
const backgroundArt = `
<defs>
  <radialGradient id="icon-slide-glow" cx="200" cy="150" r="155" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#1d4ed8" stop-opacity=".16"/>
    <stop offset="1" stop-color="#1d4ed8" stop-opacity="0"/>
  </radialGradient>
  <pattern id="icon-slide-grid" width="25" height="25" patternUnits="userSpaceOnUse">
    <path d="M 25 0 H 0 V 25" fill="none" stroke="rgba(59, 80, 120, .55)" stroke-width="1"/>
  </pattern>
  <radialGradient id="icon-slide-grid-fade" gradientUnits="userSpaceOnUse" cx="200" cy="150" r="176">
    <stop offset="0" stop-color="#525252"/>
    <stop offset=".34" stop-color="#525252"/>
    <stop offset=".57" stop-color="#616161"/>
    <stop offset=".7" stop-color="#404040"/>
    <stop offset=".85" stop-color="#1a1a1a"/>
    <stop offset="1" stop-color="#000"/>
  </radialGradient>
  <mask id="icon-slide-grid-mask">
    <rect x="13" y="13" width="374" height="274" fill="url(#icon-slide-grid-fade)"/>
  </mask>
</defs>
<rect width="400" height="300" fill="#101520"/>
<rect width="400" height="300" fill="url(#icon-slide-glow)"/>
<rect x="13" y="13" width="374" height="274" fill="url(#icon-slide-grid)" mask="url(#icon-slide-grid-mask)"/>
<circle cx="200" cy="150" r="124" fill="none" stroke="rgba(59, 130, 246, .25)" stroke-dasharray="3 2"/>
<circle cx="200" cy="150" r="176" fill="none" stroke="rgba(59, 130, 246, .13)"/>
`;

const withIcon = (icon: string, slides: SlideGenerator): SlideGenerator =>
  function* (ctx) {
    const backgroundGroup = ctx.root
      .append("g")
      .attr("class", "icon-slide-background")
      .html(backgroundArt);
    const iconGroup = ctx.root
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
    const slideW = 401;
    const slideH = 300;
    const iconX = slideW / 2;
    const iconY = slideH / 2;
    const slideDuration = 0.8;
    const slideEase = "power1.inOut";
    ctx.set(iconGroup.node()!, {
      svgOrigin: "0 0",
      scale: 2.5,
      x: iconX,
      y: iconY,
    });
    ctx.play(tween(iconGroup.node(), {
      x: iconX - slideW,
      duration: slideDuration,
      ease: slideEase,
    }));
    ctx.play(tween(backgroundGroup.node(), {
      x: -slideW,
      duration: slideDuration,
      ease: slideEase,
    }));

    // The wrapped generator's elements live in this group, on top of a white
    // background, which slides in from the right during the transition from the
    // icon to slide 1.
    const slidesRoot = ctx.root.append("g").attr("class", "slides-root");
    slidesRoot
      .append("rect")
      .attr("class", "slide-light-background")
      .attr("width", slideW)
      .attr("height", slideH)
      .attr("fill", "#fff");
    ctx.set(slidesRoot.node()!, { x: slideW });
    ctx.play(tween(slidesRoot.node(), {
      x: 0,
      duration: slideDuration,
      ease: slideEase,
    }));

    yield;

    let inFirstSegment = true;
    const slideCtx: SlideContext = {
      root: slidesRoot,
      tl: ctx.tl,
      play: ctx.play,
      set: ctx.set,
      append: (type, visible) => {
        const element =
          (visible === undefined) ?
          ctx.append(type, inFirstSegment) :
          ctx.append(type, visible);
        slidesRoot.node()!.appendChild(element.node()!);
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
