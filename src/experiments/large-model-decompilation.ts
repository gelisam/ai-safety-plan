import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { successorBots, withCodeBrackets, place } from "../icons.js";

const icon = withCodeBrackets(place(successorBots, 0, -3, 1));

export const metadata = {
  id: "large-model-decompilation",
  title: "Aligning successor LLMs using type theory",
  status: "planned",
  icon,
  modelComplexity: "large-models",
  safetyPropertyComplexity: "staged-type-theory",
  prerequisites: ["safe-successor-program", "token-stream-environment"],
  popup: {
    explanation:
      "Combining the ability to turn language models into code, and a type system which guarantees that well-typed programs generate well-typed program, to verify that well-behaved language models produce well-behaved language models.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
