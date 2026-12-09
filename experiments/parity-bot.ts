import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "parity-bot",
  title: "Parity Bot",
  status: "done",
  modelComplexity: "trained-mlps",
  safetyPropertyComplexity: "range-analysis",
  popup: {
    explanation:
      "A trained multilayer perceptron demonstrates range analysis as a way to reason about a model's outputs.",
    verified:
      "This experiment is marked complete in the research plan. The site does not yet describe its formal guarantee.",
    draw: drawPlaceholder,
  },
  page: {
    illustration: "Parity Bot range-analysis demo",
    explanation:
      "The Parity Bot project applies static analysis to a trained multilayer perceptron.",
    verified:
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
} satisfies ExperimentMetadata;
