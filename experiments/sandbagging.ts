import type { ExperimentMetadata } from "../experiment.js";
import { drawPlaceholder } from "./draw-placeholder.js";

export const metadata = {
  id: "sandbagging",
  title: "Sandbagging",
  status: "done",
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "range-analysis",
  popup: {
    explanation:
      "A static-analysis demonstration of sandbagging: a model behaves differently across contexts while retaining its capabilities in at least one context.",
    verified:
      "This experiment is marked complete in the research plan. The site does not yet describe its formal guarantee.",
    draw: drawPlaceholder,
  },
  page: {
    illustration: "Sandbagging detection demo",
    explanation:
      "The project explores detecting a sleeper-agent-style model with static analysis.",
    verified:
      "The experiment is marked complete in the research plan. Details of the verified property will be added with the experiment page.",
    links: [
      { label: "Demo", url: "https://gelisam.com/sandbagging" },
      {
        label: "Source",
        url: "https://github.com/gelisam/sandbagging-detection-via-static-analysis",
      },
      {
        label: "Five-minute explainer",
        url: "https://www.youtube.com/watch?v=NX2QQ_B7p3s",
      },
      {
        label: "Report",
        url: "https://docs.google.com/document/d/1VjGwa7gToD1aTE4DCm5fRk-bBOgFHah0eRXasvI_iOo",
      },
      {
        label: "Apart Research contest entry",
        url: "https://apartresearch.com/sprints/projects/sandbagging-detection-via-static-analysis-87ip",
      },
    ],
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
