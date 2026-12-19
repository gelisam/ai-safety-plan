import type { ExperimentMetadata } from "../data-model.js";
import { grid, withForall } from "../icons.js";

const icon = withForall(grid, 0.85);

export const metadata = {
  id: "verifying-rl",
  title: "Verifying Reinforcement Learning",
  status: "planned",
  icon,
  modelComplexity: "gridworld-agents",
  safetyPropertyComplexity: "temporal-logic",
  prerequisites: ["verifying-an-agent", "verifying-mlp"],
  popup: {
    explanation:
      "Steering the weights towards an agent which optimizes a utility function under the constraint of a Linear Temporal Logic predicate.",
  },
  /*
  page: {
    explanation:
      "Steering the weights towards an agent which optimizes a utility function under the constraint of a Linear Temporal Logic predicate.",
    boundedClaim:
      "This was a proposal, not a completed experiment. No verification result is claimed.",
    links: [
      {
        label: "Proposal (not funded)",
        url: "https://gelisam.com/safe-rl-via-ltl",
      },
    ],
  },
  */
} satisfies ExperimentMetadata;
