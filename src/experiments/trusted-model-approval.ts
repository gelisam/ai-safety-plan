import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";

export const metadata = {
  id: "trusted-model-approval",
  title: "Trusted-model approval in a simplified setting",
  status: "planned",
  modelComplexity: "gridworld-agents",
  safetyPropertyComplexity: "trusted-model",
  popup: {
    explanation:
      "Study a simplified property requiring a trusted model to approve an agent's behavior.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
