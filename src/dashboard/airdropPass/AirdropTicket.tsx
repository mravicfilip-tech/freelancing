import { useEffect, useId, useRef, type RefObject } from 'react';
import { electric, fromPolyline, type Electric } from '../tokenLaunch/electric';
import { INDIGO_WIRE } from '../tokenLaunch/motion';
import { Coin } from '../xmas/GiftScene';
import { BullseyeField } from './BullseyeField';
import './AirdropTicket.css';

/**
 * Leo's RTX Airdrop Pass ticket (his dashboard mock, 21 Dec), copied from the website's popup and
 * hero slide (FigmaHero/airdrop/AirdropTicket.tsx) so the two sites show one ticket: a deep indigo card with rounded
 * corners, a notch top and bottom where the stub tears off along a dotted line, the Remittix mark
 * and name top left, three chevrons pointing down on the stub. The card is drawn in its own
 * 1000 × 540 units and is a window on the drop's landing field (Filip 28 Dec, "this should be
 * updated with bullseye too"): star dust, two small clouds passing, and low in it the field at night
 * with the bullseye, the one in the popup after a purchase (BullseyeField.tsx).
 *
 * Over it hangs the hero, a tech cargo parachute with the lime RTX crate, rendered photoreal in the
 * robot Santa's finish (Weave, 21 Dec). It is two layers of one picture, the rig (canopy, lines and
 * harness) and the crate, so the canopy can open on its own; its crown crosses the card's top rim.
 * It hangs just over the bullseye, its light on the grass, and RTX coins pop out of it and orbit. The dashboard's electric wire
 * (electric.ts) runs on the card's outline in the wallet's violet.
 */

export const W = 1000;
export const H = 540;
const R = 52; // corners
const X = 740; // where the stub tears off
const N = 38; // the notches

/** the card's outline, clockwise from the top left */
export const OUTER = `M${R} 0H${X - N}A${N} ${N} 0 0 0 ${X + N} 0H${W - R}A${R} ${R} 0 0 1 ${W} ${R}V${H - R}A${R} ${R} 0 0 1 ${W - R} ${H}H${X + N}A${N} ${N} 0 0 0 ${X - N} ${H}H${R}A${R} ${R} 0 0 1 0 ${H - R}V${R}A${R} ${R} 0 0 1 ${R} 0Z`;

/** the same outline as points, for the wire */
const POINTS: [number, number][] = (() => {
  const pts: [number, number][] = [];
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 6));
    for (let i = 0; i < n; i++) pts.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]);
  };
  const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
    const n = Math.max(6, Math.round((Math.abs(a1 - a0) * r) / 6));
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  };
  line(R, 0, X - N, 0);
  arc(X, 0, N, Math.PI, 0);
  line(X + N, 0, W - R, 0);
  arc(W - R, R, R, -Math.PI / 2, 0);
  line(W, R, W, H - R);
  arc(W - R, H - R, R, 0, Math.PI / 2);
  line(W - R, H, X + N, H);
  arc(X, H, N, 0, -Math.PI);
  line(X - N, H, R, H);
  arc(R, H - R, R, Math.PI / 2, Math.PI);
  line(0, H - R, 0, R);
  arc(R, R, R, Math.PI, (3 * Math.PI) / 2);
  return pts;
})();

/** fine lines fanning out of the middle of the card, as on Leo's ticket */
const RAYS = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const cx = 420;
  const cy = 300;
  return `M${cx + Math.cos(a) * 60} ${cy + Math.sin(a) * 60}L${cx + Math.cos(a) * 900} ${cy + Math.sin(a) * 900}`;
});

