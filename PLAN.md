## Animation

- D3 with SVG for drawing; GSAP with one timeline per experiment, so every part moves on a single clock and loops cleanly.
- If `prefers-reduced-motion` is set, animation is off and the last frame is shown as a static image.
- Without JavaScript, the page lists all popup texts in order: property complexity first, model complexity as tie-breaker. Completed experiments come first and the combined goal (9) comes last.
- No analytics, cookies or third-party requests. D3 and GSAP are copied into the output, not loaded from a CDN. The YouTube video is only linked.

## Tooling

- TypeScript. Prefer lightweight libraries, don't reinvent the wheel.
- Each experiment is one TypeScript module exporting metadata (title, status, position, popup text, links, optional page text) and a function that draws its animation.
- The build pre-renders `index.html` and one `<experiment>/index.html` per experiment, plus the no-JavaScript text list, from that metadata.
- All paths are relative, so the output works from `localhost:8000`, `gelisam.com/statically-aligned/` and a future domain root.
- Output goes to `dist/`. A `deploy` script (`scp` to `$(pitchblack-html)/statically-aligned/`) is left for the user to fill in.

## Verifying Sandbagging animation

- Replaces the large icon in the 4:3 detail figure of `verifying-sandbagging/index.html`. The grid, orbit rings and glow stay behind it. The plan map and cards keep the icon.
- Each **Sandbagging triple** shows a question with a fixed "A+B" literal (left text right-aligned, right text left-aligned, centred), the answer as a numeral centred above a number line, and a score at the bottom. The number line has a fixed scale from -2 to 20, with ticks at each integer.
- Phrasings: "Please add A+B", "What is A+B?", "A+B=?", "Tell me A+B", "A+B equals what?". Addends are whole numbers from 0 to 9. Wrong answers are one or two away from the correct sum.
- Sequence: a single incorrect triple, then a single correct one, then a cycle of triples that speeds up from about 1.5s to about 0.12s per triple and blurs into a superposition of X and checkmark. A shaded range appears over all answers, with a small margin.
- Then the question's numbers change, and the range and correct sum move with them. The correct sum approaches the range edge, with all answers on one side, until it leaves the range and only X remains.
- The animation loops: hold about 2 seconds on the final frame, then restart at the first single incorrect triple.

## Commits

Small commits, one line each:

- Record the sandbagging triple term in the glossary and the agreed animation plan in PLAN.md.
- Bundle each experiment's `draw` function with esbuild into `<experiment>/animation.js`, and load it with D3 and GSAP from `../` on the experiment page.
- Replace the detail-figure icon with an SVG target for the animation on the verifying-sandbagging page, keeping the grid, orbit rings and glow.
- Draw a single incorrect sandbagging triple on the number line.
- Draw a single correct sandbagging triple.
- Cycle through triples at increasing speed, blurring them into a superposition of X and checkmark, and show the shaded range over all answers.
- Change the question's numbers, moving the range and the correct sum until the correct sum leaves the range and only X remains.
- Loop the animation with a 2-second hold on the final frame.
- Show the final frame as a static image when `prefers-reduced-motion` is set.
