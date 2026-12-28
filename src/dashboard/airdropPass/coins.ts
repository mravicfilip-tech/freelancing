import type { Gsap } from '../xmas/motion';
import { COINS, LID, ORBIT } from './AirdropTicket';

/**
 * The RTX coins round the crate (AirdropTicket's `.aat__coin`, drawn twice, behind and in front of
 * the crate). Returns a function that puts every coin where it is `t` seconds into the show: popping
 * out of the crate on an arc from `popAt`, then riding the orbit; with `popAt` null, on the orbit
 * from the start. Copied from the website, so both sites move their coins alike.
 */
export function coinPlacer(el: HTMLElement) {
  const front = Array.from(el.querySelectorAll<SVGGElement>('.aat__coins--front .aat__coin'));
  const back = Array.from(el.querySelectorAll<SVGGElement>('.aat__coins--back .aat__coin'));
  const crate = { x: ORBIT.cx, y: LID };
  const onOrbit = (a: number) => {
    const s = Math.sin(a);
    // the far side of the orbit is behind the crate: smaller and dimmer
    return { x: ORBIT.cx + Math.cos(a) * ORBIT.rx, y: ORBIT.cy + s * ORBIT.ry, scale: 0.86 + 0.14 * s, opacity: 0.62 + 0.38 * Math.max(0, s + 0.3) };
  };
  const placeCoins = (gsap: Gsap, t: number, popAt: number | null) => {
    front.forEach((f, i) => {
      // the near half of the orbit (and the pop, which rises in front) shows the front copy
      const behind = Math.sin(COINS[i] + t * 0.42) < 0 && (popAt === null || t - popAt - i * 0.09 > 0.75);
      const c = behind ? back[i] : f;
      gsap.set(behind ? f : back[i], { opacity: 0 });
      const a0 = COINS[i] + t * 0.42;
      const o = onOrbit(a0);
      if (popAt === null) {
        gsap.set(c, { x: o.x, y: o.y, scale: o.scale, opacity: o.opacity, transformOrigin: '0 0' });
        return;
      }
      const p = Math.min(1, Math.max(0, (t - popAt - i * 0.09) / 0.75));
      if (p <= 0) {
        gsap.set(c, { opacity: 0 });
        return;
      }
      const e = 1 - Math.pow(1 - p, 3);
      const x = crate.x + (o.x - crate.x) * e;
      const y = crate.y + (o.y - crate.y) * e - Math.sin(Math.PI * p) * 128;
      gsap.set(c, { x, y, scale: 0.4 + (o.scale - 0.4) * e, opacity: Math.min(1, p * 3) * (1 - e) + o.opacity * e, transformOrigin: '0 0' });
    });
  };
  return placeCoins;
}
