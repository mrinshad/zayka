### 5.5 Nav (fixed UI, --n units)

The UI layer is fixed at inset 0 with z-index 10 and pointer-events none. Only links and buttons take pointer events, and they have no background, no border, white text and an inherited font.

- **Header row:** from 50n to the left and right edges, 26n from the top, 50n tall, flex with items centred vertically.
- **Logo:** "Blendy" in Baloo 2 800 at 51n, letter-spacing −0.02em, line-height 1, linking to #. At 1440 wide it measures about 156 × 51 px at x 50, y 26.
- **Flavour tabs:** absolutely centred in the header (left 50%, translateX −50%), flex with gap 88n, in Poppins 500 at 21n. The buttons read Berry, Kiwi, Banana, Strawberry, each with 6n vertical padding. At 1440 wide their left edges sit at 440, 583, 713 and 884 px.
- **Underline:** one 2 px white bar with 2 px radius, absolutely positioned 2n below the tab row. It always takes the active tab's width and its offsetLeft as translateX, and moves over 0.6 s with cubic-bezier(0.65, 0, 0.35, 1) on both transform and width. The active tab gets aria-current true.
- **Account links:** pushed to the right with margin-left auto, flex with gap 22n, in Poppins 500 at 21n: "Cart", a "|" separator at 0.9 opacity, then "Register".
