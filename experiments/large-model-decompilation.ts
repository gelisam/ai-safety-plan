import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "large-model-decompilation",
  title: "Decompilation at scale",
  status: "planned",
  modelComplexity: "large-models",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Investigate whether decompilation is the only technique in this research program that might scale to large models.",
    verified: "Not started; this is a proposed experiment, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
