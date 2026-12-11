export type Gsap = typeof import('gsap').gsap;
export type Timeline = ReturnType<Gsap['timeline']>;
import { BOX, SACK } from './GiftScene';

/**
 * The Christmas Bonus's beats, shared by the popup, the hero slide and (copied) the dashboard card.
 * Everything happens on the gift board (800 × 520), so every place here is in board units and the
 * board's own width turns one into pixels.
 *
 * 1. Robot Santa rises into the night beside the box's place, tipping his fedora.
 * 2. He leans into a throw and the Mystery Box flies out of his sack on an arc, growing as it comes,
 *    and lands in a glow with a squash.
 * 3. It shivers, then bursts: a white flash at the mouth, the lid flies off and hangs in the light,
 *    rays pour out, a ring runs across the floor, the RTX coin rises, sparkles and the chips pop.
 */

export type Pt = readonly [number, number];
/** a quadratic arc */
export type Arc = { from: Pt; via: Pt; to: Pt };

export function arcAt(a: Arc, t: number) {
  const u = 1 - t;
  const x = u * u * a.from[0] + 2 * u * t * a.via[0] + t * t * a.to[0];
  const y = u * u * a.from[1] + 2 * u * t * a.via[1] + t * t * a.to[1];
  return { x, y };
}

/** the throw: out of the sack, up a little over the box's place and down onto it */
const THROW: Arc = { from: SACK, via: [318, -90], to: [BOX.left + BOX.width / 2, BOX.top + BOX.height / 2] };

const origin = (el: Element) => `${el.getAttribute('data-ox')} ${el.getAttribute('data-oy')}`;

/** the lid at rest: off the box, up and to the right, tipped, hanging in the light */
const LID_REST = { xPercent: 56, yPercent: -24, rotation: 18, scale: 0.8 };

/** the open box at rest: the lid off, the light, the coin, the sparkles and the chips out */
export function ajar(gsap: Gsap, scope: Element) {
  gsap.set(scope.querySelectorAll('.gx-santa'), { autoAlpha: 1, y: 0, scale: 1, rotation: 0 });
  gsap.set(scope.querySelectorAll('.gx-shut'), { autoAlpha: 0 });
  gsap.set(scope.querySelectorAll('.gx-open'), { autoAlpha: 1 });
  gsap.set(scope.querySelectorAll('.gx-lid'), { autoAlpha: 1, ...LID_REST });
  scope.querySelectorAll('.gx-rays, .gx-coin, .gx-spark').forEach((el) => gsap.set(el, { svgOrigin: origin(el) }));
  gsap.set(scope.querySelectorAll('.gx-rays, .gx-coin, .gx-spark'), { opacity: 1, scale: 1, scaleY: 1, y: 0 });
  gsap.set(scope.querySelectorAll('.gx-chip'), { opacity: 1, scale: 1, y: 0 });
  gsap.set(scope.querySelectorAll('.gx-halo'), { opacity: 1, scale: 1 });
}

/** what the open box does while it waits: Santa sways, the light breathes, the lid hangs, sparkles
    twinkle, the coin bobs, the chips drift, the stars twinkle */
export function idle(gsap: Gsap, scope: Element, delay = 0) {
  const santa = scope.querySelector('.gx-santa');
  if (santa) {
    gsap.set(santa, { transformOrigin: '50% 100%' });
    gsap.to(santa, { rotation: 0.7, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay });
  }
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

/** The whole scene in, from an empty night. Returns the timeline, which ends with the box open. */
export function sceneIn(gsap: Gsap, scope: Element): Timeline {
  const tl = gsap.timeline();
  const board = scope.querySelector<HTMLElement>('.gx');
  const px = (board?.clientWidth ?? 800) / 800;

  // 1. Santa rises into the night, then leans into the throw and back
  const santa = scope.querySelector('.gx-santa');
  if (santa) {
    gsap.set(santa, { transformOrigin: '50% 100%' });
    tl.fromTo(santa, { autoAlpha: 0, y: 8, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' }, 0);
    tl.to(santa, { rotation: -1.6, duration: 0.2, ease: 'power2.in' }, 0.62);
    tl.to(santa, { rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' }, 0.82);
  }

  // 2. the box flies out of his sack on its arc and lands on its place
  const at = 0.8;
  const fly = 0.78;
  const box = scope.querySelector<HTMLElement>('.gx-box');
  if (box) {
    const p = { t: 0 };
    const place = () => {
      const a = arcAt(THROW, p.t);
      gsap.set(box, { x: (a.x - THROW.to[0]) * px, y: (a.y - THROW.to[1]) * px });
    };
    tl.fromTo(box, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: 'none' }, at);
    tl.fromTo(p, { t: 0 }, { t: 1, duration: fly, ease: 'none', onUpdate: place, onStart: place, immediateRender: false }, at);
    tl.fromTo(box, { scale: 0.22, rotation: -24 }, { scale: 1, rotation: 0, duration: fly, ease: 'sine.out' }, at);
    // it flies in its own light, which hands over to the halo as it lands
    const aura = box.querySelector('.gx-aura');
    if (aura) {
      tl.fromTo(aura, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none' }, at);
      tl.to(aura, { opacity: 0, duration: 0.7, ease: 'power1.out' }, at + fly);
    }
    land(gsap, tl, scope, at + fly);
  }

  // 3. it bursts open
  openBox(gsap, tl, scope, at + fly + 0.62);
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
