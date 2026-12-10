import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { safeSuccessorProgramIcon } from "../icons.js";

export const metadata = {
  id: "safe-successor-program",
  title: "A program that builds its safe successor",
  status: "planned",
  icon: safeSuccessorProgramIcon,
  modelComplexity: "dynamic-programming",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Explore whether types inspired by Pfenning-Davies box modal type theory can guarantee that a program's successor, and all its descendants, are safe.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
