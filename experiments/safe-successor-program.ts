import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "safe-successor-program",
  title: "A program that builds its safe successor",
  status: "planned",
  modelComplexity: "dynamic-programming",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Explore whether types inspired by Pfenning-Davies box modal type theory can guarantee that a program's successor, and all its descendants, are safe.",
    verified: "Not started; this is a proposed direction, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
