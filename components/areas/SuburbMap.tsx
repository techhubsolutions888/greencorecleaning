import { serviceAreas } from "@/config/service-areas";
import { hobartMap } from "@/data/hobart-map";

// A close-up of one suburb, cut from the same OpenStreetMap boundaries as the
// service-area map: the suburb in brand green, its neighbours around it.
// Server-rendered SVG: no JavaScript, and only the suburbs in view are drawn.
// Returns null for a suburb outside the map data (e.g. Blackmans Bay).

type Box = { minX: number; minY: number; maxX: number; maxY: number };

const suburbs = hobartMap.suburbs as Record<string, { d: string; centre: [number, number] }>;
const servedNames = new Set(serviceAreas.map((area) => area.name));

function boundsOf(d: string): Box {
  const numbers = (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  for (let i = 0; i + 1 < numbers.length; i += 2) {
    box.minX = Math.min(box.minX, numbers[i]);
    box.maxX = Math.max(box.maxX, numbers[i]);
    box.minY = Math.min(box.minY, numbers[i + 1]);
    box.maxY = Math.max(box.maxY, numbers[i + 1]);
  }
  return box;
}

const overlaps = (a: Box, b: Box) => a.minX < b.maxX && a.maxX > b.minX && a.minY < b.maxY && a.maxY > b.minY;

/** Frame the suburb with room around it, at the container's 4:5 ratio. */
function frame(box: Box): Box {
  const cx = (box.minX + box.maxX) / 2;
  const cy = (box.minY + box.maxY) / 2;
  const height = Math.max(box.maxY - box.minY, (box.maxX - box.minX) * 1.25) * 1.6;
  const width = height * 0.8;
  return { minX: cx - width / 2, minY: cy - height / 2, maxX: cx + width / 2, maxY: cy + height / 2 };
}

export function SuburbMap({ name }: { name: string }) {
  const target = suburbs[name];
  if (!target) return null;

  const view = frame(boundsOf(target.d));
  const width = view.maxX - view.minX;
  const inView = Object.entries(suburbs).filter(([, suburb]) => overlaps(boundsOf(suburb.d), view));
  const [x, y] = target.centre;
  const font = width * 0.055;
  const labelWidth = name.length * font * 0.58 + font * 1.8;
  const labelHeight = font * 2.1;

  return (
    <svg
      role="img"
      aria-label={`Map of ${name} and the suburbs around it`}
      viewBox={`${view.minX} ${view.minY} ${width} ${view.maxY - view.minY}`}
      preserveAspectRatio="xMidYMid slice"
      className="size-full"
    >
      <rect x={view.minX} y={view.minY} width={width} height={view.maxY - view.minY} className="fill-water" />
      {inView.map(([suburbName, suburb]) =>
        suburbName === name ? null : (
          <path
            key={suburbName}
            d={suburb.d}
            vectorEffect="non-scaling-stroke"
            className={
              servedNames.has(suburbName)
                ? "fill-secondary-light/25 stroke-action/50 [stroke-width:1.5]"
                : "fill-land stroke-[#dfe8dc] [stroke-width:1]"
            }
          />
        ),
      )}
      {/* The suburb itself, drawn last so its border sits on top. */}
      <path d={target.d} vectorEffect="non-scaling-stroke" className="fill-secondary-light/70 stroke-action [stroke-width:2.5]" />
      <g transform={`translate(${x} ${y})`}>
        <rect
          x={-labelWidth / 2}
          y={-labelHeight / 2}
          width={labelWidth}
          height={labelHeight}
          rx={labelHeight / 2}
          className="fill-white"
          style={{ filter: "drop-shadow(0 2px 4px rgb(15 69 87 / 0.18))" }}
        />
        <text dominantBaseline="central" textAnchor="middle" fontSize={font} className="fill-primary font-display font-bold">
          {name}
        </text>
      </g>
    </svg>
  );
}
