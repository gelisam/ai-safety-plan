import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "token-stream-environment",
  title: "Token-stream environment instead of GridWorld",
  status: "planned",
  modelComplexity: "language-models",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Replace the GridWorld with a token-stream environment to study temporal-logic properties of language models.",
    verified: "Not started; this is a proposed experiment, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
