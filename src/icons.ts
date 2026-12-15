// Icon artwork for the plan map, drawn in a 28x28 box centred on the origin.
// The enclosing <g> in the template sets fill="none", round caps and a 2px stroke.
export const light = "#93c5fd";
export const dark = "#3b82f6";
export const ink = "#0b0f17";

export const dot = (cx: number, cy: number, r: number, color: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="none"/>`;

export const place = (art: string, x: number, y: number, scale: number): string =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;

export const withCodeBrackets = (art: string, scale = 0.8): string => `
<path d="M -12 -5 L -15.5 0 L -12 5 M 12 -5 L 15.5 0 L 12 5" stroke="${dark}"/>
${place(art, 0, 0, scale)}`;

// Pairs a leading ∀ with a second symbol that is about 20 units wide before scaling.
export const withForall = (art: string, scale: number): string => `
<g transform="translate(-1.5 0)">
<path d="M -13 -4 L -10 4 L -7 -4 M -12 -1.3 H -8" stroke="${light}" stroke-width="1"/>
</g>
${place(art, 3.5, 0, scale)}`;

const mlpEdges = [-9, 0, 9]
  .flatMap((y1) => [-4.5, 4.5].map((y2) => `M -8 ${y1} L 8 ${y2}`))
  .join(" ");

// Three input neurons fully connected to two output neurons.
export const mlp = `
<path d="${mlpEdges}" stroke="${dark}" stroke-width="1"/>
${[-9, 0, 9].map((y) => dot(-8, y, 2, light)).join("\n")}
${[-4.5, 4.5].map((y) => dot(8, y, 2, light)).join("\n")}`;

export const grid = `
<rect x="-11" y="-11" width="22" height="22" stroke="${dark}" stroke-width="1"/>
<path d="M -3.67 -11 V 11 M 3.67 -11 V 11 M -11 -3.67 H 11 M -11 3.67 H 11" stroke="${dark}" stroke-width="1"/>
<path d="M -7.3 7.3 H 7.3 V 0 M 5.5 1.8 L 7.3 0 L 9.1 1.8" stroke="${light}" stroke-width="1.5"/>
${dot(-7.3, 7.3, 2, light)}
<rect x="-3.25" y="-3.25" width="6.5" height="6.5" rx="1" fill="${light}" stroke="none"/>
<rect x="-3.25" y="-10.55" width="6.5" height="6.5" rx="1" fill="${light}" stroke="none"/>`;

export const eye = `
${place(
  `<path d="M -12 0 Q 0 13 12 0" stroke="${dark}" stroke-width="1.8"/>
<path d="M -12 0 Q 0 -13 12 0" stroke="${dark}" stroke-width="3"/>
<path d="M -8.4 -3.3 L -11.4 -6.3 M -4.8 -5.5 L -6.3 -9.5 M 0 -6.5 V -10.5 M 4.8 -5.5 L 6.3 -9.5 M 8.4 -3.3 L 11.4 -6.3" stroke="${dark}" stroke-width="1.6"/>
<circle cx="0" cy="0" r="5" fill="${light}" stroke="none"/>
${dot(0, 0, 2.4, ink)}
${dot(-1.2, -1.2, 0.9, light)}`,
  0,
  2,
  1,
)}`;

export const bot = (thickness: number, antennaHeight: number): string => `
<g stroke-width="${thickness}">
<rect x="-10" y="-6" width="20" height="17" rx="4" stroke="${dark}"/>
<path d="M 0 -6 V -${antennaHeight-1}" stroke="${dark}"/>
${dot(0, -antennaHeight, thickness, light)}
${dot(-4, 2, 2, light)}
${dot(4, 2, 2, light)}
</g>`;

// A tiny bot, too small for a face, next to a big one.
export const successorBots = `
${place(bot(3, 14), -9, 3.85, 0.35)}
${place(bot(2, 12), 4.5, 0, 0.75)}`;

