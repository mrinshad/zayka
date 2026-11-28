# Graph Report - zayka  (2026-11-28)

## Corpus Check
- 38 files · ~8,595 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .css 2)

## Summary
- 189 nodes · 221 edges · 29 communities (9 shown, 20 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `621b513b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- products.ts
- package.json
- components.json
- dependencies
- compilerOptions
- engine.ts
- layout.tsx
- Zayka adaptation — decisions
- README.md
- AGENTS.md
- 00-overview.md
- 01-assets.md
- 02-fonts.md
- 03-head-and-colour-tokens.md
- 04-scaling-system.md
- 05-1-the-flavour-word-word-layer.md
- 05-2-floor-shadows-shadow-layer.md
- 05-3-bottle-bottle-layer.md
- 05-4-fruit-pieces-fruit-and-corner-layers.md
- 05-5-nav-fixed-ui-n-units.md
- 05-6-bottom-controls-fixed-ui.md
- 05-dom-and-desktop-measurements.md
- 06-idle-motion.md
- 07-flavour-change-measured-from-the-referen.md
- 08-opening-sequence.md
- 09-controls.md
- 10-tablet-and-mobile.md
- 11-reduced-motion.md
- 12-acceptance-checklist.md

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `initSlider()` - 9 edges
3. `go()` - 7 edges
4. `ZaykaSlider()` - 7 edges
5. `aliases` - 6 edges
6. `tailwind` - 6 edges
7. `Zayka adaptation — decisions` - 6 edges
8. `cropStyle()` - 5 edges
9. `scripts` - 5 edges
10. `PieceEl()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Zayka — project map` --references--> `cropStyle()`  [INFERRED]
  CLAUDE.md → src/components/zayka-slider/assets.ts
- `Zayka — project map` --references--> `place()`  [INFERRED]
  CLAUDE.md → src/components/zayka-slider/layouts.ts
- `ZaykaSlider()` --calls--> `initSlider()`  [EXTRACTED]
  src/components/zayka-slider/zayka-slider.tsx → src/components/zayka-slider/engine.ts
- `Home()` --calls--> `ZaykaSlider()`  [EXTRACTED]
  src/app/page.tsx → src/components/zayka-slider/zayka-slider.tsx
- `PieceEl()` --calls--> `cropStyle()`  [EXTRACTED]
  src/components/zayka-slider/zayka-slider.tsx → src/components/zayka-slider/assets.ts

## Import Cycles
- None detected.

## Communities (29 total, 20 thin omitted)

### Community 0 - "products.ts"
Cohesion: 0.14
Nodes (21): graphify, Zayka — project map, Home(), Box, Crop, cropStyle(), P, S (+13 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (21): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+13 more)

### Community 2 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 3 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, lucide-react@^1.83.0, react@19.3.0, react-dom@19.3.0, shadcn@^4.23.1 (+11 more)

### Community 4 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "engine.ts"
Cohesion: 0.21
Nodes (14): clamp01(), cover(), COVER_C, COVER_T, easeOutQuad(), FACTOR, initSlider(), frameWidth() (+6 more)

### Community 6 - "layout.tsx"
Cohesion: 0.22
Nodes (5): nextConfig, next@16.4.6, next, metadata, viewport

### Community 7 - "Zayka adaptation — decisions"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 8 - "README.md"
Cohesion: 0.29
Nodes (6): Assets pipeline, Brand, Deliberate deviations from the Blendy spec, Ingredients, Products (slide order), Zayka adaptation — decisions

## Knowledge Gaps
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `dependencies` to `products.ts`, `package.json`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `products.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13756613756613756 - nodes in this community are weakly interconnected._
- **Why does `next` connect `layout.tsx` to `package.json`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `initSlider()` connect `engine.ts` to `products.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `components.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10952380952380952 - nodes in this community are weakly interconnected._