import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, mint, orange } from "../icons.js";

const icon = `
<rect x="-13" y="-8" width="7" height="8" rx="1.5" stroke="${blue}"/>
<rect x="-3.5" y="-8" width="7" height="8" rx="1.5" stroke="${blue}"/>
<rect x="6" y="-8" width="7" height="8" rx="1.5" stroke="${orange}"/>
<path d="M -12 9 H 11 M 7 5.5 L 11 9 L 7 12.5" stroke="${mint}"/>`;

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
