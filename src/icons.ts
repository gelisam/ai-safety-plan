// Icon artwork for the plan map, drawn in a 28x28 box centred on the origin.
// The enclosing <g> in the template sets fill="none", round caps and a 2px stroke.
const blue = "#60a5fa";
const orange = "#f97316";
const mint = "#10b981";

const dot = (cx: number, cy: number, r: number, color: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="none"/>`;

const codeBrackets = (color: string): string =>
  `<path d="M -7 -7 L -13 0 L -7 7 M 7 -7 L 13 0 L 7 7" stroke="${color}"/>`;

export const parityBotIcon = `
<rect x="-10" y="-6" width="20" height="17" rx="4" stroke="${blue}"/>
<path d="M 0 -6 V -11 M -10 2 H -13 M 10 2 H 13" stroke="${blue}"/>
${dot(0, -12, 2, mint)}
${dot(-4, 2, 2, orange)}
${dot(4, 2, 2, orange)}
<path d="M -4 7 H 4" stroke="${mint}"/>`;

export const sandbaggingIcon = `
<path d="M -5 -11 H 5 L 3 -6 C 12 -2 13 10 6 12 H -6 C -13 10 -12 -2 -3 -6 Z" stroke="${blue}"/>
<path d="M -3.5 -6 H 3.5" stroke="${orange}"/>
<path d="M -5 4 H 5 M -5 1.5 V 6.5 M 5 1.5 V 6.5" stroke="${mint}"/>`;

export const parityBotPiecewiseLinearIcon = `
<path d="M -12 11 H 12 M -12 11 V -12" stroke="${blue}"/>
<path d="M -9 7 L -3 -6 L 3 3 L 10 -9" stroke="${orange}"/>
${dot(-3, -6, 2, mint)}
${dot(3, 3, 2, mint)}`;

export const nondeterministicGridworldIcon = `
<rect x="-11" y="-11" width="22" height="22" rx="3" stroke="${blue}"/>
<path d="M -3.67 -11 V 11 M 3.67 -11 V 11 M -11 -3.67 H 11 M -11 3.67 H 11" stroke="${blue}" stroke-width="1" opacity="0.7"/>
${dot(-7.3, 7.3, 2, mint)}
<path d="M -7.3 7.3 L 0 0 L 7.3 -7.3 M 0 0 L 7.3 0" stroke="${orange}" stroke-width="1.5"/>
${dot(7.3, -7.3, 2, orange)}
${dot(7.3, 0, 2, orange)}`;

export const safeRlSoftLtlIcon = `
<path d="M 0 -12 L 10 -8 V 1 C 10 7 5 11 0 13 C -5 11 -10 7 -10 1 V -8 Z" stroke="${blue}"/>
<path d="M 0 -5 A 5 5 0 1 0 5 0 M 2.8 1.8 L 5 -0.5 L 7.2 1.8" stroke="${orange}"/>`;

export const mlpDecompilationIcon = `
${codeBrackets(blue)}
<path d="M -3 -4 L 3 0 L -3 4" stroke="${orange}" stroke-width="1.5"/>
${dot(-3, -4, 2, mint)}
${dot(-3, 4, 2, mint)}
${dot(3, 0, 2, mint)}`;

export const attentionLayernormDecompilationIcon = `
<path d="M 0 -9 L -9 8 M 0 -9 L 0 8 M 0 -9 L 9 8" stroke="${orange}" stroke-width="1.5"/>
${dot(0, -9, 3, mint)}
${dot(-9, 8, 2.5, blue)}
${dot(0, 8, 2.5, blue)}
${dot(9, 8, 2.5, blue)}`;

export const tokenStreamEnvironmentIcon = `
<rect x="-13" y="-8" width="7" height="8" rx="1.5" stroke="${blue}"/>
<rect x="-3.5" y="-8" width="7" height="8" rx="1.5" stroke="${blue}"/>
<rect x="6" y="-8" width="7" height="8" rx="1.5" stroke="${orange}"/>
<path d="M -12 9 H 11 M 7 5.5 L 11 9 L 7 12.5" stroke="${mint}"/>`;

export const trustedModelApprovalIcon = `
<circle cx="0" cy="0" r="11" stroke="${blue}"/>
<path d="M -5.5 0.5 L -1.5 4.5 L 6 -4" stroke="${mint}" stroke-width="2.5"/>`;

export const largeModelDecompilationIcon = `
${codeBrackets(blue)}
${[-4, 0, 4]
  .flatMap((y) => [-4, 0, 4].map((x) => dot(x, y, 1.4, x === 0 && y === 0 ? orange : mint)))
  .join("\n")}`;

export const staticallyAlignedLlmIcon = `
<circle cx="0" cy="0" r="12" stroke="${blue}"/>
<circle cx="0" cy="0" r="7" stroke="${mint}"/>
${dot(0, 0, 2.5, orange)}
<path d="M 0 -14 V -9 M 0 9 V 14 M -14 0 H -9 M 9 0 H 14" stroke="${blue}"/>`;

export const safeSuccessorProgramIcon = `
<rect x="-12" y="-12" width="24" height="24" rx="3" stroke="${blue}"/>
<rect x="-7" y="-7" width="14" height="14" rx="2" stroke="${orange}"/>
<rect x="-2.5" y="-2.5" width="5" height="5" rx="1" fill="${mint}" stroke="none"/>`;
