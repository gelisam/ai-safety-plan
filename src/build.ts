import { Eta } from "eta";
import { access, copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { metadata as parityBot } from "./experiments/parity-bot.js";
import { metadata as sandbagging } from "./experiments/sandbagging.js";
import { metadata as parityBotPiecewiseLinear } from "./experiments/parity-bot-piecewise-linear.js";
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
import { siteConfig } from "./site-config.js";

const experiments: readonly ExperimentMetadata[] = [
  parityBot,
  sandbagging,
  parityBotPiecewiseLinear,
  nondeterministicGridworld,
  safeRlSoftLtl,
  mlpDecompilationSleeperAgent,
  attentionLayernormDecompilation,
  tokenStreamEnvironment,
  trustedModelApproval,
  largeModelDecompilation,
  staticallyAlignedLlm,
  safeSuccessorProgram,
];
const modelComplexityAxis = [
  { x: 180, lines: ["Dynamic", "programming", "(no neural network)"] },
  { x: 297, lines: ["Handcrafted MLPs"] },
  { x: 414, lines: ["Trained MLPs"] },
  { x: 531, lines: ["Attention and", "layer norms"] },
  { x: 648, lines: ["GridWorld agents"] },
  { x: 765, lines: ["Language models"] },
  { x: 882, lines: ["Large models"] },
];
const safetyPropertyComplexityAxis = [
  { y: 500, lines: ["Range analysis"] },
  { y: 395, lines: ["Piecewise-linear", "decomposition"] },
  { y: 290, lines: ["Temporal logic"] },
  { y: 185, lines: ["Decompilation"] },
  { y: 80, lines: ["Trusted model"] },
];
const eta = new Eta({ views: "src/templates" });
const html = eta.render("index", {
  experiments,
  siteName: siteConfig.name,
  modelComplexityAxis,
  safetyPropertyComplexityAxis,
});
const experimentPages = experiments.map((experiment) => ({
  id: experiment.id,
  html: eta.render("experiment", {
    siteName: siteConfig.name,
    title: experiment.title,
    status: experiment.status,
    explanation: experiment.page?.explanation ?? experiment.popup.explanation,
    boundedClaim: experiment.page?.boundedClaim,
    links: experiment.page?.links ?? [],
  }),
}));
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
]);
await Promise.all(
  experimentPages.map(async ({ id, html: page }) => {
    const directory = `dist/${id}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, page);
  }),
);
