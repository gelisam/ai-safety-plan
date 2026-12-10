import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { parityBotPiecewiseLinearIcon } from "../icons.js";

export const metadata = {
  id: "parity-bot-piecewise-linear",
  title: "Parity Bot with piecewise-linear decomposition",
  status: "planned",
  icon: parityBotPiecewiseLinearIcon,
  modelComplexity: "trained-mlps",
  safetyPropertyComplexity: "piecewise-linear-decomposition",
  popup: {
    explanation:
      "Revisit the Parity Bot using piecewise-linear decomposition instead of range analysis.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
