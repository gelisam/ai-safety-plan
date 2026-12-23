import type { SlideContext } from "../../slides.js";

export function* exampleSlides(ctx: SlideContext) {
  const title = ctx.append("text")
    .attr("class", "demo-title")
    .attr("x", 100)
    .attr("y", 95)
    .attr("text-anchor", "middle")
    .text("Hello");

  ctx.tl.to(title.node(), { x: 50, opacity: 1, duration: 1 });

  yield;

  const box = ctx.append("rect")
    .attr("x", 80)
    .attr("y", 120)
    .attr("width", 40)
    .attr("height", 40);

  ctx.tl.to(title.node(), { x: 100, opacity: 1, duration: 1 });
  ctx.tl.to(box.node(), { opacity: 1, duration: 0}, "<");

  yield;

  const dot = ctx.append("circle")
    .attr("cx", 100)
    .attr("cy", 210)
    .attr("r", 8);
  ctx.tl.to(title.node(), { x: 150, opacity: 1, duration: 1 });
  ctx.tl.to(dot.node(), { opacity: 1, duration: 0}, "<");
}
