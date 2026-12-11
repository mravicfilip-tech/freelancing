export type Gsap = typeof import('gsap').gsap;
export type Timeline = ReturnType<Gsap['timeline']>;
import { BOX } from './GiftScene';

/**
 * The Christmas Bonus's beats, shared by the popup, the hero slide and (copied) the dashboard card.
 * Each lays the scene out on its own grid (the popup's 1101 wide, the slide's 605), so every place
 * here is in that grid's units and `unit` turns one into pixels.
 *
 * 1. The sleigh gallops across the moon on an arc, glitter falling from its runner.
 * 2. As its sack passes over the box's place, the Mystery Box drops from it, growing as it falls,
 *    and lands in a glow with a squash.
 * 3. It shivers, then bursts: a white flash at the mouth, the lid flies off and hangs in the light,
 *    rays pour out, a ring runs across the floor, the RTX coin rises, sparkles and the chips pop.
 */

export type Pt = readonly [number, number];
/** a quadratic arc; with `via` halfway across, the sleigh crosses at an even speed */
export type Arc = { from: Pt; via: Pt; to: Pt };
/** where the gift board (800 × 520) sits on the grid */
export type Spot = { left: number; top: number; width: number };

export function arcAt(a: Arc, t: number) {
  const u = 1 - t;
  const x = u * u * a.from[0] + 2 * u * t * a.via[0] + t * t * a.to[0];
  const y = u * u * a.from[1] + 2 * u * t * a.via[1] + t * t * a.to[1];
  const dx = 2 * u * (a.via[0] - a.from[0]) + 2 * t * (a.to[0] - a.via[0]);
  const dy = 2 * u * (a.via[1] - a.from[1]) + 2 * t * (a.to[1] - a.via[1]);
  return { x, y, deg: (Math.atan2(dy, dx) * 180) / Math.PI };
}

/** the share of the flight at which the sleigh's centre is over a point across the grid */
const tOver = (a: Arc, x: number) => (x - a.from[0]) / (a.to[0] - a.from[0]);
/** the sleigh image is 640 × 271, flying right: the sack sits this share of its width behind its
    centre, the runner this share below it */
const SACK_BACK = 0.33;
const RUNNER_DOWN = 0.13;

const origin = (el: Element) => `${el.getAttribute('data-ox')} ${el.getAttribute('data-oy')}`;

/** the lid at rest: off the box, up and to the right, tipped, hanging in the light */
const LID_REST = { xPercent: 56, yPercent: -24, rotation: 18, scale: 0.8 };

/** the open box at rest: the lid off, the light, the coin, the sparkles and the chips out */
export function ajar(gsap: Gsap, scope: Element) {
  gsap.set(scope.querySelectorAll('.gx-shut'), { autoAlpha: 0 });
  gsap.set(scope.querySelectorAll('.gx-open'), { autoAlpha: 1 });
  gsap.set(scope.querySelectorAll('.gx-lid'), { autoAlpha: 1, ...LID_REST });
  scope.querySelectorAll('.gx-rays, .gx-coin, .gx-spark').forEach((el) => gsap.set(el, { svgOrigin: origin(el) }));
  gsap.set(scope.querySelectorAll('.gx-rays, .gx-coin, .gx-spark'), { opacity: 1, scale: 1, scaleY: 1, y: 0 });
  gsap.set(scope.querySelectorAll('.gx-chip'), { opacity: 1, scale: 1, y: 0 });
  gsap.set(scope.querySelectorAll('.gx-halo'), { opacity: 1, scale: 1 });
}

/** what the open box does while it waits: the light breathes, the lid hangs, sparkles twinkle,
    the coin bobs, the chips drift, the stars twinkle */
export function idle(gsap: Gsap, scope: Element, delay = 0) {
  const rays = scope.querySelector('.gx-rays');
  if (rays) gsap.to(rays, { opacity: 0.6, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay });
  const halo = scope.querySelector('.gx-halo');
  if (halo) gsap.to(halo, { opacity: 0.75, scale: 0.97, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay });
  const lid = scope.querySelector('.gx-lid');
  if (lid) gsap.to(lid, { yPercent: LID_REST.yPercent - 3, rotation: LID_REST.rotation - 3, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay });
  scope.querySelectorAll('.gx-spark').forEach((s, i) => {
    gsap.set(s, { svgOrigin: origin(s) });
    gsap.to(s, { scale: 0.35, opacity: 0.3, duration: 0.9 + (i % 3) * 0.25, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + i * 0.27 });
  });
  const coin = scope.querySelector('.gx-coin');
  if (coin) gsap.to(coin, { y: -9, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1, delay });
  scope.querySelectorAll('.gx-pill').forEach((p, i) => {
    gsap.to(p, { yPercent: i % 2 ? 14 : -14, duration: 1.8 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + i * 0.2 });
  });
  // the sky's stars twinkle on their own clocks
  scope.querySelectorAll<HTMLElement>('.xsky i').forEach((s, i) => {
    gsap.to(s, { opacity: 0.25, scale: 0.6, duration: 1.2 + (i % 4) * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + (i % 7) * 0.31 });
  });
}

