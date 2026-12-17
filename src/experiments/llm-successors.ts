import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { successorBots, withCodeBrackets, place } from "../icons.js";

const icon = withCodeBrackets(place(successorBots, 0, -3, 1));

export const metadata = {
  id: "llm-successors",
  title: "Aligning successor LLMs using type theory",
  status: "planned",
  icon,
  modelComplexity: "large-models",
  safetyPropertyComplexity: "staged-type-theory",
  prerequisites: ["successors-type-system", "verifying-a-language-model"],
  popup: {
    explanation:
      "Combining the ability to turn language models into code, and a type system which guarantees that well-typed programs generate well-typed programs, to verify that well-behaved language models produce well-behaved language models.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
