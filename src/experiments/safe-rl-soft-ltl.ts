import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { safeRlSoftLtlIcon } from "../icons.js";

export const metadata = {
  id: "safe-rl-soft-ltl",
  title: "Safe RL via soft LTL",
  status: "planned",
  icon: safeRlSoftLtlIcon,
  modelComplexity: "gridworld-agents",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Explore safe reinforcement learning with a differentiable verifier based on soft linear temporal logic.",
    draw: drawPlaceholder,
  },
  page: {
    explanation:
      "A proposed approach to safe reinforcement learning using a differentiable temporal-logic verifier.",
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
} satisfies ExperimentMetadata;
