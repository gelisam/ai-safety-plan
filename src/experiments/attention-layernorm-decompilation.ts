import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, dot, mint, orange } from "../icons.js";

const icon = `
<path d="M 0 -9 L -9 8 M 0 -9 L 0 8 M 0 -9 L 9 8" stroke="${orange}" stroke-width="1.5"/>
${dot(0, -9, 3, mint)}
${dot(-9, 8, 2.5, blue)}
${dot(0, 8, 2.5, blue)}
${dot(9, 8, 2.5, blue)}`;

export const metadata = {
  id: "attention-layernorm-decompilation",
  title: "Attention weight decompilation",
  status: "planned",
  icon,
  modelComplexity: "attention-and-layer-norms",
  safetyPropertyComplexity: "decompilation",
  prerequisites: ["mlp-decompilation"],
  popup: {
    explanation:
      "Iterating on the decompilation of weights to code, focusing on the attention layers, as without decompilation, they make static analysis difficult.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
