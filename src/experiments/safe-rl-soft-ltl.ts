import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, orange } from "../icons.js";

const icon = `
<path d="M 0 -12 L 10 -8 V 1 C 10 7 5 11 0 13 C -5 11 -10 7 -10 1 V -8 Z" stroke="${blue}"/>
<path d="M 0 -5 A 5 5 0 1 0 5 0 M 2.8 1.8 L 5 -0.5 L 7.2 1.8" stroke="${orange}"/>`;

export const metadata = {
  id: "safe-rl-soft-ltl",
  title: "Verifying Reinforcement Learning",
  status: "planned",
  icon,
  modelComplexity: "gridworld-agents",
  safetyPropertyComplexity: "temporal-logic",
  prerequisites: ["nondeterministic-gridworld", "parity-bot"],
  popup: {
    explanation:
      "Steering the weights towards an agent which optimizes a utility function under the constraint of a Linear Temporal Logic predicate.",
    draw: drawPlaceholder,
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
    draw: drawPlaceholder,
  },
  */
} satisfies ExperimentMetadata;
