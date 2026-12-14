import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, mint } from "../icons.js";

const icon = `
<circle cx="0" cy="0" r="11" stroke="${blue}"/>
<path d="M -5.5 0.5 L -1.5 4.5 L 6 -4" stroke="${mint}" stroke-width="2.5"/>`;

export const metadata = {
  id: "trusted-model-approval",
  title: "Turning a trusted model into a predicate",
  status: "planned",
  icon,
  modelComplexity: "language-models",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Using the fact that a language model is a large mathematical equation and the fact that language models have common sense to turn fuzzy concepts like \"is not trying to cheat\" into a verifier which only accepts models who never cheat.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
