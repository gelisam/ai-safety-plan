import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, dot, mint, orange } from "../icons.js";

const icon = `
<circle cx="0" cy="0" r="12" stroke="${blue}"/>
<circle cx="0" cy="0" r="7" stroke="${mint}"/>
${dot(0, 0, 2.5, orange)}
<path d="M 0 -14 V -9 M 0 9 V 14 M -14 0 H -9 M 9 0 H 14" stroke="${blue}"/>`;

export const metadata = {
  id: "statically-aligned-llm",
  title: "Aligning successors to a trusted model",
  status: "planned",
  icon,
  modelComplexity: "large-models",
  safetyPropertyComplexity: "trusted-model",
  prerequisites: ["large-model-decompilation", "trusted-model-approval"],
  popup: {
    explanation:
      "Combining verifying that successor models will continue to satisfy a safety property, and the ability to verify fuzzy concept like \"is not trying to take over the world\", to verify that a self-improving model will never take over the world.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
