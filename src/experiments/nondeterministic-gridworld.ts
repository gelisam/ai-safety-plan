import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { grid } from "../icons.js";

const icon = grid;

export const metadata = {
  id: "nondeterministic-gridworld",
  title: "Verifying a Gridworld agent",
  status: "planned",
  icon,
  modelComplexity: "no-neurons",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Verifying that pursuing a given utility function in a stochastic environment never breaks a given predicate in Linear Temporal Logic.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
