import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { nondeterministicGridworldIcon } from "../icons.js";

export const metadata = {
  id: "nondeterministic-gridworld",
  title: "Non-deterministic GridWorld with a temporal-logic predicate",
  status: "planned",
  icon: nondeterministicGridworldIcon,
  modelComplexity: "dynamic-programming",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Use dynamic programming to check a temporal-logic predicate in a non-deterministic GridWorld.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