/** the Remittix mark (WalletPhone's Mark), as paths so it sits in the card's own units */
const MARK = [
  'M8.375 10.1057H8.37305V15.4309C8.37302 16.2813 7.68344 16.9709 6.83301 16.9709H5.06934C4.58429 16.9709 4.12762 16.742 3.83691 16.3538L0.307617 11.6389C0.108284 11.3726 5.94423e-05 11.0487 0 10.7161V10.0413C3.95559e-05 9.19085 0.689618 8.50122 1.54004 8.50122H8.375V10.1057Z',
  'M4.17532 3.14357L14.1041 15.9261C14.3958 16.3017 14.8447 16.5214 15.3202 16.5214H17.0367C17.8871 16.5214 18.5765 15.832 18.5765 14.9815V8.86801C18.5765 8.5263 18.4629 8.1943 18.2535 7.92429L12.719 0.788522C12.4274 0.412451 11.9782 0.192383 11.5022 0.192383H5.39143C4.54098 0.192383 3.85156 0.881805 3.85156 1.73225V2.19896C3.85156 2.54105 3.96547 2.8734 4.17532 3.14357Z',
  'M18.3516 7.87219V2.14624C18.3516 1.68975 18.4971 1.24515 18.7671 0.877032C19.1714 0.325716 19.8141 0 20.4978 0H21.2769C21.9602 0 22.6039 0.320107 23.0163 0.864875L32.4099 13.2747C32.6967 13.6537 32.852 14.116 32.852 14.5913V14.6596C32.852 15.1761 32.6575 15.6736 32.3072 16.053C31.9183 16.4744 31.371 16.714 30.7976 16.714H25.7926C25.125 16.714 24.4942 16.4083 24.0805 15.8845L18.821 9.22415C18.5169 8.83911 18.3516 8.36281 18.3516 7.87219Z',
];

/** star dust in the window's sky, fixed so every visit draws the same sky */
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return { x: Math.round(r(1) * 1000), y: Math.round(r(2) * 330), s: 0.6 + r(3) * 1.4, o: 0.2 + r(4) * 0.55 };
});

/** the RTX coins that pop out of the crate, by their place on the orbit (radians) */
export const COINS = [0.35, 1.9, 3.4, 4.9];
/** the orbit round the crate, in card units */
export const ORBIT = { cx: 490, cy: 352, rx: 208, ry: 44, r: 26 };
/** the crate's lid, where they pop out */
export const LID = 284;

/** the stub's three chevrons, top to bottom */
const CX = (X + W) / 2;
/** stacked 56 apart round the stub's middle (Filip, 21 Dec, "bring the chevrons closer together") */
const ROWS = [214, 270, 326];
const CHEVRONS = ROWS.map((y) => `M${CX - 34} ${y - 16}L${CX} ${y + 16}L${CX + 34} ${y - 16}`);

/** the lime wire's colours, from the README's lime */
const WIRE_LIME = { halo: [196, 232, 40], glow: [217, 242, 78], core: [240, 255, 160] };

/**
 * The box laid over the clouds where the ticket's lime wire runs, the ticket's own size and place
 * (pass its ref to AirdropTicket as `rim`), with a steady lime glow round the outline under the
 * crackling wire, so its light on the clouds is smooth (Filip, 21 Dec).
 */
export function TicketRim({ rimRef, className }: { rimRef: RefObject<HTMLDivElement | null>; className: string }) {
  return (
    <div ref={rimRef} className={className} aria-hidden="true">
      <svg className="aat__rimLight" viewBox={`0 0 ${W} ${H}`}>
        <path d={OUTER} />
      </svg>
    </div>
  );
}

const art = (name: string) => `${import.meta.env.BASE_URL}airdrop/${name}`;

/**
 * `rim` is a box the card lays over its clouds, sized and placed as the ticket: the lime wire runs
 * in it, so it glows over the clouds that lap the ticket's lower corners instead of under them.
 */
