## 7. Flavour change (measured from the reference)

Only one slide is visible at rest; it has z-index 2 and the others are hidden. When changing from slide A to slide B in direction dir (+1 for next, −1 for previous):

1. Slide B becomes visible under A at z-index 1, and A stays on top at z-index 2.
2. A runs for 970 ms. At time fraction t (0 to 1), its coverage c = cover(t) comes from this measured table, with smoothstep (3k² − 2k³) between neighbouring points. The values are t → c:

| t | 0 | 0.031 | 0.134 | 0.206 | 0.278 | 0.34 | 0.412 | 0.485 | 0.546 | 0.583 | 0.62 | 0.69 | 0.79 | 0.85 | 0.93 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c | 0 | 0.006 | 0.012 | 0.023 | 0.047 | 0.07 | 0.105 | 0.158 | 0.246 | 0.55 | 0.825 | 0.9 | 0.94 | 0.956 | 0.975 | 1 |

   This gives a slow start (about half the time to cover the first quarter), a rush through the middle and a long soft settle.
3. **Covering A:** going forward, A is clipped with clip-path inset(0 c×100% 0 0), so its right edge sweeps from the right of the screen to the left. Going back, it is clipped with inset(0 0 0 c×100%) instead.
4. **A drifts away:** all five of A's layers translate on x by −dir × c × 0.14 × the frame width.
5. **B arrives with parallax:** B's layers start pushed towards the incoming side and settle to 0. The offset is dir × (1 − k) × factor × the frame width, where k = easeOutQuad of (t − 0.5) / 0.42, clamped to 0–1, and t keeps counting past 1 until k reaches 1. So B's content starts moving halfway through the sweep and lands about 0.9 s after the click. The factors make the fruit travel farther than the word: word 0.40, shadow 0.30, bottle 0.15, fruit 0.55, corner 0.75.
6. **Finish:** B becomes the current slide, every clip and transform is cleared, and the other slides are hidden. Clicks during a transition are ignored.
7. **Ordering:** next from Strawberry wraps to Berry and still plays the forward (right-to-left) direction; previous from Berry goes to Strawberry. Clicking a tab goes forward when the target is to the right of the current tab and backward when it is to the left. The underline starts moving the moment a change begins.
