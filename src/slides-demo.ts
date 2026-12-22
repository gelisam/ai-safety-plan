import * as d3 from "d3";
import { createSlides, type SlideContext } from "./slides.js";

export function* example(ctx: SlideContext) {
  const title = ctx.root.append("text")
    .attr("class", "demo-title")
    .attr("x", 200)
    .attr("y", 95)
    .attr("text-anchor", "middle")
    .text("Hello");
  const box = ctx.root.append("rect")
    .attr("x", 180)
    .attr("y", 120)
    .attr("width", 40)
    .attr("height", 40);
  const dot = ctx.root.append("circle")
    .attr("cx", 200)
    .attr("cy", 210)
    .attr("r", 6);

  yield;

  ctx.tl.to(title.node(), { x: 0, opacity: 1, duration: 0.6 });
  ctx.tl.to(box.node(), { x: 0, opacity: 1, duration: 0.8 });
  ctx.tl.to(dot.node(), { x: 120, y: 210, opacity: 1, duration: 0.8 }, "<");

  yield;
}

const target = document.querySelector<SVGGElement>("[data-slide-root]");
if (target) {
  const controller = createSlides(target, example);
  const prev = document.querySelector<HTMLButtonElement>("[data-slide-prev]");
  const next = document.querySelector<HTMLButtonElement>("[data-slide-next]");

  prev?.addEventListener("click", controller.prev);
  next?.addEventListener("click", controller.next);
  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") controller.prev();
    if (event.key === "ArrowRight" || event.key === " ") {
      event.preventDefault();
      controller.next();
    }
  });
  d3.select(target.ownerSVGElement).on("click", (_event) => controller.next());
}
