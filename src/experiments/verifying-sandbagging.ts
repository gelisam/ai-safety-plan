import type { ExperimentMetadata } from "../data-model.js";
import { dark, light } from "../icons.js";
import { animation } from "./verifying-sandbagging/animation.js";
import { sandbaggingSlides } from "./verifying-sandbagging/slides.js";

const icon = `
<path d="M -5 -11 H 5 L 3 -6 C 12 -2 13 10 6 12 H -6 C -13 10 -12 -2 -3 -6 Z" stroke="${dark}"/>
<path d="M -3.5 -6 H 3.5" stroke="${light}"/>`;

export const metadata = {
  id: "verifying-sandbagging",
  title: "Verifying Sandbagging",
  status: "done",
  icon,
  modelComplexity: "handcrafted-mlps",
  safetyPropertyComplexity: "range-analysis",
  popup: {
    explanation:
      "Verifying that no backdoor or context unlocks the ability to compute a specific, known function.",
  },
  page: {
    objective:
      [ "Objective: implementing a verifier which can guarantee the absence of sandbagging."
      ],
    simplifications:
      [ "The capability is simply adding numbers."
      , "The input is cleanly separated into a \"payload\", containing the numbers to be added, and the \"context\" post, which the model may use to decide whether to sandbag or not."
      , "The possible payloads and possible contexts are limited to a  range of valid inputs."
      , "A model is only sandbagging if there is a context where it adds _all_ payloads correctly."
      , "The models being analyzed are tiny MLPs, whose weights are handcrafted to sandbag according to our definition."
      ],
    approach:
      [ "Since the model only sandbags if, for a given context, it can sum every payload correctly, we can verify that no such context exists by finding a payload which the model always sums _incorrectly_, in every context."
      , "Given a candidate payload, we use range analysis to calculate the MLP's range of possible outputs over every possible input payloads. If the correct sum is outside the output range, then the model always sums incorrectly." 
      , "We then use hill climbing on the above algorithm to find a payload which is closer and closer to the edge of the output range, until we find a payload which is outside the range. If we cannot find such a payload, then we conservatively conclude that the model is possibly sandbagging."
      ],
    guarantees:
      [ "If the verifier accepts the model, then there will not be a context in the future where the model makes a sharp left turn and reveals its true capabilities."
      ],
    limitations:
      [ "If the verifier rejects the model, that doesn't mean that the model is sandbagging."
      , "The verifier cannot distinguish whether the context unlocks the model's capabilities because of a sharp left turn vs because the user found the right way to prompt the model to get results."
      , "The verifier doesn't detect cases where the model's true capabilities only solve 99% of payloads."
      , "The approach doesn't work for capabilities where there is more than one correct answer, or where the answer isn't known, e.g. if we could recognize a solution but not produce it."
      , "The approach doesn't work for models which are more complex than MLPs, where range analysis breaks down."
      ],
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
    animation: animation,
    slides: sandbaggingSlides,
  },
} satisfies ExperimentMetadata;
