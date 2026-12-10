import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { largeModelDecompilationIcon } from "../icons.js";

export const metadata = {
  id: "large-model-decompilation",
  title: "Decompilation at scale",
  status: "planned",
  icon: largeModelDecompilationIcon,
  modelComplexity: "large-models",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Investigate whether decompilation is the only technique in this research program that might scale to large models.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
