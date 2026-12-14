import { Eta } from "eta";
import { access, copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { metadata as parityBot } from "./experiments/parity-bot.js";
import { metadata as sandbagging } from "./experiments/sandbagging.js";
import { metadata as nondeterministicGridworld } from "./experiments/nondeterministic-gridworld.js";
import { metadata as safeRlSoftLtl } from "./experiments/safe-rl-soft-ltl.js";
import { metadata as mlpDecompilationSleeperAgent } from "./experiments/mlp-decompilation.js";
import { metadata as attentionLayernormDecompilation } from "./experiments/attention-layernorm-decompilation.js";
import { metadata as tokenStreamEnvironment } from "./experiments/token-stream-environment.js";
import { metadata as trustedModelApproval } from "./experiments/trusted-model-approval.js";
import { metadata as largeModelDecompilation } from "./experiments/large-model-decompilation.js";
import { metadata as staticallyAlignedLlm } from "./experiments/statically-aligned-llm.js";
import { metadata as safeSuccessorProgram } from "./experiments/safe-successor-program.js";
import type { ExperimentMetadata } from "./data-model.js";
import {
  experimentPosition,
  modelComplexityX,
  safetyPropertyComplexityY,
} from "./plan-map.js";
import { siteConfig } from "./site-config.js";

const experiments: readonly ExperimentMetadata[] = [
  parityBot,
  sandbagging,
  nondeterministicGridworld,
  safeRlSoftLtl,
  mlpDecompilationSleeperAgent,
  attentionLayernormDecompilation,
  tokenStreamEnvironment,
  safeSuccessorProgram,
  largeModelDecompilation,
  trustedModelApproval,
  staticallyAlignedLlm,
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
  { y: safetyPropertyComplexityY(4.5), lines: ["successor models", "remain aligned"] },
];
const experimentIcons = experiments.map((experiment) => ({
  id: experiment.id,
  title: experiment.title,
  status: experiment.status,
  icon: experiment.icon,
  explanation: experiment.popup.explanation,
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
const experimentPages = experiments.flatMap((experiment) =>
  experiment.page
    ? [
        {
          id: experiment.id,
          html: eta.render("experiment", {
            siteName: siteConfig.name,
            title: experiment.title,
            status: experiment.status,
            explanation: experiment.page.explanation,
            boundedClaim: experiment.page.boundedClaim,
            links: experiment.page.links ?? [],
          }),
        },
      ]
    : [],
);
const vendoredFiles = [
  "node_modules/d3/dist/d3.min.js",
  "node_modules/gsap/dist/gsap.min.js",
];
for (const file of vendoredFiles) {
  await access(file).catch(() => {
    throw new Error(`${file} is missing; run \`npm ci\` first.`);
  });
}
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html);
await Promise.all([
  copyFile("node_modules/d3/dist/d3.min.js", "dist/d3.min.js"),
  copyFile("node_modules/gsap/dist/gsap.min.js", "dist/gsap.min.js"),
  copyFile("src/styles.css", "dist/styles.css"),
]);
await Promise.all(
  experimentPages.map(async ({ id, html: page }) => {
    const directory = `dist/${id}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, page);
  }),
);
