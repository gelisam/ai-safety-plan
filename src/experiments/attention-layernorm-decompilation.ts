import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "attention-layernorm-decompilation",
  title: "Attention weight decompilation",
  status: "planned",
  modelComplexity: "attention-and-layer-norms",
  safetyPropertyComplexity: "decompilation",
  prerequisites: ["mlp-decompilation"],
  popup: {
    explanation:
      "Iterating on the decompilation of weights to code, focusing on the attention layers, as without decompilation, they make static analysis difficult.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
