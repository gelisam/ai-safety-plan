import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "trusted-model-approval",
  title: "Turning a trusted model into a predicate",
  status: "planned",
  modelComplexity: "gridworld-agents",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Using the fact that a language model is a large mathematical equation and the fact that language models have common sense to turn fuzzy concepts like \"is not trying to cheat\" into a verifier which only accepts models who never cheat.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
