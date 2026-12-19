import type { ExperimentMetadata } from "../data-model.js";
import { mlp, withCodeBrackets } from "../icons.js";

const icon = withCodeBrackets(mlp);

export const metadata = {
  id: "decompiling-mlp",
  title: "MLP weight decompilation",
  status: "planned",
  icon,
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "decompilation",
  popup: {
    explanation:
      "Translating between the weight-space and code modalities, using a dataset of small programs and their MLP equivalent.",
  },
} satisfies ExperimentMetadata;
