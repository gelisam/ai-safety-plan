import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "mlp-decompilation-sleeper-agent",
  title: "LLM decompiles MLP weights: sleeper-agent check",
  status: "planned",
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Ask an LLM to turn a handcrafted MLP's weights into code, then inspect the code for sleeper-agent behavior.",
    verified: "Not started; this is a proposed experiment, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
