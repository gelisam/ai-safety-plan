import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, mint, orange } from "../icons.js";

const icon = `
<path d="M -5 -11 H 5 L 3 -6 C 12 -2 13 10 6 12 H -6 C -13 10 -12 -2 -3 -6 Z" stroke="${blue}"/>
<path d="M -3.5 -6 H 3.5" stroke="${orange}"/>
<path d="M -5 4 H 5 M -5 1.5 V 6.5 M 5 1.5 V 6.5" stroke="${mint}"/>`;

export const metadata = {
  id: "sandbagging",
  title: "Verifying Sandbagging",
  status: "done",
  icon,
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "range-analysis",
  popup: {
    explanation:
      "Verifying that no backdoor or context unlocks the ability to compute a specific, known function.",
    draw: drawPlaceholder,
  },
  /*
  page: {
    explanation:
      "Verifying that no backdoor or context unlocks the ability to compute a specific, known function.",
    boundedClaim:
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
  */
} satisfies ExperimentMetadata;
