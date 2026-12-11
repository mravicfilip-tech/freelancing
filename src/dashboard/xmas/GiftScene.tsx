import { type CSSProperties, useId } from 'react';
import './GiftScene.css';

/**
 * The Christmas Bonus's object: three gift-wrapped Remittix Mystery Boxes, drawn isometric (2:1) on
 * an 800 × 520 board, and the sleigh that drops them. The big box is wrapped in the RTX indigo with
 * a white ribbon, the two beside it in white paper with an indigo ribbon; each carries the mystery
 * box's "?" on its left face. The big box's lid sits ajar over a light that comes out of it.
 *
 * Every part the motion moves is a group with a class (`gx-box`, `gx-lid`, `gx-rays`, `gx-spark`)
 * and its own origin in `data-ox` / `data-oy`, in board units, so a tween can squash a box on its
 * base or tip a lid on its back edge. Drawn at rest: the timelines in motion.ts start from there.
 */

type P = readonly [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;
const pts = (...ps: P[]) => ps.map((p) => `${r1(p[0])},${r1(p[1])}`).join(' ');
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const up = (p: P, h: number): P => [p[0], p[1] - h];

/** a cube on the 2:1 grid, from its front bottom corner, half its width and its height */
function cube(fx: number, fy: number, w: number, h: number) {
  const F: P = [fx, fy];
  const L: P = [fx - w, fy - w / 2];
  const R: P = [fx + w, fy - w / 2];
  return {
    F,
    L,
    R,
    B: [fx, fy - w] as P,
    Ft: up(F, h),
    Lt: up(L, h),
    Rt: up(R, h),
    Bt: [fx, fy - w - h] as P,
  };
}
type Cube = ReturnType<typeof cube>;
/** a point on a cube's top face: u runs from the left corner to the front, v from front to right */
const onTop = (c: Cube, u: number, v: number): P => [c.Lt[0] + u * (c.Ft[0] - c.Lt[0]) + v * (c.Rt[0] - c.Ft[0]), c.Lt[1] + u * (c.Ft[1] - c.Lt[1]) + v * (c.Rt[1] - c.Ft[1])];
/** a band down the middle of a side face, `d` either side of centre as a share of the edge */
const band = (a: P, b: P, h: number, d: number) => {
  const p = lerp(a, b, 0.5 - d);
  const q = lerp(a, b, 0.5 + d);
  return pts(p, q, up(q, h), up(p, h));
};

/** a four-point sparkle, pinched to its centre */
export const star = (x: number, y: number, r: number) =>
  `M${r1(x)} ${r1(y - r)}Q${r1(x)} ${r1(y)} ${r1(x + r)} ${r1(y)}Q${r1(x)} ${r1(y)} ${r1(x)} ${r1(y + r)}Q${r1(x)} ${r1(y)} ${r1(x - r)} ${r1(y)}Q${r1(x)} ${r1(y)} ${r1(x)} ${r1(y - r)}Z`;

type Wrap = 'indigo' | 'paper';
const FACES: Record<Wrap, { top: string; left: string; right: string }> = {
  indigo: { top: '#7476ff', left: '#4b4bf7', right: '#3131bd' },
  paper: { top: '#ffffff', left: '#e4e6f2', right: '#b8bcd4' },
};
const RIBBON: Record<Wrap, { top: string; left: string; right: string }> = {
  indigo: { top: '#ffffff', left: '#eef0fb', right: '#c7cae6' },
  paper: { top: '#7476ff', left: '#4b4bf7', right: '#3131bd' },
};

export type BoxSpec = {
  id: string;
  fx: number;
  fy: number;
  w: number;
  h: number;
  lid: number;
  wrap: Wrap;
  open?: boolean;
};

export const BOXES: readonly BoxSpec[] = [
  {
    id: 'mid',
    fx: 400,
    fy: 468,
    w: 148,
    h: 146,
    lid: 34,
    wrap: 'indigo',
    open: true,
  },
  { id: 'left', fx: 176, fy: 494, w: 90, h: 92, lid: 24, wrap: 'paper' },
  { id: 'right', fx: 618, fy: 488, w: 76, h: 116, lid: 22, wrap: 'paper' },
];

export function Box({ id, fx, fy, w, h, lid, wrap, open, uid }: BoxSpec & { uid: string }) {
  const o = Math.round(w * 0.08);
  const body = cube(fx, fy, w, h);
  const lw = w + o;
  const top = cube(fx, fy - h + o / 2, lw, lid);
  const c = FACES[wrap];
  const r = RIBBON[wrap];
  const d = 0.085;
  const dl = (d * w) / lw;
  const T = (u: number, v: number) => onTop(top, u, v);
  const C = T(0.5, 0.5);
  const bw = w * 0.4;
  const at = (dx: number, dy: number): P => [C[0] + dx * bw, C[1] + dy * bw];
  const loop = (s: 1 | -1, k: number) => {
    const a = at(0.04 * s, -0.04);
    const p1 = at(s * 0.28 * k, -0.95 * k);
    const p2 = at(s * 1.18 * k, -0.78 * k);
    const p3 = at(s * 0.92 * k, -0.16 * k);
    const p4 = at(s * 0.74 * k, 0.12 * k);
    const p5 = at(s * 0.3 * k, 0.08 * k);
    return `M${r1(a[0])} ${r1(a[1])}C${r1(p1[0])} ${r1(p1[1])} ${r1(p2[0])} ${r1(p2[1])} ${r1(p3[0])} ${r1(p3[1])}C${r1(p4[0])} ${r1(p4[1])} ${r1(p5[0])} ${r1(p5[1])} ${r1(a[0])} ${r1(a[1])}Z`;
  };
  const tail = (s: 1 | -1) => pts(at(s * 0.04, 0.02), at(s * 0.52, 0.5), at(s * 0.36, 0.47), at(s * 0.34, 0.64), at(s * -0.1, 0.12));
  // the mystery box's "?", laid on the left face's plane, between its corner and the ribbon
  const q = lerp(body.L, body.F, 0.24);
  const qSize = Math.min(h * 0.42, w * 0.5);
  // the lid tips on its back edge
  const hinge = top.B;
  const inside = cube(fx, fy, w, h);

  return (
    <g className="gx-box" data-box={id} data-ox={fx} data-oy={fy}>
      <polygon className="gx-shadow" points={pts(body.L, body.F, body.R, body.B)} transform={`translate(${r1(w * 0.2)} ${r1(w * 0.05)})`} />
      <g className="gx-puff">
        {[body.L, body.F, body.R, lerp(body.L, body.F, 0.5), lerp(body.F, body.R, 0.5), body.F].map((p, i) => (
          <circle key={i} cx={r1(p[0])} cy={r1(p[1] - 4)} r={r1(5 + (i % 3) * 3)} />
        ))}
      </g>
      {open && (
        <g className="gx-rays" data-ox={fx} data-oy={r1(fy - h - w / 2)}>
          {/* light, not card: every ray fades out to nothing, so none has an end you can see */}
          <defs>
            <radialGradient id={`gx-ray-${uid}-${id}`} gradientUnits="userSpaceOnUse" cx={fx} cy={r1(fy - h - w / 2)} r={r1(w * 2)}>
              <stop offset="0" stopColor="#e4e4ff" stopOpacity="0.5" />
              <stop offset="0.45" stopColor="#c9caff" stopOpacity="0.2" />
              <stop offset="1" stopColor="#c9caff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`gx-glow-${uid}-${id}`} gradientUnits="userSpaceOnUse" cx={fx} cy={r1(fy - h - w / 2)} r={r1(w * 1.1)}>
              <stop offset="0" stopColor="#e9e9ff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#c9caff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse className="gx-glow" cx={fx} cy={r1(fy - h - w / 2 - w * 0.2)} rx={r1(w * 1.1)} ry={r1(w * 0.95)} fill={`url(#gx-glow-${uid}-${id})`} />
          {[-66, -48, -31, -15, 0, 15, 31, 48, 66].map((deg, i) => {
            const base: P = [fx, fy - h - w / 2];
            const len = w * (i % 2 ? 1.45 : 1.95);
            const a = ((deg - 90) * Math.PI) / 180;
            const spread = i % 2 ? 0.05 : 0.075;
            const p1: P = [base[0] + Math.cos(a - spread) * len, base[1] + Math.sin(a - spread) * len];
            const p2: P = [base[0] + Math.cos(a + spread) * len, base[1] + Math.sin(a + spread) * len];
            return <polygon key={deg} fill={`url(#gx-ray-${uid}-${id})`} points={pts([base[0] - 4, base[1]], p1, p2, [base[0] + 4, base[1]])} />;
          })}
        </g>
      )}
      <polygon fill={c.left} points={pts(body.L, body.F, body.Ft, body.Lt)} />
      <polygon fill={c.right} points={pts(body.F, body.R, body.Rt, body.Ft)} />
      <polygon fill={r.left} points={band(body.L, body.F, h, d)} />
      <polygon fill={r.right} points={band(body.F, body.R, h, d)} />
      <text className="gx-mark" fill={r.left} fontSize={r1(qSize)} transform={`matrix(1 0.5 0 1 ${r1(q[0])} ${r1(q[1] - h * 0.5 + qSize * 0.36)})`}>
        ?
      </text>
      {open && (
        <>
          <ellipse className="gx-ring" data-ox={fx} data-oy={r1(fy - h - w / 2)} cx={fx} cy={r1(fy - h - w / 2)} rx={r1(w * 0.9)} ry={r1(w * 0.45)} />
          <polygon className="gx-inside" points={pts(inside.Lt, inside.Ft, inside.Rt, inside.Bt)} />
        </>
      )}
      <g className="gx-lid" data-ox={hinge[0]} data-oy={hinge[1]}>
        <polygon fill={c.left} points={pts(top.L, top.F, top.Ft, top.Lt)} />
        <polygon fill={c.right} points={pts(top.F, top.R, top.Rt, top.Ft)} />
        <polygon fill={r.left} points={band(top.L, top.F, lid, dl)} />
        <polygon fill={r.right} points={band(top.F, top.R, lid, dl)} />
        <polygon fill={c.top} points={pts(top.Lt, top.Ft, top.Rt, top.Bt)} />
        <polygon fill={r.top} points={pts(T(0.5 - dl, 0), T(0.5 + dl, 0), T(0.5 + dl, 1), T(0.5 - dl, 1))} />
        <polygon fill={r.top} points={pts(T(0, 0.5 - dl), T(1, 0.5 - dl), T(1, 0.5 + dl), T(0, 0.5 + dl))} />
        <polygon fill={r.left} points={tail(-1)} />
        <polygon fill={r.right} points={tail(1)} />
        <path fill={r.top} d={loop(-1, 1)} />
        <path fill={r.top} d={loop(1, 1)} />
        <path className="gx-fold" fill={r.right} d={loop(-1, 0.55)} />
        <path className="gx-fold" fill={r.right} d={loop(1, 0.55)} />
        <ellipse fill={r.left} cx={r1(C[0])} cy={r1(C[1])} rx={r1(bw * 0.2)} ry={r1(bw * 0.15)} />
      </g>
    </g>
  );
}

/** sparkles that burst out of the open box as its lid pops, and twinkle after */
const SPARKS: readonly [number, number, number][] = [
  [300, 150, 14],
  [508, 128, 18],
  [362, 70, 10],
  [460, 52, 12],
  [560, 210, 9],
  [246, 236, 8],
  [410, 14, 8],
];

/** the RTX mark, 32.85 × 16.97, as in the favicon */
const MARK = [
  'M8.375 10.1057H8.37305V15.4309C8.37302 16.2813 7.68344 16.9709 6.83301 16.9709H5.06934C4.58429 16.9709 4.12762 16.742 3.83691 16.3538L0.307617 11.6389C0.108284 11.3726 5.94423e-05 11.0487 0 10.7161V10.0413C3.95559e-05 9.19085 0.689618 8.50122 1.54004 8.50122H8.375V10.1057Z',
  'M4.17532 3.14357L14.1041 15.9261C14.3958 16.3017 14.8447 16.5214 15.3202 16.5214H17.0367C17.8871 16.5214 18.5765 15.832 18.5765 14.9815V8.86801C18.5765 8.5263 18.4629 8.1943 18.2535 7.92429L12.719 0.788522C12.4274 0.412451 11.9782 0.192383 11.5022 0.192383H5.39143C4.54098 0.192383 3.85156 0.881805 3.85156 1.73225V2.19896C3.85156 2.54105 3.96547 2.8734 4.17532 3.14357Z',
  'M18.3516 7.87219V2.14624C18.3516 1.68975 18.4971 1.24515 18.7671 0.877032C19.1714 0.325716 19.8141 0 20.4978 0H21.2769C21.9602 0 22.6039 0.320107 23.0163 0.864875L32.4099 13.2747C32.6967 13.6537 32.852 14.116 32.852 14.5913V14.6596C32.852 15.1761 32.6575 15.6736 32.3072 16.053C31.9183 16.4744 31.371 16.714 30.7976 16.714H25.7926C25.125 16.714 24.4942 16.4083 24.0805 15.8845L18.821 9.22415C18.5169 8.83911 18.3516 8.36281 18.3516 7.87219Z',
];

/** the flat RTX coin that rises out of the open box: white, an indigo ring, the mark in indigo */
export function Coin({ x, y, r }: { x: number; y: number; r: number }) {
  const k = (r * 1.12) / 32.85;
  return (
    <g className="gx-coin" data-ox={x} data-oy={y}>
      <circle className="gx-coinFace" cx={x} cy={y} r={r} />
      <circle className="gx-coinRing" cx={x} cy={y} r={r * 0.8} />
      <g transform={`translate(${r1(x - 16.43 * k)} ${r1(y - 8.49 * k)}) scale(${k.toFixed(4)})`}>
        {MARK.map((d) => (
          <path key={d.slice(0, 12)} className="gx-coinMark" d={d} />
        ))}
      </g>
    </g>
  );
}

/** the open box's sparkles, around a point (the big box's in the three-box board) */
export function Sparks({ dx = 0, dy = 0 }: { dx?: number; dy?: number }) {
  return (
    <g className="gx-sparks">
      {SPARKS.map(([x, y, s]) => (
        <path key={`${x}-${y}`} className="gx-spark" data-ox={x + dx} data-oy={y + dy} d={star(x + dx, y + dy, s)} />
      ))}
    </g>
  );
}

export function Gifts({ className = '' }: { className?: string }) {
  // the popup and the slide each draw the boxes: their gradients need their own ids
  const uid = useId().replace(/:/g, '');
  return (
    <svg className={`gx ${className}`} viewBox="0 0 800 520" aria-hidden="true" overflow="visible">
      <Sparks />
      {BOXES.map((b) => (
        <Box key={b.id} {...b} uid={uid} />
      ))}
      <Coin x={400} y={66} r={36} />
    </svg>
  );
}

/**
 * The sleigh, a pale cut-out flying to the right: the runner with its curl, Santa with his hat
 * and the reins in his hand, a sack of boxes behind him, two reindeer at the gallop. Lines in the
 * night's own colour cut the details into it. On a 360 × 130 board.
 */
export function Sleigh({ className = '' }: { className?: string }) {
  const deer = (x: number, y: number, k: number) => (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M12 38C12 31 20 28 32 29C42 30 50 30 54 26L60 15C62 12 66 11 69 13L76 18C78 20 77 22 74 22L67 21L62 33C60 40 54 45 44 46C32 47 18 46 12 38Z" />
      <path className="xs-cut" d="M60 18L64 19" />
      <path className="xs-line" d="M62 13C60 7 57 4 53 2M58 7L53 6M66 12C67 6 70 3 74 1M68 6L73 6" />
      <path className="xs-leg" data-leg="front" d="M48 43L60 50L68 47M42 45L52 55L58 58" />
      <path className="xs-leg" data-leg="back" d="M20 42L9 47L1 44M25 45L16 55L8 57" />
      <path d="M13 34L4 29L10 36Z" />
    </g>
  );
  return (
    <svg className={`xs-sleigh ${className}`} viewBox="0 0 360 130" aria-hidden="true" overflow="visible">
      {/* the reins and the harness */}
      <path className="xs-rein" d="M118 50C150 56 176 66 214 66M214 66C240 64 262 54 296 52" />
      {deer(184, 30, 1)}
      {deer(266, 14, 1)}
      {/* the sack, with boxes out of its neck */}
      <path d="M26 62C20 44 28 26 46 24C60 23 70 36 66 60Z" />
      <rect x="32" y="8" width="17" height="17" transform="rotate(-10 40 16)" />
      <rect x="49" y="13" width="13" height="13" transform="rotate(12 55 19)" />
      <path className="xs-cut" d="M40 8L41 25M32 16L49 15M55 13L54 26" />
      {/* Santa: body, head, hat with its bobble thrown back, the arm with the reins */}
      <path d="M66 70C64 54 70 40 84 38C98 37 104 48 104 60L102 72Z" />
      <circle cx="96" cy="30" r="9.5" />
      <path d="M86 27C86 16 96 11 106 18L105 25Z" />
      <path d="M88 20C82 12 74 11 68 15L76 21Z" />
      <circle cx="67" cy="15" r="4.6" />
      <path className="xs-cut" d="M87 25.5H106M67 60H103M96 36C98 42 102 44 106 42M84 58V62" />
      <path className="xs-arm" d="M92 48L110 44L118 49" />
      <circle cx="119" cy="49" r="4" />
      {/* the sleigh: a high back, a low front with a curl, struts to the runner */}
      <path d="M14 92C8 74 8 58 16 46L36 50C40 66 58 72 96 72L138 68C150 67 156 76 150 86C146 94 134 96 118 96L24 96Z" />
      <path className="xs-cut" d="M20 82H138" />
      <path className="xs-line" d="M34 96V108M120 96V108M4 108H150C166 108 172 96 164 88C158 82 150 86 153 92" />
    </svg>
  );
}

/** a seeded scatter, so the snow falls the same on every load */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Falling snow, as dots, over whatever holds it. Still under reduced motion. */
export function Snow({ count = 48, seed = 12, size: [lo, hi] = [2, 5], speed = 1, className = '' }: { count?: number; seed?: number; size?: [number, number]; speed?: number; className?: string }) {
  const r = rand(seed);
  return (
    <div className={`xsnow ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const size = lo + r() * (hi - lo);
        const style = {
          '--x': `${(r() * 100).toFixed(2)}%`,
          '--y': `${(r() * 100).toFixed(2)}%`,
          '--z': `${size.toFixed(1)}px`,
          '--dx': `${(r() * 60 - 30).toFixed(0)}px`,
          '--t': `${((9 + r() * 9) / speed).toFixed(1)}s`,
          '--d': `${(-r() * 18).toFixed(1)}s`,
          '--o': (0.35 + r() * 0.55).toFixed(2),
        } as CSSProperties;
        return <i key={i} style={style} />;
      })}
    </div>
  );
}

/** The night's stars: points and a few four-point glints, scattered over the top of the sky. */
export function Sky({ count = 30, seed = 3, className = '' }: { count?: number; seed?: number; className?: string }) {
  const r = rand(seed);
  return (
    <div className={`xsky ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const glint = i % 6 === 0;
        const style = {
          '--x': `${(r() * 100).toFixed(2)}%`,
          '--y': `${(r() * 62).toFixed(2)}%`,
          '--z': `${(glint ? 10 + r() * 6 : 1.5 + r() * 2).toFixed(1)}px`,
          '--o': (0.4 + r() * 0.5).toFixed(2),
        } as CSSProperties;
        return <i key={i} style={style} data-glint={glint || undefined} />;
      })}
    </div>
  );
}
