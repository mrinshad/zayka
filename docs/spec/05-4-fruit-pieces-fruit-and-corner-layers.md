### 5.4 Fruit pieces (fruit and corner layers)

Each slide has seven pieces: five sharp mid-size ones in the fruit layer and two large blurred ones in the corner layer (filter blur 9u). The columns are the sheet item, left x, top y, width in design px, base rotation in degrees, and whether the outer element is mirrored with scaleX(−1).

Berry:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| blueberry, top-left | 2 | 383 | 178 | 104 | 0 | no | fruit |
| blackberry, upper right of the bottle | 3 | 960 | 232 | 118 | 0 | no | fruit |
| raspberry, mid-left | 1 | 295 | 478 | 129 | −8 | no | fruit |
| raspberry, far right | 1 | 1247 | 455 | 123 | 15 | no | fruit |
| blueberry, lower right | 2 | 968 | 590 | 110 | 30 | no | fruit |
| raspberry, blurred, bottom-left corner | 1 | −15 | 590 | 255 | 0 | no | corner |
| blackberry, blurred, top-right corner | 3 | 1282 | 40 | 200 | 0 | no | corner |

Kiwi:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| wedge, top-left | 2 | 376 | 170 | 144 | −150 | yes | fruit |
| round slice, upper right | 3 | 960 | 228 | 152 | 0 | no | fruit |
| round half, mid-left | 1 | 303 | 460 | 168 | 0 | no | fruit |
| wedge, far right | 2 | 1187 | 462 | 148 | −25 | no | fruit |
| wedge, lower right | 2 | 946 | 606 | 150 | 10 | yes | fruit |
| round half, blurred, bottom-left corner | 1 | −10 | 575 | 260 | 0 | no | corner |
| round slice, blurred, top-right corner | 3 | 1285 | 30 | 200 | 0 | no | corner |

Banana:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| angled coin, top-left | 1 | 387 | 147 | 123 | 0 | no | fruit |
| chunk, upper right | 2 | 970 | 223 | 136 | −10 | yes | fruit |
| face-on coin, mid-left | 3 | 298 | 483 | 132 | 15 | no | fruit |
| chunk, far right | 2 | 1245 | 462 | 150 | 20 | no | fruit |
| face-on coin, lower right | 3 | 950 | 582 | 130 | −12 | no | fruit |
| face-on coin, blurred, bottom-left corner | 3 | 0 | 585 | 235 | 0 | no | corner |
| angled coin, blurred, top-right corner | 1 | 1280 | 30 | 190 | 0 | no | corner |

Strawberry:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| whole, top-left | 1 | 372 | 142 | 128 | 0 | no | fruit |
| half, upper right | 2 | 955 | 225 | 117 | 20 | no | fruit |
| tilted whole, mid-left | 3 | 290 | 455 | 140 | −10 | no | fruit |
| tilted whole, far right | 3 | 1250 | 432 | 135 | 15 | no | fruit |
| half, lower right | 2 | 962 | 558 | 146 | −15 | no | fruit |
| whole, blurred, bottom-left corner | 1 | −10 | 555 | 245 | 0 | no | corner |
| whole, blurred, top-right corner | 1 | 1285 | 35 | 200 | 20 | no | corner |

Each piece is an outer element (position, size, optional mirror) that holds an inner element, which carries the background crop and the idle bob animation. The base rotation is applied inside the bob, so the mirror and the rotation never fight.
