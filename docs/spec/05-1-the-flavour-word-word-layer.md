### 5.1 The flavour word (word layer)

The word is centred horizontally across the 1440-wide frame, set in Poppins 700 with line-height 1, white-space nowrap and pure white. Its size is computed by script:

- Default size is 445 design px with letter-spacing 0.005em. At that size the cap height is 0.698 × 445 ≈ 311 px.
- If the word's ink width at 445 px would exceed 1330 design px, letter-spacing changes to −0.035em and the size becomes the largest that makes the ink width 1400 design px (capped at 445). Ink width is measured with a canvas measureText of the word in 700-weight Poppins at 100 px, using actualBoundingBoxLeft + actualBoundingBoxRight.
- Vertical placement keeps every word centred on the same cap line: baseline = 403.5 + 0.698 × F / 2, and the element's top = baseline − 0.85 × F (0.85em is Poppins' baseline offset at line-height 1).
- At 1440 × 900 this gives Berry and Kiwi at 445 px (box top 181), Banana at about 372 px (box top 217) and Strawberry at about 257 px (box top 275).
