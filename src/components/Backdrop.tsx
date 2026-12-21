/**
 * Large, faint line drawing behind a section, taken from what the section is about.
 * Pure SVG in 1px strokes; drifts slightly with scroll through CSS (no JS).
 */
export type BackdropKind = "reticle" | "graph" | "blueprint" | "seal" | "layers" | "path";

const C = 200; // centre of the 400×400 canvas

function ticks(n: number, r1: number, r2: number, every = 0, r3 = r2) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const outer = every && i % every === 0 ? r3 : r2;
    return (
      <line
        key={i}
        x1={C + Math.cos(a) * r1}
        y1={C + Math.sin(a) * r1}
        x2={C + Math.cos(a) * outer}
        y2={C + Math.sin(a) * outer}
      />
    );
  });
}

function Reticle() {
  return (
    <>
      <circle cx={C} cy={C} r={180} />
      <circle cx={C} cy={C} r={124} />
      <circle cx={C} cy={C} r={62} strokeDasharray="3 6" />
      {ticks(72, 180, 188, 6, 198)}
      <path d="M200 6v120M200 274v120M6 200h120M274 200h120" />
      <path d="M186 200h-30M214 200h30M200 186v-30M200 214v30" strokeWidth={2} />
      <rect x={194} y={194} width={12} height={12} />
      <path d="M260 120l36-36h70" />
      <rect x={366} y={78} width={12} height={12} />
    </>
  );
}

function Graph() {
  const n: [number, number][] = [
    [80, 90], [220, 60], [330, 150], [150, 210], [270, 290], [90, 330], [360, 340],
  ];
  const e = [[0, 1], [1, 2], [0, 3], [1, 3], [3, 4], [2, 4], [3, 5], [4, 6], [2, 6]];
  return (
    <>
      {e.map(([a, b], i) => (
        <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} strokeDasharray={i % 3 ? undefined : "4 5"} />
      ))}
      {n.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 3 ? 16 : 9} />
          <circle cx={x} cy={y} r={3} />
        </g>
      ))}
      <circle cx={150} cy={210} r={40} strokeDasharray="2 6" />
    </>
  );
}

function Blueprint() {
  return (
    <>
      <rect x={40} y={60} width={320} height={240} />
      <rect x={60} y={80} width={280} height={30} />
      <rect x={60} y={124} width={170} height={156} />
      <rect x={244} y={124} width={96} height={70} />
      <rect x={244} y={208} width={96} height={72} />
      <path d="M60 124l170 156M230 124L60 280" strokeDasharray="3 6" />
      {/* dimension lines */}
      <path d="M40 330h320M40 322v16M360 322v16" />
      <path d="M380 60v240M372 60h16M372 300h16" />
      <path d="M48 326l-8 4 8 4M352 326l8 4-8 4M376 68l4-8 4 8M376 292l4 8 4-8" />
      <path d="M40 30h40M320 30h40M40 22v16M360 22v16" strokeDasharray="2 4" />
    </>
  );
}

function Seal() {
  const star = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 70 : 96;
    return `${C + Math.cos(a) * r},${C + Math.sin(a) * r}`;
  }).join(" ");
  return (
    <>
      <circle cx={C} cy={C} r={186} />
      <circle cx={C} cy={C} r={170} strokeDasharray="1 5" />
      <circle cx={C} cy={C} r={140} />
      {ticks(48, 140, 170, 4, 176)}
      <polygon points={star} />
      <circle cx={C} cy={C} r={44} />
      <path d="M176 202l16 16 32-36" strokeWidth={2} />
    </>
  );
}

function Layers() {
  // isometric plates, top to bottom
  const plate = (y: number, k: number) => (
    <g key={y}>
      <path d={`M200 ${y}l150 70-150 70-150-70z`} strokeDasharray={k === 0 ? undefined : k === 3 ? "2 5" : undefined} />
      <path d={`M50 ${y + 70}v14l150 70 150-70v-14`} />
    </g>
  );
  return (
    <>
      {[30, 100, 170, 240].map((y, k) => plate(y, k))}
      <path d="M200 30v-20M370 100h20M10 100h20" />
    </>
  );
}

function Path() {
  const pts: [number, number][] = [
    [30, 330], [100, 290], [100, 210], [180, 170], [260, 210], [260, 120], [340, 80], [380, 30],
  ];
  return (
    <>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} />
      <polyline points={pts.map(([x, y]) => `${x + 14},${y + 14}`).join(" ")} strokeDasharray="2 6" />
      {pts.map(([x, y], i) => (
        <rect key={i} x={x - 7} y={y - 7} width={14} height={14} />
      ))}
      <circle cx={380} cy={30} r={18} />
    </>
  );
}

const DRAW: Record<BackdropKind, () => JSX.Element> = {
  reticle: Reticle,
  graph: Graph,
  blueprint: Blueprint,
  seal: Seal,
  layers: Layers,
  path: Path,
};

export default function Backdrop({ kind }: { kind: BackdropKind }) {
  const Draw = DRAW[kind];
  return (
    <div className="bd" aria-hidden>
      <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth={1} vectorEffect="non-scaling-stroke">
        <Draw />
      </svg>
    </div>
  );
}
