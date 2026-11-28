## 8. Opening sequence

Once document.fonts.ready resolves, the word and the slide layers are laid out again. Then:

| Element | Animation | Delay | Duration | Easing |
|---|---|---|---|---|
| Berry word layer | translateX from +0.40 × frame width to 0 | 0 | 900 ms | cubic-bezier(0.22, 0.8, 0.3, 1) |
| Berry shadow layer | from +0.30 × frame width to 0 | 0 | 900 ms | same |
| Berry bottle layer | from +0.15 × frame width to 0 | 0 | 900 ms | same |
| Berry fruit layer | from +0.55 × frame width to 0 | 0 | 900 ms | same |
| Berry corner layer | from +0.75 × frame width to 0 | 0 | 900 ms | same |
| Logo | opacity 0 → 1 and translate 0 14px → 0 | 250 ms | 1000 ms | same |
| Tabs | the same rise | 330 ms | 1000 ms | same |
| Cart / Register | the same rise | 410 ms | 1000 ms | same |
| Previous arrow | the same rise | 490 ms | 1000 ms | same |
| SHOP NOW | the same rise | 570 ms | 1000 ms | same |
| Next arrow | the same rise | 650 ms | 1000 ms | same |

Use the separate `translate` property for the UI rise, not transform, so the centring transforms on the tabs and SHOP NOW are untouched. Add a 3 s failsafe that finishes any reveal still pending and removes the hidden state.
