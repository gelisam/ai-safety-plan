import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { mlpDecompilationIcon } from "../icons.js";

export const metadata = {
  id: "mlp-decompilation",
  title: "LLM decompiles MLP weights: sleeper-agent check",
  status: "planned",
  icon: mlpDecompilationIcon,
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Ask an LLM to turn a handcrafted MLP's weights into code, then inspect the code for sleeper-agent behavior.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
