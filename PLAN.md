## Animation

- D3 with SVG for drawing; GSAP with one timeline per experiment, so every part moves on a single clock and loops cleanly.
- If `prefers-reduced-motion` is set, animation is off and frame 0 is shown as a static image.
- Without JavaScript, the page lists all popup texts in order: property complexity first, model complexity as tie-breaker. Completed experiments come first and the combined goal (9) comes last.
- No analytics, cookies or third-party requests. D3 and GSAP are copied into the output, not loaded from a CDN. The YouTube video is only linked.

## Tooling

- TypeScript. Prefer lightweight libraries, don't reinvent the wheel.
- Each experiment is one TypeScript module exporting metadata (title, status, position, popup text, links, optional page text) and a function that draws its animation.
- The build pre-renders `index.html` and one `<experiment>/index.html` per experiment, plus the no-JavaScript text list, from that metadata.
- All paths are relative, so the output works from `localhost:8000`, `gelisam.com/statically-aligned/` and a future domain root.
- Output goes to `dist/`. A `deploy` script (`scp` to `$(pitchblack-html)/statically-aligned/`) is left for the user to fill in.

## Commits

Small commits, one line each:

TODO
