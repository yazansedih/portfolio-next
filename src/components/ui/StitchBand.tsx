import { useId } from "react";
import { STITCH, stitchTile } from "./stitch";

// 16px band of cross stitches (burgundy "X", ink stitch, repeat). Decorative.
// The "X" uses --fill, so it stays burgundy in dark mode; the single stitch uses --ink.
export function StitchBand() {
  const id = useId();
  return (
    <svg aria-hidden="true" focusable="false" className="stitch-band" height={STITCH.height}>
      <defs>
        <pattern id={id} width={STITCH.tileWidth} height={STITCH.height} patternUnits="userSpaceOnUse">
          {stitchTile.map((sq, i) => (
            <rect
              key={i}
              x={sq.x}
              y={sq.y}
              width={STITCH.size}
              height={STITCH.size}
              className={sq.tone === "accent" ? "stitch-accent" : "stitch-ink"}
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
