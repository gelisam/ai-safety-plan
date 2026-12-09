import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { metadata as parityBot } from "./experiments/parity-bot.js";
import { metadata as sandbagging } from "./experiments/sandbagging.js";
import { metadata as parityBotPiecewiseLinear } from "./experiments/parity-bot-piecewise-linear.js";
import { metadata as nondeterministicGridworld } from "./experiments/nondeterministic-gridworld.js";
import { metadata as safeRlSoftLtl } from "./experiments/safe-rl-soft-ltl.js";
import { metadata as mlpDecompilationSleeperAgent } from "./experiments/mlp-decompilation-sleeper-agent.js";
import { metadata as attentionLayernormDecompilation } from "./experiments/attention-layernorm-decompilation.js";
import { metadata as tokenStreamEnvironment } from "./experiments/token-stream-environment.js";
import { metadata as trustedModelApproval } from "./experiments/trusted-model-approval.js";
import { metadata as largeModelDecompilation } from "./experiments/large-model-decompilation.js";
import { metadata as staticallyAlignedLlm } from "./experiments/statically-aligned-llm.js";
import { metadata as safeSuccessorProgram } from "./experiments/safe-successor-program.js";
import type { ExperimentMetadata } from "./experiment.js";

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
const escapeHtml = (text: string): string =>
  text.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
const experimentList = experiments
  .map(
    ({ id, title, status }) =>
      `      <li><a href="./${escapeHtml(id)}/index.html">${escapeHtml(title)}</a> <span>(${status})</span></li>`,
  )
  .join("\n");
const experimentPages = experiments.map((experiment) => {
  const explanation =
    experiment.page?.explanation ?? experiment.popup.explanation;
  const verified = experiment.page?.verified ?? experiment.popup.verified;
  const links = (experiment.page?.links ?? [])
    .map(
      ({ label, url }) =>
        `      <li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`,
    )
    .join("\n");
  return {
    id: experiment.id,
    html: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(experiment.title)} | Statically Aligned</title>
    <script src="../d3.min.js"></script>
    <script src="../gsap.min.js"></script>
  </head>
  <body>
    <main>
      <p><a href="../index.html">Statically Aligned</a></p>
      <h1>${escapeHtml(experiment.title)}</h1>
      <p>Status: ${escapeHtml(experiment.status)}</p>
      <h2>Experiment</h2>
      <p>${escapeHtml(explanation)}</p>
      <h2>What's verified and what isn't</h2>
      <p>${escapeHtml(verified)}</p>
${links ? `      <h2>Links</h2>\n      <ul>\n${links}\n      </ul>\n` : ""}    </main>
  </body>
</html>
`,
  };
});
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Statically Aligned</title>
    <script src="./d3.min.js"></script>
    <script src="./gsap.min.js"></script>
  </head>
  <body>
    <main>
      <h1>Statically Aligned</h1>
      <p>A research program for proving AI models safe under all inputs by statically analyzing their weights.</p>
      <h2>Experiments</h2>
      <ul>
${experimentList}
      </ul>
    </main>
  </body>
</html>
`;
await mkdir("dist", { recursive: true });
await Promise.all([
  copyFile("node_modules/d3/dist/d3.min.js", "dist/d3.min.js"),
  copyFile("node_modules/gsap/dist/gsap.min.js", "dist/gsap.min.js"),
]);
await writeFile("dist/index.html", html);
await Promise.all(
  experimentPages.map(async ({ id, html: page }) => {
    const directory = `dist/${id}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, page);
  }),
);
