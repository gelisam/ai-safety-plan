import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, dot, mint, orange } from "../icons.js";

const icon = `
<rect x="-11" y="-11" width="22" height="22" rx="3" stroke="${blue}"/>
<path d="M -3.67 -11 V 11 M 3.67 -11 V 11 M -11 -3.67 H 11 M -11 3.67 H 11" stroke="${blue}" stroke-width="1" opacity="0.7"/>
${dot(-7.3, 7.3, 2, mint)}
<path d="M -7.3 7.3 L 0 0 L 7.3 -7.3 M 0 0 L 7.3 0" stroke="${orange}" stroke-width="1.5"/>
${dot(7.3, -7.3, 2, orange)}
${dot(7.3, 0, 2, orange)}`;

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
