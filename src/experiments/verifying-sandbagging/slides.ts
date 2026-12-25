import type { SlideContext } from "../../slides.js";

export function* exampleSlides(ctx: SlideContext) {
  const box = ctx.append("rect")
    .attr("x", 80)
    .attr("y", 120)
    .attr("width", 40)
    .attr("height", 40);
  const box2 = ctx.append("rect")
    .attr("x", 80)
    .attr("y", 150)
    .attr("width", 40)
    .attr("height", 40);


  ctx.tl.to(box2.node(), { x: 50, duration: 1 });

  yield;

  const box3 = ctx.append("rect")
    .attr("x", 80)
    .attr("y", 180)
    .attr("width", 40)
    .attr("height", 40);
  ctx.tl.to(box3.node(), { opacity: 1, x: 100, duration: 1 });
}
