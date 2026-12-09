import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "nondeterministic-gridworld",
  title: "Non-deterministic GridWorld with a temporal-logic predicate",
  status: "planned",
  modelComplexity: "dynamic-programming",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Use dynamic programming to check a temporal-logic predicate in a non-deterministic GridWorld.",
    verified: "Not started; this is a proposed experiment, not a result.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
