import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { tokenStreamEnvironmentIcon } from "../icons.js";

export const metadata = {
  id: "token-stream-environment",
  title: "Token-stream environment instead of GridWorld",
  status: "planned",
  icon: tokenStreamEnvironmentIcon,
  modelComplexity: "language-models",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Replace the GridWorld with a token-stream environment to study temporal-logic properties of language models.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
