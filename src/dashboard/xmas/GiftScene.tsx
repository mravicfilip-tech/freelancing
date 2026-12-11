import { type CSSProperties, useId } from 'react';
import './GiftScene.css';

/**
 * The Christmas Bonus's object: one Remittix Mystery Box, rendered (Weavy, 11 Dec) in the RTX
 * indigo lacquer with a satin ribbon and a foil "?", on an 800 × 520 board, and Robot Santa, who
 * stands to its left and throws it out of his sack. The box is three images cut from one render so
 * they match, shut, open with its light, and the lid alone, all in one frame, so the lid sits on the
 * open box exactly.
 *
 * Drawn around it here, at the Golden Ticket's finish: the halo behind it, the light that pours out
 * (rays that each fade to nothing along their length, so none has an end you can see), the floor glow it lands in, the
 * sparkles, the RTX coin with the real mark, and three chips in Leo's words. Every part the motion
 * moves has a class; the SVG parts carry their own origin in `data-ox` / `data-oy`, in board
 * units. Drawn at rest, shut: the timelines in motion.ts start from there.
 */

type P = readonly [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;
const pts = (...ps: P[]) => ps.map((p) => `${r1(p[0])},${r1(p[1])}`).join(' ');

/** a four-point sparkle, pinched to its centre */
export const star = (x: number, y: number, r: number) =>
  `M${r1(x)} ${r1(y - r)}Q${r1(x)} ${r1(y)} ${r1(x + r)} ${r1(y)}Q${r1(x)} ${r1(y)} ${r1(x)} ${r1(y + r)}Q${r1(x)} ${r1(y)} ${r1(x - r)} ${r1(y)}Q${r1(x)} ${r1(y)} ${r1(x)} ${r1(y - r)}Z`;

/** the box's frame on the board (the renders are 960 × 1122), its foot on the board's floor */
export const BOX = { left: 229, top: 100, width: 342, height: 400 } as const;
/** where the light comes out: the middle of the open box's mouth */
export const MOUTH: P = [400, 222];
/** where the coin rests, above the mouth */
const COIN: P = [400, 66];
/** Robot Santa's frame on the board (the cut-out is 720 × 1096, the first frame of his fedora-tip
    clip), left of the box, his sack just behind its left edge, his knees at the floor */
export const SANTA = { left: -112.7, top: -21.2, width: 356.1, height: 541.9 } as const;
/** the gifts at the mouth of his sack, where the box is thrown from */
export const SACK: P = [174, 115];

export const art = (name: string) => `${import.meta.env.BASE_URL}xmas/${name}`;
const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;

/** sparkles that burst out of the open box as its lid flies, and twinkle after */
const SPARKS: readonly [number, number, number][] = [
  [306, 128, 15],
  [512, 104, 19],
  [348, 40, 10],
  [470, 30, 12],
  [556, 196, 10],
  [254, 204, 9],
  [404, -6, 8],
];

/** the chips around the box, as the Golden Ticket's stage pills: Leo's words, brightest first */
const CHIPS = [
  { word: 'Rewards', x: 86, y: 50 },
  { word: 'Bonuses', x: 91, y: 68 },
  { word: 'Prizes', x: 85, y: 85 },
];

/** the RTX mark, 32.85 × 16.97, as in the favicon */
const MARK = [
  'M8.375 10.1057H8.37305V15.4309C8.37302 16.2813 7.68344 16.9709 6.83301 16.9709H5.06934C4.58429 16.9709 4.12762 16.742 3.83691 16.3538L0.307617 11.6389C0.108284 11.3726 5.94423e-05 11.0487 0 10.7161V10.0413C3.95559e-05 9.19085 0.689618 8.50122 1.54004 8.50122H8.375V10.1057Z',
  'M4.17532 3.14357L14.1041 15.9261C14.3958 16.3017 14.8447 16.5214 15.3202 16.5214H17.0367C17.8871 16.5214 18.5765 15.832 18.5765 14.9815V8.86801C18.5765 8.5263 18.4629 8.1943 18.2535 7.92429L12.719 0.788522C12.4274 0.412451 11.9782 0.192383 11.5022 0.192383H5.39143C4.54098 0.192383 3.85156 0.881805 3.85156 1.73225V2.19896C3.85156 2.54105 3.96547 2.8734 4.17532 3.14357Z',
  'M18.3516 7.87219V2.14624C18.3516 1.68975 18.4971 1.24515 18.7671 0.877032C19.1714 0.325716 19.8141 0 20.4978 0H21.2769C21.9602 0 22.6039 0.320107 23.0163 0.864875L32.4099 13.2747C32.6967 13.6537 32.852 14.116 32.852 14.5913V14.6596C32.852 15.1761 32.6575 15.6736 32.3072 16.053C31.9183 16.4744 31.371 16.714 30.7976 16.714H25.7926C25.125 16.714 24.4942 16.4083 24.0805 15.8845L18.821 9.22415C18.5169 8.83911 18.3516 8.36281 18.3516 7.87219Z',
];

/** the RTX coin that rises out of the open box: a lavender-silver face, a bevelled rim and the
    mark in the RTX indigo, with a glow of its own */
export function Coin({ x, y, r, uid }: { x: number; y: number; r: number; uid: string }) {
  const k = (r * 1.04) / 32.85;
  const id = (n: string) => `gx-${n}-${uid}`;
  return (
    <g className="gx-coin" data-ox={x} data-oy={y}>
      <defs>
        <radialGradient id={id('cglow')}>
          <stop offset="0" stopColor="#e4e4ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#c9caff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id('crim')} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#b9bbf8" />
          <stop offset="1" stopColor="#5658e6" />
        </linearGradient>
        <radialGradient id={id('cface')} cx="0.36" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#ececff" />
          <stop offset="1" stopColor="#b3b5f4" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 2} fill={`url(#${id('cglow')})`} />
      <circle cx={x} cy={r1(y + r * 0.1)} r={r} fill="#2a2aa6" />
      <circle cx={x} cy={y} r={r} fill={`url(#${id('crim')})`} />
      <circle cx={x} cy={y} r={r1(r * 0.84)} fill={`url(#${id('cface')})`} />
      <circle className="gx-coinRing" cx={x} cy={y} r={r1(r * 0.72)} />
      <g transform={`translate(${r1(x - 16.43 * k)} ${r1(y - 8.49 * k)}) scale(${k.toFixed(4)})`}>
        {MARK.map((d) => (
          <path key={d.slice(0, 12)} className="gx-coinMark" d={d} />
        ))}
      </g>
      <ellipse className="gx-coinShine" cx={r1(x - r * 0.3)} cy={r1(y - r * 0.42)} rx={r1(r * 0.36)} ry={r1(r * 0.14)} transform={`rotate(-28 ${r1(x - r * 0.3)} ${r1(y - r * 0.42)})`} />
    </g>
  );
}

