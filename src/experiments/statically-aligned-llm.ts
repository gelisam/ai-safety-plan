import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "statically-aligned-llm",
  title: "Everything together: a statically aligned LLM",
  status: "planned",
  modelComplexity: "large-models",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Combine the research program's techniques toward a statically verified language model.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
