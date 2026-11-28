// An orthographic globe drawn in SVG, with links radiating from Dhaka.
type Point = [lat: number, lon: number];

const R = 230;
const CENTER: Point = [22, 70];
const DHAKA: Point = [23.8, 90.4];
const HUBS: Point[] = [[51, 0], [1, 104], [35, 130], [-1, 37], [25, 55], [55, 37], [-26, 28], [-20, 120]];

const rad = (d: number) => (d * Math.PI) / 180;

function project([lat, lon]: Point) {
  const p = rad(lat), p0 = rad(CENTER[0]), dl = rad(lon - CENTER[1]);
  return {
    x: +(R * Math.cos(p) * Math.sin(dl)).toFixed(1),
    y: +(-R * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl))).toFixed(1),
    visible: Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl) > 0,
  };
}

const dots: { x: number; y: number }[] = [];
for (let lat = -75; lat <= 75; lat += 7.5) {
  const step = 7.5 / Math.max(Math.cos(rad(lat)), 0.25);
  for (let lon = -180; lon < 180; lon += step) {
    const d = project([lat, lon]);
    if (d.visible) dots.push(d);
  }
}

export default function GlobeNetwork() {
  const home = project(DHAKA);
  return (
    <svg viewBox="-260 -260 520 520" className="h-auto w-full" role="img" aria-label="Globe showing network links from Dhaka to other parts of the world">
      <defs>
        <radialGradient id="ocean" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#2573e0" />
          <stop offset="0.55" stopColor="#103b85" />
          <stop offset="1" stopColor="#071a3d" />
        </radialGradient>
      </defs>
      <circle r={R + 22} fill="none" stroke="#45d9d2" strokeOpacity="0.18" strokeDasharray="3 8" />
      <circle r={R} fill="url(#ocean)" stroke="#45d9d2" strokeOpacity="0.7" strokeWidth="1.5" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="1.9" fill="#bfe3ff" opacity="0.65" />
      ))}
      {HUBS.map((hub, i) => {
        const end = project(hub);
        if (!end.visible) return null;
        // Pull the control point away from the globe's centre so each link arches.
        const cx = ((home.x + end.x) / 2) * 1.35;
        const cy = ((home.y + end.y) / 2) * 1.35 - 20;
        return (
          <g key={i}>
            <path className="arc" style={{ animationDelay: `${i * 0.18}s` }} pathLength={1} d={`M${home.x} ${home.y} Q${cx} ${cy} ${end.x} ${end.y}`} fill="none" stroke="#5ff0e8" strokeWidth="2.4" />
            <circle cx={end.x} cy={end.y} r="4.5" fill="#fff" />
          </g>
        );
      })}
      <circle cx={home.x} cy={home.y} r="14" fill="#45d9d2" opacity="0.25" />
      <circle cx={home.x} cy={home.y} r="6" fill="#45d9d2" />
      <text x={home.x + 16} y={home.y + 24} fill="#fff" fontSize="17" fontWeight="600">Dhaka</text>
    </svg>
  );
}
