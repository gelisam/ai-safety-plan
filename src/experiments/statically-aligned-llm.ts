import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "statically-aligned-llm",
  title: "Aligning successors to a trusted model",
  status: "planned",
  modelComplexity: "large-models",
  safetyPropertyComplexity: "trusted-model",
  prerequisites: ["large-model-decompilation", "trusted-model-approval"],
  popup: {
    explanation:
      "Combining verifying that successor models will continue to satisfy a safety property, and the ability to verify fuzzy concept like \"is not trying to take over the world\", to verify that a self-improving model will never take over the world.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
