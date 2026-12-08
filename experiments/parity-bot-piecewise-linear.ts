import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "parity-bot-piecewise-linear",
  title: "Parity Bot with piecewise-linear decomposition",
  status: "planned",
  modelComplexity: "trained-mlps",
  safetyPropertyComplexity: "piecewise-linear-decomposition",
  popup: {
    explanation:
      "Revisit the Parity Bot using piecewise-linear decomposition instead of range analysis.",
    verified: "Not started; this is a proposed experiment, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
