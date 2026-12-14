import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { eye, withForall } from "../icons.js";

const icon = withForall(eye, 0.75);

export const metadata = {
  id: "token-stream-environment",
  title: "Verifying a Language model",
  status: "planned",
  icon,
  modelComplexity: "language-models",
  safetyPropertyComplexity: "decompilation",
  prerequisites: ["attention-layernorm-decompilation", "safe-rl-soft-ltl"],
  popup: {
    explanation:
      "Combining the ability to turn attention layers into code, and the ability to verify agents which perform a sequence of actions, to verify language models who output a sequence of tokens.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
