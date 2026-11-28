// The nine Zayka products: pouch, giant word, ingredient set and layout.

import { P, sheet, type Box, type Crop } from "./assets";
import { LAYOUT, place, type Piece } from "./layouts";

export type Product = {
  id: string;
  /** Giant word and tab label. */
  word: string;
  /** Full product name for accessible labels. */
  name: string;
  /** The pouch: item 0, Blendy's bottle (§5.3). */
  pouch: Crop & { x: number; y: number; w: number; h: number };
  pieces: Piece[];
};

// Pouch placement: Blendy's bottles are ~570 design px tall, centred on x 720,
// standing on the bottle shadow (cy 708). The pouches keep that height.
const POUCH_H = 572;
const POUCH_Y = 136;

function pouch(name: string, box: Box): Product["pouch"] {
  const s = sheet(name, 1024, 1536);
  const h = POUCH_H;
  const w = Math.round((box[2] / box[3]) * h);
  return { sheet: s, box, x: 720 - w / 2, y: POUCH_Y, w, h };
}

export const PRODUCTS: Product[] = [
  {
    id: "alfaham",
    word: "Alfaham",
    name: "Alfaham Masala",
    pouch: pouch("pouch-alfaham", [21, 12, 983, 1513]),
    pieces: place(LAYOUT.berry, { 1: P.cardamomFlat, 2: P.pepperCorn, 3: P.cloveTall }),
  },
  {
    id: "fish",
    word: "Fish",
    name: "Fish Masala",
    pouch: pouch("pouch-fish", [15, 10, 992, 1510]),
    pieces: place(LAYOUT.kiwi, { 1: P.lemon, 2: P.curry, 3: P.chilli }),
  },
  {
    id: "kabab",
    word: "Kabab",
    name: "Kabab Masala",
    pouch: pouch("pouch-kabab", [14, 8, 993, 1515]),
    pieces: place(LAYOUT.banana, { 1: P.garlicClove, 2: P.chilli, 3: P.garlicBulb }),
  },
  {
    id: "madhooth",
    word: "Madhooth",
    name: "Madhooth Masala",
    pouch: pouch("pouch-madhooth", [14, 13, 992, 1510]),
    pieces: place(LAYOUT.strawberry, { 1: P.cardamomTall, 2: P.cinnamonTilt, 3: P.bayTall }),
  },
  {
    id: "mandhi",
    word: "Mandhi",
    name: "Mandhi Masala",
    pouch: pouch("pouch-mandhi", [21, 14, 977, 1506]),
    pieces: place(LAYOUT.berry, { 1: P.bayFlat, 2: P.cloveTilt, 3: P.cinnamonPair }),
  },
  {
    id: "shawarma",
    word: "Shawarma",
    name: "Shawarma Masala",
    pouch: pouch("pouch-shawarma", [22, 14, 981, 1511]),
    pieces: place(LAYOUT.kiwi, { 1: P.cinnamonLong, 2: P.cardamomTilt, 3: P.pepperCorn }),
  },
  {
    id: "shawaya",
    word: "Shawaya",
    name: "Shawaya Masala",
    pouch: pouch("pouch-shawaya", [15, 6, 993, 1524]),
    pieces: place(LAYOUT.banana, { 1: P.aniseA, 2: P.cloveBud, 3: P.cardamomLong }),
  },
  {
    id: "tikka",
    word: "Tikka",
    name: "Tikka Masala",
    pouch: pouch("pouch-tikka", [13, 9, 996, 1513]),
    pieces: place(LAYOUT.strawberry, { 1: P.chilli, 2: P.lemon, 3: P.garlicClove }),
  },
  {
    id: "chicken-fry",
    word: "Chicken Fry",
    name: "Chicken Fry Masala",
    pouch: pouch("pouch-chicken-fry", [19, 0, 986, 1529]),
    pieces: place(LAYOUT.berry, { 1: P.chilli, 2: P.garlicClove, 3: P.curry }),
  },
];

/** Floor shadows (§5.2): centre x, centre y, width, height. The bottle shadow is widened to the pouch base. */
export const SHADOWS: [number, number, number, number][] = [
  [345, 650, 170, 24],
  [720, 708, 400, 30],
  [1318, 638, 160, 22],
  [1045, 760, 150, 22],
];
