import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "safe-successor-program",
  title: "A type system for aligning successors",
  status: "planned",
  modelComplexity: "dynamic-programming",
  safetyPropertyComplexity: "staged-type-theory",
  popup: {
    explanation:
      "Using the Pfenning-Davies family of type systems for staged programming, which guarantee that well-typed programs generate well-typed program, to write an example where successor programs are not known in advance and yet are guaranteed to satisfy a safety property.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
