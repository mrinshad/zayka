# Zayka adaptation — decisions

Zayka is a brand/content adaptation of the Blendy slider (spec chunks in `docs/spec/`). Mechanics stay exact; only brand, products, imagery change.

## Brand
- Tagline: AUTHENTIC ARABIAN TASTE (lives in the logo image `public/images/logo.png`; never retype the logo).
- Backdrop: one warm radial glow on every slide — saffron `#f8a843` → amber `#ee8a26` → ember `#cf5a17`, plus baked SVG grain. No per-slide colour change.
- Text white; Poppins 500/600/700 self-hosted in `public/fonts/`.

## Products (slide order)
Alfaham, Fish, Kabab, Madhooth, Mandhi, Shawarma, Shawaya, Tikka, Chicken Fry. Giant word and tab = short name; `aria-label` = full "… Masala".

## Ingredients
- Arabian (Alfaham, Madhooth, Mandhi, Shawarma, Shawaya): cardamom, cinnamon, clove, peppercorn, bay leaf, star anise — cropped from the cluster photos.
- Fish, Kabab, Tikka, Chicken Fry: dried chilli, curry leaves, garlic (clove/bulb), lemon half — sourced from Wikimedia, see `public/images/CREDITS.md` (CC BY needs on-site attribution).
- Each product reuses one of Blendy's four fruit layouts (berry/kiwi/banana/strawberry) in rotation; pieces keep the original fruit's centre and area.

## Deliberate deviations from the Blendy spec
- Tabs 17n / gap 30n (nine tabs); mobile tabs wrap to two rows at 14px; frame `--fy` grows only if tabs would hit the pouch.
- Logo image 70n tall; account links 17n.
- Floor shadows tinted warm; pouch shadow widened to 400; pouch + sharp pieces get drop shadows.
- SHOP NOW is an outlined pill; arrows in thin rings; inactive tabs at 0.74 opacity.
- An edge shadow (`[data-edge]`) rides the wipe's clip edge so the cover reads on a shared backdrop.

## Assets pipeline
Originals in `public/images/` are untouched. The slider loads WebP derivatives from `public/images/web/`; spice sheets there are cleaned to only the pieces in use. Crop boxes live in `assets.ts`.
