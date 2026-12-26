import { Eta } from "eta";
import { build } from "esbuild";
import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { metadata as verifyingMlp } from "./experiments/verifying-mlp.js";
import { metadata as verifyingSandbagging } from "./experiments/verifying-sandbagging.js";
import { metadata as verifyingAnAgent } from "./experiments/verifying-an-agent.js";
import { metadata as verifyingRl } from "./experiments/verifying-rl.js";
import { metadata as decompilingMlp } from "./experiments/decompiling-mlp.js";
import { metadata as decompilingAttention } from "./experiments/decompiling-attention.js";
import { metadata as verifyingALanguageModel } from "./experiments/verifying-a-language-model.js";
import { metadata as trustedModelPredicate } from "./experiments/trusted-model-predicate.js";
import { metadata as llmSuccessors } from "./experiments/llm-successors.js";
import { metadata as trustedModelSuccessors } from "./experiments/trusted-model-successors.js";
import { metadata as successorsTypeSystem } from "./experiments/successors-type-system.js";
import type { ExperimentMetadata } from "./data-model.js";
import {
  experimentPosition,
  modelComplexityX,
  safetyPropertyComplexityY,
} from "./plan-map.js";
import { siteConfig } from "./site-config.js";

const experiments: readonly ExperimentMetadata[] = [
  verifyingSandbagging,
  verifyingMlp,
  verifyingAnAgent,
  verifyingRl,
  decompilingMlp,
  decompilingAttention,
  verifyingALanguageModel,
  successorsTypeSystem,
  llmSuccessors,
  trustedModelPredicate,
  trustedModelSuccessors,
];
const experimentsById = new Map(experiments.map((experiment) => [experiment.id, experiment]));
const prerequisiteArrows = experiments.flatMap((experiment) =>
  (experiment.prerequisites ?? []).map((prerequisiteId) => {
    const prerequisite = experimentsById.get(prerequisiteId);
    if (!prerequisite) {
      throw new Error(
        `Experiment "${experiment.id}" references unknown prerequisite "${prerequisiteId}".`,
      );
    }

    const start = experimentPosition(prerequisite);
    const end = experimentPosition(experiment);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    const ux = (end.x - start.x) / distance;
    const uy = (end.y - start.y) / distance;
    // Distance from an icon's centre to its square badge edge along the arrow direction, plus a small gap.
    const inset = 28 / Math.max(Math.abs(ux), Math.abs(uy));
    const dx = ux * inset;
    const dy = uy * inset;
    return {
      x1: start.x + dx,
      y1: start.y + dy,
      x2: end.x - dx,
      y2: end.y - dy,
      sourceStatus: prerequisite.status,
    };
  }),
);
const modelComplexityAxis = [
  { x: modelComplexityX(2), lines: ["MLP"] },
  { x: modelComplexityX(7), lines: ["LLM"] },
];
const safetyPropertyComplexityAxis = [
  { y: safetyPropertyComplexityY(1), lines: ["output is always", "within safe range"] },
  { y: safetyPropertyComplexityY(4), lines: ["successor models", "remain aligned"] },
];
const experimentIcons = experiments.map((experiment) => ({
  id: experiment.id,
  title: experiment.title,
  status: experiment.status,
  icon: experiment.icon,
  explanation: experiment.popup.explanation,
  page: experiment.page,
  ...experimentPosition(experiment),
}));
const eta = new Eta({ views: "src/templates" });
const html = eta.render("index", {
  experimentIcons,
  prerequisiteArrows,
  experiments,
  siteName: siteConfig.name,
  modelComplexityAxis,
  safetyPropertyComplexityAxis,
});
const escapeHtml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const formatParagraph = (text: string) =>
  escapeHtml(text).replace(/_([^_]+)_/g, "<em>$1</em>");
const experimentPages = experiments.flatMap((experiment) =>
  experiment.page
    ? [
        {
          id: experiment.id,
          animated: "animation" in experiment.page,
          hasSlides: "slides" in experiment.page,
          html: eta.render("experiment", {
            siteName: siteConfig.name,
            title: experiment.title,
            status: experiment.status,
            icon: experiment.icon,
            animated: "animation" in experiment.page,
            hasSlides: "slides" in experiment.page,
            objective: experiment.page.objective.map(formatParagraph),
            simplifications: experiment.page.simplifications.map(formatParagraph),
            approach: experiment.page.approach.map(formatParagraph),
            guarantees: experiment.page.guarantees.map(formatParagraph),
            limitations: experiment.page.limitations.map(formatParagraph),
            links: experiment.page.links ?? [],
          }),
        },
      ]
    : [],
);
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html);
await Promise.all([
  copyFile("src/styles.css", "dist/styles.css"),
]);
await Promise.all(
  experimentPages.map(async ({ id, animated, hasSlides, html: page }) => {
    const directory = `dist/${id}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, page);
    if (hasSlides) {
      await build({
        stdin: {
          contents: `
            import { metadata } from "./experiments/${id}.ts";
            import { createSlidesWithIcon } from "./slides-with-icon.js";
            const target = document.querySelector("[data-slide-root] g");
            if (target instanceof SVGGElement && metadata.page?.slides) {
              const controller = createSlidesWithIcon(target, metadata.page.slides, metadata.icon);
              const prevButton = document.querySelector("[data-slide-prev]");
              const nextButton = document.querySelector("[data-slide-next]");
              const updateButtons = () => {
                if (prevButton) prevButton.classList.toggle("is-hidden", !controller.canPrev());
                if (nextButton) nextButton.classList.toggle("is-hidden", !controller.canNext());
              };
              const prev = () => { controller.prev(); updateButtons(); };
              const next = () => { controller.next(); updateButtons(); };
              prevButton?.addEventListener("click", prev);
              nextButton?.addEventListener("click", next);
              window.addEventListener("keydown", (event) => {
                if (event.key === "ArrowLeft") prev();
                if (event.key === "ArrowRight" || event.key === " ") {
                  event.preventDefault();
                  next();
                }
              });
              document.querySelector("[data-slide-root]")
                ?.addEventListener("click", next);
              updateButtons();
            }`,
          resolveDir: "src",
          loader: "ts",
        },
        bundle: true,
        minify: true,
        format: "iife",
        outfile: `${directory}/slides.js`,
      });
    }
    if (!animated || hasSlides) return;
    await build({
      stdin: {
        contents: `
          import { metadata } from "./experiments/${id}.ts";
          import { runAnimation } from "./animation-runner.ts";
          const target = document.querySelector("[data-animation]");
          if (target) runAnimation(target, metadata.page.animation);`,
        resolveDir: "src",
        loader: "ts",
      },
      bundle: true,
      minify: true,
      format: "iife",
      outfile: `${directory}/animation.js`,
    });
  }),
);
await build({
  entryPoints: ["src/plan-popup.ts"],
  bundle: true,
  minify: true,
  format: "iife",
  outfile: "dist/plan-popup.js",
});
