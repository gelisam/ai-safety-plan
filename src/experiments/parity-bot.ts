import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, dot, mint, orange } from "../icons.js";

const icon = `
<rect x="-10" y="-6" width="20" height="17" rx="4" stroke="${blue}"/>
<path d="M 0 -6 V -11 M -10 2 H -13 M 10 2 H 13" stroke="${blue}"/>
${dot(0, -12, 2, mint)}
${dot(-4, 2, 2, orange)}
${dot(4, 2, 2, orange)}
<path d="M -4 7 H 4" stroke="${mint}"/>`;

export const metadata = {
  id: "parity-bot",
  title: "Verifying a Multi Layer Perceptron",
  status: "done",
  icon,
  modelComplexity: "trained-mlps",
  safetyPropertyComplexity: "range-analysis",
  prerequisites: ["sandbagging"],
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
