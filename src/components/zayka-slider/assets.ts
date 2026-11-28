// Image sheets and single-piece crops (Blendy §1 crop technique).
// Geometry is in 1440 × 900 design px; boxes are in source-image px.

export type Box = [x: number, y: number, w: number, h: number];

/** A transparent source image used as a crop sheet (Blendy §1). */
export type Sheet = { src: string; w: number; h: number };

/** One crop of a sheet: the CSS background-crop technique from Blendy §1. */
export type Crop = { sheet: Sheet; box: Box };

export const sheet = (name: string, w: number, h: number): Sheet => ({
  src: `/images/web/${name}.webp`,
  w,
  h,
});

export const S = {
  bay: sheet("bay-leaves", 1536, 1024),
  cardamom: sheet("cardamom", 1536, 1024),
  cinnamon: sheet("cinnamon", 1536, 1024),
  clove: sheet("clove", 1536, 1024),
  pepper: sheet("peppercorn", 1359, 1158),
  anise: sheet("star-anise", 1536, 1024),
  chilli: sheet("dried-red-chilli", 1522, 621),
  curry: sheet("curry-leaves", 1600, 1162),
  garlicClove: sheet("garlic-clove", 338, 358),
  garlicBulb: sheet("garlic-bulb", 714, 811),
  lemon: sheet("lemon-half", 461, 452),
};

// Single pieces cropped out of the spice photos (boxes found from their alpha).
const crop = (s: Sheet, box: Box): Crop => ({ sheet: s, box });
const whole = (s: Sheet): Crop => ({ sheet: s, box: [0, 0, s.w, s.h] });

export const P = {
  cardamomFlat: crop(S.cardamom, [892, 776, 352, 200]),
  cardamomTall: crop(S.cardamom, [392, 52, 184, 276]),
  cardamomTilt: crop(S.cardamom, [44, 104, 252, 244]),
  cardamomLong: crop(S.cardamom, [52, 720, 364, 172]),
  cloveTall: crop(S.clove, [1344, 320, 172, 296]),
  cloveTilt: crop(S.clove, [1116, 80, 260, 216]),
  cloveFlat: crop(S.clove, [560, 816, 308, 184]),
  cloveBud: crop(S.clove, [120, 72, 240, 228]),
  cinnamonTilt: crop(S.cinnamon, [1152, 428, 312, 504]),
  cinnamonPair: crop(S.cinnamon, [64, 644, 312, 336]),
  cinnamonLong: crop(S.cinnamon, [1028, 40, 460, 328]),
  bayTall: crop(S.bay, [1252, 376, 216, 400]),
  bayFlat: crop(S.bay, [1100, 756, 392, 232]),
  bayLeaf: crop(S.bay, [44, 336, 224, 352]),
  aniseA: crop(S.anise, [1144, 64, 340, 344]),
  aniseB: crop(S.anise, [24, 100, 324, 316]),
  pepperCorn: crop(S.pepper, [116, 200, 108, 112]),
  chilli: whole(S.chilli),
  curry: whole(S.curry),
  garlicClove: whole(S.garlicClove),
  garlicBulb: whole(S.garlicBulb),
  lemon: whole(S.lemon),
};

/**
 * Per-ingredient size factor. Blendy's fruit are roughly square; elongated
 * spices are sized to the same visual area, and a lone peppercorn is shown
 * smaller so it still reads as a peppercorn.
 */
export const SCALE = new Map<Crop, number>([[P.pepperCorn, 0.6]]);

/** Crop a sheet item to width W (design px), Blendy §1 formula, as CSS in --u units. */
export function cropStyle(c: Crop, W: number) {
  const [bx, by, bw] = c.box;
  const s = W / bw;
  const u = (v: number) => `calc(${+v.toFixed(3)} * var(--u))`;
  return {
    backgroundImage: `url("${c.sheet.src}")`,
    backgroundSize: `${u(c.sheet.w * s)} ${u(c.sheet.h * s)}`,
    backgroundPosition: `${u(-bx * s)} ${u(-by * s)}`,
  };
}
