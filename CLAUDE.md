@AGENTS.md

# Zayka — project map

Next.js 16 app whose `/` page is a single hero slider: a faithful port of the Blendy smoothie slider, re-skinned for the Zayka spice brand.

Read the smallest thing that answers the question:
- Spec (Blendy, chunked by section): `docs/spec/README.md` → open only the needed chunk. Do not read `blendy.txt` whole.
- Zayka-specific decisions and deviations: `docs/zayka-decisions.md`.
- Code: `src/components/zayka-slider/`
  - `engine.ts` — vanilla slider (scaling, word fit, 970ms wipe, intro, autoplay, input)
  - `assets.ts` — image sheets, crop boxes, `cropStyle`
  - `layouts.ts` — Blendy piece layouts + `place()`
  - `products.ts` — the nine products, pouch placement, floor shadows
  - `zayka-slider.tsx` — markup; `zayka-slider.css` — styles/tokens
- Images: never open `public/images/**` to "look" unless the task is visual; filenames and `docs/zayka-decisions.md` describe them.

Conventions: keep Blendy mechanics exact (timings, curve, parallax factors); no animation libraries; design units `--u` (scene) and `--n` (UI).

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
