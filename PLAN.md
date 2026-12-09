# Statically Aligned: website plan

Vocabulary is defined in [GLOSSARY.md](GLOSSARY.md).

## Purpose

- Show a plan for proving AI models safe under all inputs by statically analyzing their weights, and show which parts of the plan are already done.
- Audience: funders and AI safety researchers, who reach the site from a proposal or a conference conversation. The site never mentions funding.
- Framed as a research program by Samuel Gélineau, not as an organization (none exists yet). No team page.
- Headline claim is "safe under all inputs", not "aligned". The page says that "safe" for the top experiments is delegated to an LLM's common-sense understanding.
- Evals and control get one respectful paragraph: complementary, but they give no guarantee against a situationally aware or more capable model.
- Name "Statically Aligned" is a placeholder in one config value. The domain is not bought yet.
- Links: blog https://gelisam.com, YouTube https://www.youtube.com/@haskell_cat, Twitter https://twitter.com/haskell_cat, GitHub https://github.com/gelisam.

## Plan map

- A 2D coordinate space; many positions are empty.
- x: model complexity, left to right:
  1. dynamic-programming model (no neural network)
  2. handcrafted MLPs
  3. trained MLPs
  4. models with attention and layer norms
  5. GridWorld agents
  6. language models
  7. large models
- y: safety property complexity, bottom to top:
  1. range analysis
  2. piecewise-linear decomposition
  3. temporal-logic experiments
  4. decompilation
  5. trusted model
- Completed experiments are bottom-left and the ultimate goal is top-right.
- Completed experiments have a coloured icon; planned ones are the same drawing desaturated.
- Positions live in per-experiment metadata, so they are easy to tweak.

| # | Experiment | x | y | Status |
|---|---|---|---|---|
| A | Parity Bot | trained MLPs | range analysis | done |
| B | Sandbagging | handcrafted MLPs | range analysis | done |
| 1 | Parity Bot variant using piecewise-linear decomposition | trained MLPs | piecewise-linear | planned |
| 2 | Non-deterministic GridWorld, dynamic programming, temporal-logic predicate | dynamic programming | temporal logic | planned |
| 3 | Safe RL via soft LTL (differentiable verifier) | GridWorld agents | temporal logic | planned |
| 4 | LLM decompiles MLP weights to code, sleeper-agent check | handcrafted MLPs | decompilation | planned |
| 5 | Decompilation with attention and layer norms | attention and layer norm | decompilation | planned |
| 6 | Token-stream environment instead of GridWorld | language models | temporal logic | planned |
| 7 | Trusted-model-would-approve property, simplified setting | GridWorld agents | trusted model | planned |
| 8 | Decompilation at scale (the only technique that might scale) | large models | decompilation | planned |
| 9 | Everything together: a statically aligned LLM | large models | trusted model | planned |
| 10 | Program builds its successor; types guarantee all descendants are safe (inspired by Pfenning-Davies box modal type theory) | dynamic programming (no model) | trusted model (near top) | planned |

Existing material:

- Parity Bot: demo https://gelisam.com/parity-bot, source https://github.com/gelisam/ai-safety-via-static-analysis
- Sandbagging: demo https://gelisam.com/sandbagging, source https://github.com/gelisam/sandbagging-detection-via-static-analysis, 5-minute explainer https://www.youtube.com/watch?v=NX2QQ_B7p3s (linked, not embedded), report https://docs.google.com/document/d/1VjGwa7gToD1aTE4DCm5fRk-bBOgFHah0eRXasvI_iOo, contest entry https://apartresearch.com/sprints/projects/sandbagging-detection-via-static-analysis-87ip (Apart Research hackathon)
- Experiment 3: rejected UK AISI Challenge Fund proposal https://gelisam.com/safe-rl-via-ltl, labelled "proposal (not funded)"

## Interaction

- Hovering an icon shows a popup with a teaser. Clicking pins it open until closed manually (close button or Escape).
- Tab and Shift-Tab move to the next and previous icon and show its popup. Enter goes to the experiment's page, if it has one. On touch devices a tap opens the popup.
- Only experiments A, B and 3 get a dedicated page at first; the others stay popup-only. Pages have an illustration, a plain-language explanation, a "what's verified and what isn't" section and links.
- Planned experiments say "not started" and describe the idea, with no fake results.

## Animation

- D3 with SVG for drawing; GSAP with one timeline per experiment, so every part moves on a single clock and loops cleanly.
- If `prefers-reduced-motion` is set, animation is off and frame 0 is shown as a static image.
- Without JavaScript, the page lists all popup texts in order: property complexity first, model complexity as tie-breaker. Completed experiments come first and the combined goal (9) comes last.
- No analytics, cookies or third-party requests. D3 and GSAP are copied into the output, not loaded from a CDN. The YouTube video is only linked.

## Tooling

- Plain TypeScript build script using `esbuild` for bundling; no Astro, no Vite and no client-side router.
- Each experiment is one TypeScript module exporting metadata (title, status, position, popup text, links, optional page text) and a function that draws its animation.
- The build pre-renders `index.html` and one `<experiment>/index.html` per experiment, plus the no-JavaScript text list, from that metadata.
- All paths are relative, so the output works from `localhost:8000`, `gelisam.com/statically-aligned/` and a future domain root.
- Output goes to `dist/`. A `deploy` script (`scp` to `$(pitchblack-html)/statically-aligned/`) is left for the user to fill in.

## Commits

Small commits, one line each:

1. [x] Implement a typescript hello world where `npm ci` installs dependencies and `npm run build` builds `dist/index.html`. Add `.gitignore` for `node_modules` and `dist`.
2. [x] Add experiment metadata type
3. [x] Add metadata modules for all experiments. Link to the resulting html pages from `index.html`, just a basic list for now.
4. [x] Add build script copying D3 and GSAP into dist, and add a test animation to `index.html`
5. [ ] Add serve script for localhost:8000
6. [ ] Add site config with the placeholder name
7. [ ] Render the plan map axes
8. [ ] Place experiment icons by metadata
9. [ ] Style completed and planned icons
10. [ ] Add hover popups
11. [ ] Pin popups on click
12. [ ] Add Tab, Shift-Tab and Enter navigation
13. [ ] Support tap on touch devices
14. [ ] Pre-render the no-JavaScript text list
15. [ ] Add GSAP timeline helper
16. [ ] Animate Parity Bot icon
17. [ ] Animate Sandbagging icon
18. [ ] Honor prefers-reduced-motion with frame 0
19. [ ] Pre-render experiment pages
20. [ ] Write the Parity Bot page
21. [ ] Write the Sandbagging page
22. [ ] Write the Safe RL page with proposal link
23. [ ] Add the evals and control paragraph
24. [ ] Add about section and social links
25. [ ] Add deploy script stub
26. [ ] Add README with build and deploy instructions

Later iterations: more icon artwork and the remaining pages.
