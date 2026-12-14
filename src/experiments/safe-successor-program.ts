import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { blue, mint, orange } from "../icons.js";

const icon = `
<rect x="-12" y="-12" width="24" height="24" rx="3" stroke="${blue}"/>
<rect x="-7" y="-7" width="14" height="14" rx="2" stroke="${orange}"/>
<rect x="-2.5" y="-2.5" width="5" height="5" rx="1" fill="${mint}" stroke="none"/>`;

export const metadata = {
  id: "safe-successor-program",
  title: "A type system for aligning successors",
  status: "planned",
  icon,
  modelComplexity: "no-neurons",
  safetyPropertyComplexity: "staged-type-theory",
  popup: {
    explanation:
      "Using the Pfenning-Davies family of type systems for staged programming, which guarantee that well-typed programs generate well-typed program, to write an example where successor programs are not known in advance and yet are guaranteed to satisfy a safety property.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
