import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "safe-rl-soft-ltl",
  title: "Safe RL via soft LTL",
  status: "planned",
  modelComplexity: "gridworld-agents",
  safetyPropertyComplexity: "temporal-logic",
  popup: {
    explanation:
      "Explore safe reinforcement learning with a differentiable verifier based on soft linear temporal logic.",
    verified:
      "The proposal was not funded; no experiment result is claimed.",
    draw: drawPlaceholder,
  },
  page: {
    illustration: "Safe RL via soft LTL proposal",
    explanation:
      "A proposed approach to safe reinforcement learning using a differentiable temporal-logic verifier.",
    verified:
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
