## 4. Scaling system

Everything inside a slide is drawn on one 1440 × 900 design frame. One unit, --u, is set on the root element by script: u = min(viewportWidth / 1440, viewportHeight / 900). The frame is 1440u wide and 900u tall and centred in the viewport (left = 50% − 720u, top = 50% − 450u + fy, where fy is 0 on desktop). The backdrop colour fills the whole viewport outside the frame, so fitting rather than covering never shows an edge.

The nav and bottom controls do not use --u. They use their own unit, --n = clamp(0.5px, min(100vw / 1440, 100vh / 900), 1.3px), and are pinned to the viewport edges.
