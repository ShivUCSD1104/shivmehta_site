// A tiling colored grid built from the typed-link palette. Reused for the nav
// overlay and the faint full-page background. Each instance needs a unique `id`
// so the SVG <pattern> references don't collide.

const COLORS = [
  "var(--link-github)",
  "var(--link-web)",
  "var(--link-email)",
  "var(--link-blog)",
  "var(--link-pypi)",
  "var(--link-archive)",
];
const CELL = 20; // px between grid lines
const TILE = COLORS.length * CELL; // 120 — a 6x6 color tile

export function ColorGrid({
  id,
  className,
  transform,
}: {
  id: string;
  className?: string;
  /** SVG matrix(...) applied to the pattern, e.g. to warp by a linear map. */
  transform?: string;
}) {
  return (
    <svg aria-hidden className={className} shapeRendering="crispEdges">
      <defs>
        <pattern
          id={id}
          width={TILE}
          height={TILE}
          patternUnits="userSpaceOnUse"
          patternTransform={transform}
        >
          {COLORS.map((c, i) => (
            <line
              key={`v${i}`}
              x1={i * CELL}
              y1="0"
              x2={i * CELL}
              y2={TILE}
              style={{ stroke: c }}
              strokeWidth="1"
            />
          ))}
          {COLORS.map((c, i) => (
            <line
              key={`h${i}`}
              x1="0"
              y1={i * CELL}
              x2={TILE}
              y2={i * CELL}
              style={{ stroke: c }}
              strokeWidth="1"
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
