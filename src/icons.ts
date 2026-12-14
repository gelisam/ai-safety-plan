// Icon artwork for the plan map, drawn in a 28x28 box centred on the origin.
// The enclosing <g> in the template sets fill="none", round caps and a 2px stroke.
export const blue = "#60a5fa";
export const orange = "#f97316";
export const mint = "#10b981";

export const dot = (cx: number, cy: number, r: number, color: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="none"/>`;

export const codeBrackets = (color: string): string =>
  `<path d="M -7 -7 L -13 0 L -7 7 M 7 -7 L 13 0 L 7 7" stroke="${color}"/>`;

