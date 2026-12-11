export type Gsap = typeof import('gsap').gsap;
export type Timeline = ReturnType<Gsap['timeline']>;
import { BOXES } from './GiftScene';

/**
 * The Christmas Bonus's beats, shared by the popup and the hero slide. Both lay the scene out on
 * their own grid (the popup's 1101 wide, the slide's 605), so every place here is in that grid's
 * units and `unit` turns one into pixels.
 *
 * 1. The sleigh crosses the moon on an arc, glitter falling from its runner.
 * 2. As it passes over each box's place, the box drops from it, growing as it falls, and lands with
 *    a squash and a puff of snow.
 * 3. The big box's lid pops on its back edge and settles ajar; light, sparkles and an RTX coin come
 *    out of it.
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

/** the share of the flight at which the sleigh is over a point across the grid */
const tOver = (a: Arc, x: number) => (x - a.from[0]) / (a.to[0] - a.from[0]);

const origin = (el: Element) => `${el.getAttribute('data-ox')} ${el.getAttribute('data-oy')}`;

/** the open box at rest: lid ajar on its back edge, its light and sparkles out, the coin up */
export function ajar(gsap: Gsap, scope: Element) {
  const lid = scope.querySelector('.gx-box[data-box="mid"] .gx-lid');
  const rays = scope.querySelector('.gx-rays');
  if (lid) gsap.set(lid, { svgOrigin: origin(lid), x: 0, y: -26, rotation: -9 });
  if (rays) gsap.set(rays, { svgOrigin: origin(rays), scaleY: 1, opacity: 1 });
  const coin = scope.querySelector('.gx-coin');
  if (coin) gsap.set(coin, { svgOrigin: origin(coin) });
  gsap.set(scope.querySelectorAll('.gx-inside, .gx-spark, .gx-coin'), {
    opacity: 1,
    scale: 1,
    y: 0,
  });
}

