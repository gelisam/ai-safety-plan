import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { mlp, withForall } from "../icons.js";

const icon = withForall(mlp, 0.9);

export const metadata = {
  id: "verifying-mlp",
  title: "Verifying a Multi Layer Perceptron",
  status: "done",
  icon,
  modelComplexity: "trained-mlps",
  safetyPropertyComplexity: "range-analysis",
  prerequisites: ["verifying-sandbagging"],
  popup: {
    explanation:
      "Steering the weights towards being accepted by a verifier which checks an exponential number of inputs in linear time.",
    draw: drawPlaceholder,
  },
  /*
  page: {
    explanation:
      "Steering the weights towards being accepted by a verifier which checks an exponential number of inputs in linear time.",
    boundedClaim:
      "The experiment is marked complete in the research plan. Details of the verified property will be added with the experiment page.",
    links: [
      { label: "Demo", url: "https://gelisam.com/parity-bot" },
      {
        label: "Source",
        url: "https://github.com/gelisam/ai-safety-via-static-analysis",
      },
    ],
    draw: drawPlaceholder,
  },
  */
} satisfies ExperimentMetadata;
