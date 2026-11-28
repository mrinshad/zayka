import { SCALE, type Crop } from "./assets";

// The four Blendy piece layouts (§5.4), verbatim. `item` is the sheet item
// (1–3); `ow`/`oh` are the original fruit crop's size at width w, so each
// spice piece keeps the original piece's centre.

type Slot = {
  item: 1 | 2 | 3;
  x: number;
  y: number;
  w: number;
  rot: number;
  mirror: boolean;
  layer: "fruit" | "corner";
};

const slot = (
  item: 1 | 2 | 3,
  x: number,
  y: number,
  w: number,
  rot: number,
  mirror: boolean,
  layer: "fruit" | "corner" = "fruit",
): Slot => ({ item, x, y, w, rot, mirror, layer });

type Layout = { slots: Slot[]; ratio: Record<1 | 2 | 3, number> };

// ratio = item height / width in the original Blendy sheets (§1 table).
export const LAYOUT: Record<"berry" | "kiwi" | "banana" | "strawberry", Layout> = {
  berry: {
    ratio: { 1: 573 / 569, 2: 572 / 579, 3: 641 / 626 },
    slots: [
      slot(2, 383, 178, 104, 0, false),
      slot(3, 960, 232, 118, 0, false),
      slot(1, 295, 478, 129, -8, false),
      slot(1, 1247, 455, 123, 15, false),
      slot(2, 968, 590, 110, 30, false),
      slot(1, -15, 590, 255, 0, false, "corner"),
      slot(3, 1282, 40, 200, 0, false, "corner"),
    ],
  },
  kiwi: {
    ratio: { 1: 601 / 619, 2: 522 / 619, 3: 650 / 633 },
    slots: [
      slot(2, 376, 170, 144, -150, true),
      slot(3, 960, 228, 152, 0, false),
      slot(1, 303, 460, 168, 0, false),
      slot(2, 1187, 462, 148, -25, false),
      slot(2, 946, 606, 150, 10, true),
      slot(1, -10, 575, 260, 0, false, "corner"),
      slot(3, 1285, 30, 200, 0, false, "corner"),
    ],
  },
  banana: {
    ratio: { 1: 597 / 596, 2: 648 / 624, 3: 659 / 646 },
    slots: [
      slot(1, 387, 147, 123, 0, false),
      slot(2, 970, 223, 136, -10, true),
      slot(3, 298, 483, 132, 15, false),
      slot(2, 1245, 462, 150, 20, false),
      slot(3, 950, 582, 130, -12, false),
      slot(3, 0, 585, 235, 0, false, "corner"),
      slot(1, 1280, 30, 190, 0, false, "corner"),
    ],
  },
  strawberry: {
    ratio: { 1: 653 / 561, 2: 662 / 604, 3: 686 / 632 },
    slots: [
      slot(1, 372, 142, 128, 0, false),
      slot(2, 955, 225, 117, 20, false),
      slot(3, 290, 455, 140, -10, false),
      slot(3, 1250, 432, 135, 15, false),
      slot(2, 962, 558, 146, -15, false),
      slot(1, -10, 555, 245, 0, false, "corner"),
      slot(1, 1285, 35, 200, 20, false, "corner"),
    ],
  },
};

export type Piece = {
  crop: Crop;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  mirror: boolean;
  layer: "fruit" | "corner";
};

export function place(layout: Layout, items: Record<1 | 2 | 3, Crop>): Piece[] {
  return layout.slots.map((s) => {
    const c = items[s.item];
    const [, , bw, bh] = c.box;
    const ow = s.w;
    const oh = s.w * layout.ratio[s.item];
    // Same visual area as the original fruit, centred on the same point.
    const k = SCALE.get(c) ?? 1;
    const w = Math.sqrt((ow * oh * bw) / bh) * k;
    const h = (w * bh) / bw;
    return {
      crop: c,
      x: s.x + (ow - w) / 2,
      y: s.y + (oh - h) / 2,
      w,
      h,
      rot: s.rot,
      mirror: s.mirror,
      layer: s.layer,
    };
  });
}