export type SceneOptions = {
  /** the element the grid belongs to: the sleigh and the glitter are laid on it */
  sleigh: HTMLElement | null;
  glitter: HTMLElement[];
  arc: Arc;
  spot: Spot;
  /** grid units to pixels */
  unit: number;
  /** the sleigh's flight, in seconds */
  dur: number;
  /** the sleigh's width in grid units, for where its sack and runner are */
  sleighWidth: number;
};

/** The whole scene in, from an empty sky. Returns the timeline, which ends with the box open. */
export function sceneIn(gsap: Gsap, scope: Element, o: SceneOptions): Timeline {
  const tl = gsap.timeline();
  const { arc, spot, unit, dur } = o;
  const board = spot.width / 800;

  // 1. the sleigh gallops across, tipping a little with its arc (its legs run in the loop itself)
  if (o.sleigh) {
    const s = o.sleigh;
    const p = { t: 0 };
    const place = () => {
      const a = arcAt(arc, p.t);
      gsap.set(s, { x: a.x * unit, y: a.y * unit, rotation: a.deg * 0.45 });
    };
    // it fades in and out at the ends, so it never pops on or off at a wide screen's edge
    tl.set(s, { xPercent: -50, yPercent: -50 }, 0);
    tl.fromTo(s, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' }, 0);
    tl.fromTo(p, { t: 0 }, { t: 1, duration: dur, ease: 'none', onUpdate: place, onStart: place }, 0);
    tl.to(s, { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, dur - 0.3);
    // glitter falls from the runner, which trails the sleigh's centre by the sack's offset
    const lag = (o.sleighWidth * SACK_BACK) / (arc.to[0] - arc.from[0]);
    o.glitter.forEach((g) => {
      const t = Number(g.dataset.t) + lag;
      if (t > 1) return;
      tl.fromTo(g, { opacity: 0, scale: 0.4, y: 0 }, { opacity: 1, scale: 1, duration: 0.1, ease: 'power2.out' }, t * dur + 0.04);
      tl.to(g, { opacity: 0, scale: 0.2, y: 26 * unit, duration: 1.1, ease: 'power1.in' }, t * dur + 0.14);
    });
  }

  // 2. the box drops from the sack as it passes over the box's place
  const box = scope.querySelector<HTMLElement>('.gx-box');
  const x = spot.left + 400 * board;
  const t = Math.min(0.9, Math.max(0, tOver(arc, x + o.sleighWidth * SACK_BACK)));
  const at = t * dur;
  if (box) {
    const from = arcAt(arc, t).y + o.sleighWidth * RUNNER_DOWN;
    const rest = spot.top + (BOX.top + BOX.height / 2) * board;
    const fall = (from - rest) * unit;
    tl.fromTo(box, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ease: 'none' }, at);
    // it falls in its own light, which hands over to the halo as it lands
    const aura = box.querySelector('.gx-aura');
    if (aura) {
      tl.fromTo(aura, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none' }, at);
      tl.to(aura, { opacity: 0, duration: 0.7, ease: 'power1.out' }, at + 0.7);
    }
    tl.fromTo(box, { y: fall, scale: 0.26, rotation: -10 }, { y: 0, scale: 1, rotation: 0, duration: 0.66, ease: 'power2.in' }, at);
    land(gsap, tl, scope, at + 0.66);
  }

  // 3. it bursts open
  openBox(gsap, tl, scope, at + 0.66 + 0.62);
  return tl;
}

/** the box hits the floor: it squashes on its base and the floor lights up under it */
function land(gsap: Gsap, tl: Timeline, scope: Element, at: number) {
  const squash = scope.querySelector('.gx-squash');
  if (squash) {
    gsap.set(squash, { transformOrigin: '50% 100%' });
    tl.to(squash, { scaleX: 1.07, scaleY: 0.9, duration: 0.09, ease: 'power2.out' }, at);
    tl.to(squash, { scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.42)' }, at + 0.09);
  }
  const floor = scope.querySelector('.gx-floor');
  if (floor) {
    gsap.set(floor, { svgOrigin: origin(floor) });
    tl.fromTo(floor, { opacity: 0, scaleX: 0.5 }, { opacity: 1, scaleX: 1, duration: 0.35, ease: 'power2.out' }, at - 0.02);
    tl.to(floor, { opacity: 0.55, duration: 0.8, ease: 'power1.out' }, at + 0.4);
  }
  const halo = scope.querySelector('.gx-halo');
  if (halo) tl.fromTo(halo, { opacity: 0, scale: 0.8 }, { opacity: 0.55, scale: 1, duration: 0.7, ease: 'power2.out' }, at);
}

/** the burst at `pop`: the box shivers, a flash, the lid flies, the light, the ring, the coin, the
    sparkles and the chips */
function openBox(gsap: Gsap, tl: Timeline, scope: Element, pop: number) {
  const squash = scope.querySelector('.gx-squash');
  const shut = scope.querySelector('.gx-shut');
  const open = scope.querySelector('.gx-open');
  const lid = scope.querySelector('.gx-lid');
  const flash = scope.querySelector('.gx-flash');
  const rays = scope.querySelector('.gx-rays');
  const ring = scope.querySelector('.gx-ring');
  const coin = scope.querySelector('.gx-coin');
  const halo = scope.querySelector('.gx-halo');
  // something inside is pushing
  if (squash) {
    tl.to(squash, { rotation: 1.8, duration: 0.05, ease: 'none', yoyo: true, repeat: 7 }, pop - 0.44);
    tl.to(squash, { scaleY: 0.93, scaleX: 1.04, duration: 0.08, ease: 'power2.out' }, pop - 0.06);
    tl.to(squash, { scaleY: 1, scaleX: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' }, pop + 0.02);
  }
  // the shut render gives way to the open one with its real lid on, under the flash
  if (shut) tl.set(shut, { autoAlpha: 0 }, pop);
  if (open) tl.set(open, { autoAlpha: 1 }, pop);
  if (lid) {
    tl.set(lid, { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: 0, scale: 1 }, pop);
    tl.to(lid, { xPercent: 32, yPercent: -50, rotation: 34, duration: 0.34, ease: 'power3.out' }, pop);
    tl.to(lid, { ...LID_REST, duration: 0.9, ease: 'back.out(1.4)' }, pop + 0.34);
  }
  if (flash) {
    tl.fromTo(flash, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.1, duration: 0.08, ease: 'power2.out' }, pop - 0.02);
    tl.to(flash, { opacity: 0, scale: 1.5, duration: 0.6, ease: 'power2.out' }, pop + 0.06);
  }
  if (halo) tl.to(halo, { opacity: 1, scale: 1.06, duration: 0.25, ease: 'power2.out' }, pop);
  if (halo) tl.to(halo, { scale: 1, duration: 0.8, ease: 'power2.inOut' }, pop + 0.25);
  if (ring) {
    gsap.set(ring, { svgOrigin: origin(ring) });
    tl.fromTo(ring, { scale: 0.3, opacity: 0.9 }, { scale: 2.4, opacity: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, pop + 0.02);
  }
  if (rays) {
    gsap.set(rays, { svgOrigin: origin(rays) });
    tl.fromTo(rays, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.7, ease: 'power3.out' }, pop + 0.04);
  }
  if (coin) {
    gsap.set(coin, { svgOrigin: origin(coin) });
    tl.fromTo(coin, { opacity: 0, y: 150, scale: 0.4 }, { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'back.out(1.6)' }, pop + 0.1);
  }
  scope.querySelectorAll('.gx-spark').forEach((s, i) => {
    gsap.set(s, { svgOrigin: origin(s) });
    tl.fromTo(s, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(3)' }, pop + 0.12 + i * 0.05);
  });
  scope.querySelectorAll('.gx-chip').forEach((c, i) => {
    tl.fromTo(c, { opacity: 0, scale: 0.6, y: 10 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(2.2)' }, pop + 0.4 + i * 0.12);
  });
}

/** glitter places along the arc, a little under it, as shares of the flight */
export const glitterAlong = (a: Arc, n: number, below: number) =>
  Array.from({ length: n }, (_, i) => {
    const t = 0.04 + (i / (n - 1)) * 0.92;
    const p = arcAt(a, t);
    return {
      t,
      x: p.x + ((i * 37) % 23) - 11,
      y: p.y + below + ((i * 53) % 19) - 9,
      r: 3 + ((i * 29) % 5),
    };
  });
