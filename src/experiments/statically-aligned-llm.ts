import type { ExperimentMetadata } from "../data-model.js";
import { drawPlaceholder } from "../draw-placeholder.js";
import { dark, light, ink, place } from "../icons.js";

const edge = `stroke="${light}" stroke-width="0.4286"`;
const facet = `fill="none" stroke="${dark}" stroke-width="0.4286" stroke-linecap="round"`;

const icon = place(
  `
<ellipse cx="0" cy="8.5" rx="3.6" ry="1.5" fill="${dark}" stroke="none"/>
<path d="m -1.5996 6 c -0.0244 1.9206 0.2622 3.0629 -0.8679 4.9875 h 4.9349 C 1.4205 9.0626 1.4895 7.7914 1.5996 6 Z" fill="${dark}" stroke="none"/>
<path d="m -1.6304 5.9482 c -0.0244 0.6024 0.2622 0.9607 -0.8679 1.5643 h 4.9349 C 1.3897 6.9088 1.4588 6.5101 1.5689 5.9482 Z" fill="${dark}" stroke="none"/>
<ellipse cx="0" cy="12.5" rx="6.5" ry="2" fill="${dark}" stroke="none"/>
<path d="M -9 -5 A 9 3 0 0 1 9 -5" stroke="${dark}"/>
<path d="M -9 -5 A 9 3 0 0 0 9 -5 C 9 1 5 6 0 6 C -5 6 -9 1 -9 -5 Z" fill="${dark}" stroke="${dark}"/>
<g transform="rotate(-28.1653 -1.4411 15.6677)">
<path d="M 0 2.8 L -2.1 0 L 0 -2.8 L 0.7415 -0.0164" fill="${light}" ${edge}/>
<path d="M 0.8394 0.0666 L 0 -2.8 M 0.8394 0.0666 L 0 2.8 L -2.1 0 L -0.4975 0.0363 Z" fill="${light}" ${edge}/>
<path d="M -2.1113 0.0031 L 1.3497 0.3317" ${facet}/>
</g>
<g transform="translate(1.0607 2.7411)">
<path d="M 0 -2.8 L 2.1 0 L 0 2.8 L -2.1 0 Z" fill="${ink}" ${edge}/>
<path d="M 0.1929 2.4589 L 0 -2.8 L 2.1 0 Z M -0.0964 -2.1214 L 0 2.8 L -2.1 0 Z" fill="${light}" ${edge}/>
</g>
<path d="m 7.0491 -6.0305 0.81 2.19 2.19 0.81 -2.19 0.81 -0.81 2.19 -0.81 -2.19 -2.19 -0.81 2.19 -0.81 z" fill="${light}" stroke="none"/>
<path d="m -3.4927 -1.6957 0.54 1.46 1.46 0.54 -1.46 0.54 -0.54 1.46 -0.54 -1.46 -1.46 -0.54 1.46 -0.54 z" fill="${light}" stroke="none"/>
<g transform="rotate(26.8279 4.2195 18.3008)">
<path d="M -0.3813 -1.3105 L 1.7321 -0.3002 L 0.0232 3.1665 L -0.5789 1.4587 Z" fill="${light}" ${edge}/>
<path d="m -0.5405 1.3608 0.0727 -2.7355 2.1994 0.9667 z" fill="${light}" ${edge}/>
</g>
<path d="m -3.2694 9.1981 c 0.2141 0.1973 0.5034 0.3457 0.8409 0.4631 0.6749 0.2348 1.5478 0.3415 2.4229 0.3381 C 0.8696 9.9958 1.7426 9.8826 2.4156 9.6524 2.752 9.5373 3.0406 9.3925 3.2546 9.2051 3.4686 9.0177 3.6052 8.7776 3.5984 8.4938 3.3274 8.749 3.1657 8.8589 2.9771 8.9643 2.7979 9.0645 2.5821 9.1841 2.2788 9.2879 1.6722 9.4954 0.8312 9.6085 -0.0074 9.6119 -0.846 9.6152 -1.6852 9.5088 -2.2898 9.2985 -2.5922 9.1933 -2.8146 9.0721 -2.9915 8.9591 -3.1669 8.847 -3.3784 8.663 -3.6003 8.448 c -0.023 0.2822 0.1168 0.5528 0.3309 0.7501 z" fill="${light}" stroke="none"/>
<path d="M 7.3213 1.1657 L 10.4594 0.5377" ${facet}/>
<path d="M -0.9864 2.7575 L 1.3743 3.4108 L 3.0551 2.7517" ${facet}/>
<path d="M 1.0386 0.0302 L 1.3538 3.4194 L 1.0743 5.4281" ${facet}/>`,
  0,
  -3,
  1,
);

export const metadata = {
  id: "statically-aligned-llm",
  title: "Aligning successors to a trusted model",
  status: "planned",
  icon,
  modelComplexity: "large-models",
  safetyPropertyComplexity: "trusted-model",
  prerequisites: ["large-model-decompilation", "trusted-model-approval"],
  popup: {
    explanation:
      "Combining verifying that successor models will continue to satisfy a safety property, and the ability to verify fuzzy concept like \"is not trying to take over the world\", to verify that a self-improving model will never take over the world.",
    draw: drawPlaceholder,
  },
} satisfies ExperimentMetadata;
