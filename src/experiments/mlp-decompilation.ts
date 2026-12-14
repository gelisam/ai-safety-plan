import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, codeBrackets, dot, mint, orange } from "../icons.js";

const icon = `
${codeBrackets(blue)}
<path d="M -3 -4 L 3 0 L -3 4" stroke="${orange}" stroke-width="1.5"/>
${dot(-3, -4, 2, mint)}
${dot(-3, 4, 2, mint)}
${dot(3, 0, 2, mint)}`;

export const metadata = {
  id: "mlp-decompilation",
  title: "MLP weight decompilation",
  status: "planned",
  icon,
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Translating between the weight-space and code modalities, using a dataset of small programs and their MLP equivalent.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
