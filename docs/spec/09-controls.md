## 9. Controls

- **Autoplay:** every 2600 ms, if the page is visible and no one has interacted in the last 6 s, go to the next flavour (forward).
- **Tabs:** go to that flavour.
- **Arrows:** previous and next.
- **Keyboard:** ArrowLeft and ArrowRight do the same as the arrows.
- **Swipe and drag:** on pointerdown over the stage, record x and y. On pointerup anywhere, if the horizontal distance is over 45 px and larger than the vertical distance, a swipe left goes forward and a swipe right goes back.
- Every user action pauses autoplay for 6 s.
