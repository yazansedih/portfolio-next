// Geometry of the Tatreez stitch band, shared with aurynix.dev: one repeating tile.
// Units are px at the band's normal 16px height.

export const STITCH = {
  size: 5, // one stitch square
  height: 16, // three rows of stitches with half-pixel gaps
  tileWidth: 30,
} as const;

type Square = { x: number; y: number; tone: "accent" | "ink" };

/** A red cross-stitch "X", then a single ink stitch, then repeat. */
export const stitchTile: Square[] = [
  { x: 0, y: 0, tone: "accent" },
  { x: 10, y: 0, tone: "accent" },
  { x: 5, y: 5.5, tone: "accent" },
  { x: 0, y: 11, tone: "accent" },
  { x: 10, y: 11, tone: "accent" },
  { x: 20, y: 5.5, tone: "ink" },
];
