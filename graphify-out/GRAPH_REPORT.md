# Graph Report - zayka  (2026-11-28)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 139 nodes · 191 edges · 8 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `15a59105`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `initSlider()` - 9 edges
3. `ZaykaSlider()` - 7 edges
4. `go()` - 7 edges
5. `aliases` - 6 edges
6. `tailwind` - 6 edges
7. `scripts` - 5 edges
8. `cropStyle()` - 4 edges
9. `PieceEl()` - 4 edges
10. `cn` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Home()` --calls--> `ZaykaSlider()`  [EXTRACTED]
  src/app/page.tsx → src/components/zayka-slider/zayka-slider.tsx
- `ZaykaSlider()` --calls--> `initSlider()`  [EXTRACTED]
  src/components/zayka-slider/zayka-slider.tsx → src/components/zayka-slider/engine.ts
- `pouch()` --calls--> `Sheet`  [EXTRACTED]
  src/components/zayka-slider/products.ts → src/components/zayka-slider/assets.ts
- `PieceEl()` --calls--> `cropStyle()`  [EXTRACTED]
  src/components/zayka-slider/zayka-slider.tsx → src/components/zayka-slider/assets.ts
- `ZaykaSlider()` --calls--> `cropStyle()`  [EXTRACTED]
  src/components/zayka-slider/zayka-slider.tsx → src/components/zayka-slider/assets.ts

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.16
Nodes (19): Home(), Box, Crop, cropStyle(), P, S, SCALE, Sheet (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (21): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/node@^20, @types/react@^19 (+13 more)

### Community 2 - "Community 2"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 3 - "Community 3"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, lucide-react@^1.83.0, react@19.3.0, react-dom@19.3.0, shadcn@^4.23.1 (+11 more)

### Community 4 - "Community 4"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "Community 5"
Cohesion: 0.21
Nodes (14): clamp01(), cover(), COVER_C, COVER_T, easeOutQuad(), FACTOR, initSlider(), frameWidth() (+6 more)

### Community 6 - "Community 6"
Cohesion: 0.22
Nodes (5): nextConfig, next@16.4.6, next, metadata, viewport

### Community 7 - "Community 7"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Community 3` to `Community 0`, `Community 1`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Community 6` to `Community 1`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `initSlider()` connect `Community 5` to `Community 0`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.10952380952380952 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._