/** what the open box does while it waits: the light breathes, sparkles twinkle, the coin bobs */
export function idle(gsap: Gsap, scope: Element, delay = 0) {
  const rays = scope.querySelector('.gx-rays');
  const sparks = scope.querySelectorAll('.gx-spark');
  if (rays)
    gsap.to(rays, {
      opacity: 0.55,
      duration: 1.6,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay,
    });
  sparks.forEach((s, i) => {
    gsap.set(s, { svgOrigin: origin(s) });
    gsap.to(s, {
      scale: 0.35,
      opacity: 0.3,
      duration: 0.9 + (i % 3) * 0.25,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: delay + i * 0.27,
    });
  });
  const coin = scope.querySelector('.gx-coin');
  if (coin)
    gsap.to(coin, {
      y: -9,
      duration: 1.9,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay,
    });
  // the sky's stars twinkle on their own clocks
  scope.querySelectorAll<HTMLElement>('.xsky i').forEach((s, i) => {
    gsap.to(s, {
      opacity: 0.25,
      scale: 0.6,
      duration: 1.2 + (i % 4) * 0.35,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: delay + (i % 7) * 0.31,
    });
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
  /** the sleigh's drawn width in grid units, for where its runner is */
  sleighWidth: number;
};

/** The whole scene in, from an empty sky. Returns the timeline, which ends with the box open. */
export function sceneIn(gsap: Gsap, scope: Element, o: SceneOptions): Timeline {
  const tl = gsap.timeline();
  const { arc, spot, unit, dur } = o;
  const board = spot.width / 800;

  // 1. the sleigh crosses, tipping with its arc, its reindeer galloping
  if (o.sleigh) {
    const s = o.sleigh;
    const p = { t: 0 };
    const place = () => {
      const a = arcAt(arc, p.t);
      gsap.set(s, { x: a.x * unit, y: a.y * unit, rotation: a.deg * 0.55 });
    };
    tl.set(s, { autoAlpha: 1, xPercent: -50, yPercent: -50 }, 0);
    tl.fromTo(p, { t: 0 }, { t: 1, duration: dur, ease: 'none', onUpdate: place, onStart: place }, 0);
    tl.set(s, { autoAlpha: 0 }, dur);
    // front legs swing from the shoulder, back legs from the hip, against each other
    s.querySelectorAll<SVGElement>('.xs-leg').forEach((leg, i) => {
      const front = leg.dataset.leg === 'front';
      tl.fromTo(
        leg,
        {
          rotation: front ? -14 : 12,
          transformOrigin: front ? '0% 0%' : '100% 0%',
        },
        {
          rotation: front ? 12 : -12,
          duration: 0.15,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: Math.ceil(dur / 0.15),
          delay: Math.floor(i / 2) * 0.05,
        },
        0,
      );
    });
    // glitter falls from the runner, a beat behind it
    o.glitter.forEach((g) => {
      const t = Number(g.dataset.t);
      tl.fromTo(g, { opacity: 0, scale: 0.4, y: 0 }, { opacity: 1, scale: 1, duration: 0.1, ease: 'power2.out' }, t * dur + 0.06);
      tl.to(
        g,
        {
          opacity: 0,
          scale: 0.2,
          y: 26 * unit,
          duration: 1.1,
          ease: 'power1.in',
        },
        t * dur + 0.16,
      );
    });
  }

  // 2. each box drops from the sleigh as it passes over the box's place
  BOXES.forEach((b) => {
    const g = scope.querySelector(`.gx-box[data-box="${b.id}"]`);
    if (!g) return;
    const x = spot.left + b.fx * board;
    const t = Math.min(0.95, Math.max(0, tOver(arc, x)));
    const at = t * dur;
    const from = arcAt(arc, t).y + o.sleighWidth * 0.14;
    const rest = spot.top + b.fy * board;
    const fall = (from - rest) / board;
    gsap.set(g, { svgOrigin: origin(g) });
    tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none' }, at);
    tl.fromTo(g, { y: fall }, { y: 0, duration: 0.62, ease: 'power2.in' }, at);
    tl.fromTo(
      g,
      {
        scale: 0.28,
        rotation: b.id === 'left' ? -14 : b.id === 'right' ? 12 : -6,
      },
      { scale: 1, rotation: 0, duration: 0.62, ease: 'power1.out' },
      at,
    );
    land(tl, g, at + 0.62);
  });

  // 3. the big box opens
  const mid = BOXES.find((b) => b.id === 'mid')!;
  openBox(gsap, tl, scope, tOver(arc, spot.left + mid.fx * board) * dur + 0.62 + 0.5);
  return tl;
}

/** a box hits the ground: it squashes, springs back, and kicks up a puff of snow */
function land(tl: Timeline, g: Element, at: number) {
  tl.to(g, { scaleX: 1.08, scaleY: 0.88, duration: 0.09, ease: 'power2.out' }, at);
  tl.to(g, { scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.42)' }, at + 0.09);
  g.querySelectorAll('.gx-puff circle').forEach((c, i) => {
    const dir = i % 2 ? 1 : -1;
    tl.fromTo(
      c,
      {
        opacity: 0.9,
        x: 0,
        y: 0,
        scale: 0.6,
        svgOrigin: `${c.getAttribute('cx')} ${c.getAttribute('cy')}`,
      },
      {
        opacity: 0,
        x: dir * (26 + i * 9),
        y: -(10 + (i % 3) * 10),
        scale: 1.5,
        duration: 0.7,
        ease: 'power2.out',
      },
      at - 0.02,
    );
  });
}

/** the big box bursts open at `pop`: the lid shivers, flies and drops back ajar, light, a ring,
    sparkles and the coin come out */
function openBox(gsap: Gsap, tl: Timeline, scope: Element, pop: number) {
  const lid = scope.querySelector('.gx-box[data-box="mid"] .gx-lid');
  const rays = scope.querySelector('.gx-rays');
  const inside = scope.querySelector('.gx-inside');
  const coin = scope.querySelector('.gx-coin');
  const sparks = scope.querySelectorAll('.gx-spark');
  if (lid) {
    gsap.set(lid, { svgOrigin: origin(lid) });
    // it shivers, as if something inside is pushing, then flies up and drops back ajar
    tl.to(lid, { rotation: 1.6, duration: 0.05, ease: 'none', yoyo: true, repeat: 5 }, pop - 0.34);
    tl.to(lid, { y: -96, rotation: -16, duration: 0.3, ease: 'power3.out' }, pop);
    tl.to(lid, { y: -26, rotation: -9, duration: 0.75, ease: 'bounce.out' }, pop + 0.3);
  }
  if (inside) tl.fromTo(inside, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, pop);
  // the burst: a ring of light thrown out flat across the ground, and the whole box kicks
  const ring = scope.querySelector('.gx-ring');
  if (ring) {
    gsap.set(ring, { svgOrigin: origin(ring) });
    tl.fromTo(ring, { scale: 0.2, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.9, ease: 'power2.out' }, pop + 0.02);
  }
  const box = scope.querySelector('.gx-box[data-box="mid"]');
  if (box) {
    tl.to(box, { scaleY: 0.94, scaleX: 1.04, duration: 0.08, ease: 'power2.out' }, pop - 0.06);
    tl.to(box, { scaleY: 1, scaleX: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' }, pop + 0.02);
  }
  if (rays) {
    gsap.set(rays, { svgOrigin: origin(rays) });
    tl.fromTo(rays, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.7, ease: 'power3.out' }, pop + 0.04);
  }
  if (coin) gsap.set(coin, { svgOrigin: origin(coin) });
  if (coin) tl.fromTo(coin, { opacity: 0, y: 70, scale: 0.5 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }, pop + 0.1);
  sparks.forEach((s, i) => {
    gsap.set(s, { svgOrigin: origin(s) });
    tl.fromTo(s, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(3)' }, pop + 0.12 + i * 0.05);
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
