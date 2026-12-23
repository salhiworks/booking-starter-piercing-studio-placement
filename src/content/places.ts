/**
 * The nine places on the ear, in order from the top of the rim down to the lobe.
 * `x` and `y` are where the place sits on the ear photograph, in pixels of the 2688 × 1520 original: they belong
 * to that picture. If you use your own ear photo (Website → First screen), the points are hidden and the names are
 * listed beside it instead; to have points again, measure your own and put them here.
 * `cell` is the place's square in the close-up sheet (public/photos/jewels-*): `left`, `top` is that square's corner
 * on the ear photograph (it is 400 px wide), `mask` the soft oval the jewelry is shown through.
 */
export interface Place {
  /** Matches the text field `places.<id>` in src/content/site.ts. */
  id: 'helix' | 'flat' | 'forward' | 'rook' | 'daith' | 'tragus' | 'conch' | 'upper' | 'lobe';
  name: string;
  x: number;
  y: number;
  /** How far the violet halo stands off the jewelry, in the same pixels. */
  halo: number;
  cell: { left: number; top: number; mask: { rx: number; ry: number; x: number; y: number } };
}

export const EAR = { width: 2688, height: 1520, cell: 400 } as const;

const place = (id: Place['id'], name: string, x: number, y: number, halo: number, rx: number, ry: number, top = y - 200): Place => ({
  id,
  name,
  x,
  y,
  halo,
  cell: { left: x - 200, top, mask: { rx: rx / 4, ry: ry / 4, x: 50, y: (y - top) / 4 } },
});

export const PLACES: readonly Place[] = [
  place('helix', 'Helix', 1483, 364, 80, 95, 90),
  place('flat', 'Flat', 1656, 367, 58, 62, 62),
  place('forward', 'Forward helix', 2018, 307, 46, 52, 52),
  place('rook', 'Rook', 1778, 537, 96, 66, 120),
  place('daith', 'Daith', 1948, 737, 94, 105, 112),
  place('tragus', 'Tragus', 2081, 811, 46, 50, 50),
  place('conch', 'Conch', 1713, 845, 64, 70, 72),
  place('upper', 'Upper lobe', 1735, 1174, 50, 56, 56),
  place('lobe', 'Lobe', 1857, 1372, 124, 100, 146, 1120),
];

/** The sheet of close-ups (its key in photoVariants.ts). */
export const JEWELS = '/photos/jewels-900.webp';
/** The ear photograph the points were measured on, and its crop for phones. */
export const EAR_PHOTO = '/photos/ear-1400.webp';
export const EAR_PHONE = '/photos/ear-phone-780.webp';
