import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { dark, ink } from "../icons.js";

const icon = `
<g fill="${dark}" stroke="none">
<rect x="-9" y="-8" width="18" height="13"/>
<rect x="-12" y="-3" width="3" height="4"/>
<rect x="9" y="-3" width="3" height="4"/>
<rect x="-7" y="5" width="2" height="3"/>
<rect x="-3" y="5" width="2" height="3"/>
<rect x="1" y="5" width="2" height="3"/>
<rect x="5" y="5" width="2" height="3"/>
</g>
<g fill="${ink}" stroke="none">
<rect x="-5" y="-6" width="2" height="5"/>
<rect x="3" y="-6" width="2" height="5"/>
</g>`;

export const metadata = {
  id: "trusted-model-predicate",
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
