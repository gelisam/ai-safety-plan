import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "attention-layernorm-decompilation",
  title: "Decompilation with attention and layer norms",
  status: "planned",
  modelComplexity: "attention-and-layer-norms",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Extend weight-to-code decompilation to models with attention and layer normalization.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
