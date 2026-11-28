## 10. Tablet and mobile

The mobile layout applies when the viewport is 820 px wide or less, or taller than it is wide.

- **Scene scale:** u = min(width / 640, (height − 200) / 620), and the frame is nudged 8 px down. This shows the central part of the design frame: the bottle, the inner fruit and the word. The two blurred corner pieces fall outside the view.
- **Word on mobile:** the word fits 92% of the visible frame width (visible width = min(1440, viewportWidth / u) × 0.92), with the same long-word letter-spacing rule. It stays centred on the same cap line, behind the bottle.
- **UI on mobile:** --n becomes 1px.
  - The header sits 20 px from each side and 16 px from the top, 40 px tall.
  - The logo is 34 px.
  - Cart and Register are 15 px with a 10 px gap.
  - The tabs move to a second row, top 52 px, centred, with a 22 px gap at 15 px.
  - SHOP NOW is 15 px, 22 px from the bottom.
  - The arrows are 48 px buttons with 24 px icons, 12 px from the bottom and 8 px from the sides.
- Short landscape phones (for example 844 × 390) keep the desktop layout. The fit-to-height scale keeps the whole composition visible, and --n bottoms out at 0.5px.
- Nothing scrolls sideways at any size, and every control stays visible and tappable.