/** the open box's sparkles */
export function Sparks() {
  return (
    <g className="gx-sparks">
      {SPARKS.map(([x, y, s]) => (
        <path key={`${x}-${y}`} className="gx-spark" data-ox={x} data-oy={y} d={star(x, y, s)} />
      ))}
    </g>
  );
}

/** the light along a ray, `d` board units from the mouth: near white and brightest at the mouth,
    lavender and faint by 162, nothing by 360 */
const lightAt = (d: number) => (d < 162 ? 0.62 - (0.38 * d) / 162 : Math.max(0, 0.24 * (1 - (d - 162) / 198)));
/** and every ray fades to nothing at its own tip, over the last 45% of it, so no ray ends in an edge */
const tipFade = (f: number) => (f < 0.55 ? 1 : 0.5 + 0.5 * Math.cos((Math.PI * (f - 0.55)) / 0.45));
const RAY_STOPS = [0, 0.15, 0.3, 0.45, 0.55, 0.65, 0.75, 0.85, 0.93, 1];
const mix = (a: P, k: number) => a[0] + (a[1] - a[0]) * k;
/** #f1f1ff at the mouth turning #c9caff by 162 */
const rayColour = (d: number) => {
  const k = Math.min(1, d / 162);
  const c = [mix([241, 201], k), mix([241, 202], k), 255].map((n) => Math.round(n).toString(16).padStart(2, '0'));
  return `#${c.join('')}`;
};

/** the light out of the box's mouth: a glow and nine tapered rays, each fading to nothing along
    its own length */
