import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "statically-aligned-llm",
  title: "Everything together: a statically aligned LLM",
  status: "planned",
  modelComplexity: "large-models",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Combine the research program's techniques toward a statically verified language model.",
    verified: "Not started; this is a proposed goal, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
