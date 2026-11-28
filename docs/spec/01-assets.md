## 1. Assets

All product imagery comes from four transparent PNG "cut-out sheets", one per flavour. Each sheet is 2048 × 2048 px with transparency, laid out as an invisible 2 × 2 grid: the top-left cell holds the bottle (with its two green leaves attached), and the other three cells hold three different fruit pieces. Load each sheet through the images.higgs.ai proxy as WebP. The exact URL form is `https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=` followed by the URL-encoded original link.

| Flavour | Original sheet URL (transparent PNG, 2048 × 2048) |
|---|---|
| Berry | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png |
| Kiwi | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png |
| Banana | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png |
| Strawberry | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png |

So, for example, the Berry sheet is loaded from https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png, and the other three follow the same pattern with their own file names.

Never slice the sheets into separate files. Every bottle and fruit piece is a CSS background crop of its sheet. These are the exact item boxes inside each sheet, as [x, y, width, height] in sheet pixels:

| Sheet | Item 0: bottle with leaves | Item 1 | Item 2 | Item 3 |
|---|---|---|---|---|
| Berry | 233, 60, 598, 917 | raspberry: 1209, 272, 569, 573 | blueberry: 265, 1230, 579, 572 | blackberry: 1192, 1192, 626, 641 |
| Kiwi | 217, 90, 610, 874 | kiwi round half: 1204, 257, 619, 601 | kiwi wedge: 250, 1197, 619, 522 | kiwi round slice: 1200, 1186, 633, 650 |
| Banana | 194, 76, 579, 873 | banana coin, angled: 1205, 228, 596, 597 | peeled banana chunk: 230, 1181, 624, 648 | banana coin, face-on: 1193, 1182, 646, 659 |
| Strawberry | 226, 88, 594, 887 | whole strawberry: 1190, 216, 561, 653 | strawberry half: 257, 1168, 604, 662 | whole strawberry, tilted: 1240, 1169, 632, 686 |

How to crop: to show item [bx, by, bw, bh] at a target width W (design px), use the scale s = W / bw. The element is W wide and bh × s tall. Its background-size is (2048 × s) by (2048 × s), and its background-position is (−bx × s, −by × s), with background-repeat no-repeat.