function Rays({ uid }: { uid: string }) {
  const [mx, my] = MOUTH;
  const rays = [-66, -48, -31, -15, 0, 15, 31, 48, 66].map((deg, i) => {
    const len = i % 2 ? 250 : 340;
    const a = ((deg - 90) * Math.PI) / 180;
    const spread = i % 2 ? 0.05 : 0.075;
    const p1: P = [mx + Math.cos(a - spread) * len, my + Math.sin(a - spread) * len];
    const p2: P = [mx + Math.cos(a + spread) * len, my + Math.sin(a + spread) * len];
    const tip: P = [mx + Math.cos(a) * len, my + Math.sin(a) * len];
    return { deg, len, p1, p2, tip, id: `gx-ray-${uid}-${i}` };
  });
  return (
    <g className="gx-rays" data-ox={mx} data-oy={my}>
      <defs>
        {rays.map(({ id, len, tip }) => (
          <linearGradient key={id} id={id} gradientUnits="userSpaceOnUse" x1={mx} y1={my} x2={r1(tip[0])} y2={r1(tip[1])}>
            {RAY_STOPS.map((f) => (
              <stop key={f} offset={f} stopColor={rayColour(f * len)} stopOpacity={(lightAt(f * len) * tipFade(f)).toFixed(3)} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id={`gx-mouth-${uid}`} gradientUnits="userSpaceOnUse" cx={mx} cy={my - 30} r="190">
          <stop offset="0" stopColor="#f4f4ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#c9caff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={mx} cy={my - 30} rx="190" ry="160" fill={`url(#gx-mouth-${uid})`} />
      {rays.map(({ deg, id, p1, p2 }) => (
        <polygon key={deg} fill={`url(#${id})`} points={pts([mx - 6, my], p1, p2, [mx + 6, my])} />
      ))}
    </g>
  );
}

/** the three chips, set round the box like the ticket's stage pills */
export function Chips() {
  return (
    <div className="gx-chips">
      {CHIPS.map(({ word, x, y }, i) => (
        <span key={word} className="gx-chip" style={{ '--cx': `${x}%`, '--cy': `${y}%` } as CSSProperties}>
          <span className="gx-pill" data-step={i}>
            {i === 0 && (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1 9.3 6.7 15 8 9.3 9.3 8 15 6.7 9.3 1 8 6.7 6.7Z" />
              </svg>
            )}
            {word}
            <i className="gx-sheen" />
          </span>
        </span>
      ))}
    </div>
  );
}

/** The Mystery Box on its board: the halo, the light, Robot Santa, the box (shut, open, lid), the
    coin, the sparkles and the chips. `lead` loads its images first (the popup, which opens the page). */
export function Gifts({ className = '', lead = false }: { className?: string; lead?: boolean }) {
  // the popup and the slide each draw the box: their gradients need their own ids
  const uid = useId().replace(/:/g, '');
  const frame: CSSProperties = {
    left: pct(BOX.left, 800),
    top: pct(BOX.top, 520),
    width: pct(BOX.width, 800),
    height: pct(BOX.height, 520),
  };
  const santa: CSSProperties = {
    left: pct(SANTA.left, 800),
    top: `calc(${pct(SANTA.top, 520)} + var(--santa-dy, 0px))`,
    width: pct(SANTA.width, 800),
    height: pct(SANTA.height, 520),
  };
  const img = (name: string, cls: string) => <img className={cls} src={art(name)} alt="" draggable={false} decoding="async" fetchPriority={lead ? 'high' : 'auto'} />;
  return (
    <div className={`gx ${className}`} aria-hidden="true">
      <span className="gx-halo" />
      <svg className="gx-back" viewBox="0 0 800 520" overflow="visible">
        <defs>
          <radialGradient id={`gx-floor-${uid}`}>
            <stop offset="0" stopColor="#c9caff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#7476ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse className="gx-floor" data-ox="400" data-oy="494" cx="400" cy="494" rx="230" ry="30" fill={`url(#gx-floor-${uid})`} />
        <Rays uid={uid} />
      </svg>
      <img
        className="gx-santa"
        style={santa}
        src={art('santa.webp')}
        data-still={art('santa.webp')}
        data-loop={art('santa-tip.webp')}
        data-loop-small={art('santa-tip-s.webp')}
        alt=""
        draggable={false}
        decoding="async"
        fetchPriority={lead ? 'high' : 'auto'}
      />
      <div className="gx-box" style={frame}>
        <span className="gx-aura" />
        <div className="gx-squash">
          {img('box-shut.webp', 'gx-shut')}
          {img('box-open.webp', 'gx-open')}
        </div>
        {img('box-lid.webp', 'gx-lid')}
        <span className="gx-flash" />
      </div>
      <svg className="gx-front" viewBox="0 0 800 520" overflow="visible">
        <ellipse className="gx-ring" data-ox="400" data-oy="486" cx="400" cy="486" rx="150" ry="34" />
        <Sparks />
        <Coin x={COIN[0]} y={COIN[1]} r={38} uid={uid} />
      </svg>
      <Chips />
      <canvas className="gx-confetti" />
    </div>
  );
}

/** wait for the box and Santa to be decoded, but never longer than `ms`, so a slow line still gets
    the show, only with the art arriving late */
export function artReady(scope: Element, ms = 1600) {
  const imgs = Array.from(scope.querySelectorAll<HTMLImageElement>('.gx img'));
  return Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => undefined))), new Promise((r) => setTimeout(r, ms))]);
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