export function AirdropTicket({ ctl, drawn = true, rim }: { ctl?: RefObject<Electric | null>; drawn?: boolean; rim?: RefObject<HTMLDivElement | null> }) {
  const host = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);

  const id = useId().replace(/:/g, '');

  useEffect(() => {
    if (!host.current || !fx.current) return;
    const base = {
      pad: 0.12,
      shape: (w: number) => fromPolyline(POINTS.map(([x, y]) => [(x * w) / W, (y * w) / W])),
      amp: 0.4,
      surgeAmp: 0.35,
      halo: 0.7,
      sparks: false,
      arcs: 0.6,
      draw: drawn ? 1 : 0,
    };
    // the violet wire all the way round, and a lime one on the same outline, over the clouds, that
    // its canvas's mask shows only along the bottom and the lower sides (Filip, 21 Dec)
    const wires = [electric(fx.current, host.current, { ...base, palette: INDIGO_WIRE })];
    let lime: HTMLCanvasElement | null = null;
    if (rim?.current) {
      lime = document.createElement('canvas');
      lime.className = 'aat__fx aat__fxLime';
      lime.setAttribute('aria-hidden', 'true');
      rim.current.appendChild(lime);
      wires.push(electric(lime, rim.current, { ...base, palette: WIRE_LIME, halo: 1, amp: 0.45 }));
    }
    const e: Electric = {
      burst: (n, at) => wires.forEach((w) => w.burst(n, at)),
      surge: (k) => wires.forEach((w) => w.surge(k)),
      setDraw: (p) => wires.forEach((w) => w.setDraw(p)),
      setRunning: (on) => wires.forEach((w) => w.setRunning(on)),
      stop: () => wires.forEach((w) => w.stop()),
    };
    if (ctl) ctl.current = e;
    return () => {
      e.stop();
      lime?.remove();
      if (ctl) ctl.current = null;
    };
    // the wire is made once; `drawn` only sets where its trace starts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctl]);

  return (
    <div ref={host} className="aat">
      <span className="aat__aura" aria-hidden="true" />
      <div className="aat__window" style={{ clipPath: `url(#${id}c)` }} aria-hidden="true">
        <svg className="aat__sky" viewBox={`0 0 ${W} ${H}`}>
          <defs>
          <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b1268" />
            <stop offset="0.55" stopColor="#0e0a3e" />
            <stop offset="1" stopColor="#080628" />
          </linearGradient>
          <radialGradient id={`${id}glow`} cx="0.42" cy="0.56" r="0.5">
            <stop offset="0" stopColor="#6a4cff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#6a4cff" stopOpacity="0" />
          </radialGradient>
          </defs>
          <rect width={W} height={H} fill={`url(#${id}bg)`} />
          <rect width={W} height={H} fill={`url(#${id}glow)`} />
          <g className="aat__rays">
            {RAYS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g className="aat__stars">
            {STARS.map(({ x, y, s, o }) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={s} opacity={o} />
            ))}
          </g>
          {/* two small clouds passing high in the window */}
          <image className="aat__wisp aat__wisp--a" href={art('cloud-s.webp')} x="90" y="96" width="190" height="150" />
          <image className="aat__wisp aat__wisp--b" href={art('cloud-m.webp')} x="560" y="176" width="150" height="129" />
        </svg>
        {/* the field, the ring of air the drop sends over it, and the crate's light on its way down */}
        <BullseyeField className="aat__field" sizes="540px" />
        <span className="aat__mist" />
        <span className="aat__wave" />
        <span className="aat__beam" />
      </div>
      <svg className="aat__card" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <clipPath id={`${id}c`} clipPathUnits="objectBoundingBox">
            <path d={OUTER} transform={`scale(${1 / W} ${1 / H})`} />
          </clipPath>
          <filter id={`${id}soft`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <path className="aat__tear" d={`M${X} ${N + 14}V${H - N - 14}`} />
        <g className="aat__brand" transform="translate(52 46)">
          <g transform="scale(1.7)">
            {MARK.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <text x="70" y="28">
            Remittix
          </text>
        </g>
        <g className="aat__chevs">
          <defs>
            <filter id={`${id}cg`} x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
          {CHEVRONS.map((d) => (
            <g key={d} className="aat__chev">
              <path className="aat__chevGlow" d={d} filter={`url(#${id}cg)`} />
              <path className="aat__chevTube" d={d} />
              <path className="aat__chevCore" d={d} />
            </g>
          ))}
        </g>
        <path className="aat__rimGlow" d={OUTER} filter={`url(#${id}soft)`} />
        <path className="aat__rim" d={OUTER} />
      </svg>
      {/* each coin is drawn twice, behind and in front of the crate, and shows on the side of the
          orbit it is on */}
      <svg className="aat__coins aat__coins--back" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {COINS.map((a, i) => (
          <g key={a} className="aat__coin" data-i={i}>
            <Coin x={0} y={0} r={ORBIT.r} uid={`${id}back${i}`} />
          </g>
        ))}
      </svg>
      <div className="aat__drop">
        <div className="aat__sway">
          <span className="aat__puff" aria-hidden="true" />
          <img className="aat__art aat__rig" src={art('hero-rig.webp')} alt="" draggable={false} decoding="async" />
          <img className="aat__art aat__crate" src={art('hero-crate.webp')} alt="" draggable={false} decoding="async" />
        </div>
      </div>
      <svg className="aat__coins aat__coins--front" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {COINS.map((a, i) => (
          <g key={a} className="aat__coin" data-i={i}>
            <Coin x={0} y={0} r={ORBIT.r} uid={`${id}front${i}`} />
          </g>
        ))}
      </svg>
      <canvas ref={fx} className="aat__fx" aria-hidden="true" />
    </div>
  );
}
