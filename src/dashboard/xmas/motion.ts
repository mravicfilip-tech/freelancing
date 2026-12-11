export type Gsap = typeof import('gsap').gsap;
export type Timeline = ReturnType<Gsap['timeline']>;
import { BOX, MOUTH, SACK } from './GiftScene';

/**
 * The Christmas Bonus's beats, shared by the popup, the hero slide and (copied) the dashboard card.
 * Everything happens on the gift board (800 × 520), so every place here is in board units and the
 * board's own width turns one into pixels.
 *
 * 1. Robot Santa rises into the night beside the box's place.
 * 2. He winds up and throws: the Mystery Box flies out of his sack on an arc, growing as it comes,
 *    and lands in a glow with one soft squash.
 * 3. It swells twice, then bursts: a white flash at the mouth, the lid sails off and hangs in the
 *    light, rays pour out, a ring runs across the floor, confetti flies, the RTX coin rises,
 *    sparkles and the pills come out.
 * 4. While it waits Santa tips his fedora (a keyed Kling loop that takes over from his still once it
 *    has decoded), the light breathes and the pills move together.
 *
 * Every move is one eased stroke: no elastic wobble and no shake, so nothing jitters.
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

/** how the pills come out and wait, for the review build: `?pills=1`, `2` or `3`, 1 by default.
    1 out of the light, 2 a cascade with a sheen, 3 lifted by the light with a pulse. */
export const PILLS: 1 | 2 | 3 = (() => {
  if (typeof location === 'undefined') return 1;
  const v = new URLSearchParams(location.search).get('pills');
  return v === '2' ? 2 : v === '3' ? 3 : 1;
})();

/** Santa shows his still, the first frame of his fedora-tip loop */
function santaStill(img: HTMLImageElement) {
  const still = img.dataset.still;
  if (still && img.getAttribute('src') !== still) img.src = still;
}

/** after `delay`, once it has decoded, Santa's loop takes over from his still (its first frame), the
    small one on a narrow board */
function santaLoop(gsap: Gsap, img: HTMLImageElement, delay: number) {
  const board = img.closest<HTMLElement>('.gx');
  const src = board && board.clientWidth < 420 ? img.dataset.loopSmall : img.dataset.loop;
  if (!src) return;
  const pre = new Image();
  pre.src = src;
  gsap.delayedCall(delay, () => {
    pre.decode().then(
      () => {
        if (img.isConnected && img.getAttribute('src') === img.dataset.still) img.src = src;
      },
      () => undefined,
    );
  });
}

/** the open box at rest: the lid off, the light, the coin, the sparkles and the pills out */
export function ajar(gsap: Gsap, scope: Element) {
  scope.querySelectorAll<HTMLImageElement>('.gx-santa').forEach(santaStill);
  gsap.set(scope.querySelectorAll('.gx-santa'), { autoAlpha: 1, y: 0, scale: 1, rotation: 0 });
  gsap.set(scope.querySelectorAll('.gx-shut'), { autoAlpha: 0 });
  gsap.set(scope.querySelectorAll('.gx-open'), { autoAlpha: 1 });
  gsap.set(scope.querySelectorAll('.gx-lid'), { autoAlpha: 1, ...LID_REST });
  scope.querySelectorAll('.gx-rays, .gx-coin, .gx-spark').forEach((el) => gsap.set(el, { svgOrigin: origin(el) }));
  gsap.set(scope.querySelectorAll('.gx-rays, .gx-coin, .gx-spark'), { opacity: 1, scale: 1, scaleY: 1, y: 0 });
  gsap.set(scope.querySelectorAll('.gx-chip'), { opacity: 1, scale: 1, x: 0, y: 0 });
  gsap.set(scope.querySelectorAll('.gx-halo'), { opacity: 1, scale: 1 });
}

/** what the open box does while it waits: Santa tips his fedora and sways, the light breathes, the
    lid hangs, sparkles twinkle, the coin bobs, the pills move together, the stars twinkle */
export function idle(gsap: Gsap, scope: Element, delay = 0) {
  const santa = scope.querySelector<HTMLImageElement>('.gx-santa');
  if (santa) {
    gsap.set(santa, { transformOrigin: '50% 100%' });
    gsap.to(santa, { rotation: 0.5, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay });
    santaLoop(gsap, santa, delay);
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
  pillsWait(gsap, scope, delay);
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

  // 1. Santa rises into the night, winds up, throws and settles, in one swing
  const santa = scope.querySelector<HTMLImageElement>('.gx-santa');
  if (santa) {
    santaStill(santa);
    gsap.set(santa, { transformOrigin: '50% 100%' });
    tl.fromTo(santa, { autoAlpha: 0, y: 10, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }, 0);
    tl.to(santa, { rotation: 1.1, duration: 0.34, ease: 'sine.inOut' }, 0.36);
    tl.to(santa, { rotation: -1.8, duration: 0.2, ease: 'power2.out' }, 0.7);
    tl.to(santa, { rotation: 0, duration: 1, ease: 'sine.inOut' }, 0.9);
  }

  // 2. the box flies out of his sack on its arc and lands on its place
  const at = 0.74;
  const fly = 0.78;
  const box = scope.querySelector<HTMLElement>('.gx-box');
  if (box) {
    const p = { t: 0 };
    const place = () => {
      const a = arcAt(THROW, p.t);
      gsap.set(box, { x: (a.x - THROW.to[0]) * px, y: (a.y - THROW.to[1]) * px });
    };
    tl.fromTo(box, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ease: 'power1.out' }, at);
    tl.fromTo(p, { t: 0 }, { t: 1, duration: fly, ease: 'none', onUpdate: place, onStart: place, immediateRender: false }, at);
    tl.fromTo(box, { scale: 0.22, rotation: -24 }, { scale: 1, rotation: 0, duration: fly, ease: 'sine.out' }, at);
    // it flies in its own light, which hands over to the halo as it lands
    const aura = box.querySelector('.gx-aura');
    if (aura) {
      tl.fromTo(aura, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: 'none' }, at);
      tl.to(aura, { opacity: 0, duration: 0.7, ease: 'power1.out' }, at + fly);
    }
    land(gsap, tl, scope, at + fly);
  }

  // 3. it bursts open
  openBox(gsap, tl, scope, at + fly + 0.9);
  return tl;
}

/** the box hits the floor: one soft squash on its base, and the floor lights up under it */
function land(gsap: Gsap, tl: Timeline, scope: Element, at: number) {
  const squash = scope.querySelector('.gx-squash');
  if (squash) {
    gsap.set(squash, { transformOrigin: '50% 100%' });
    tl.to(squash, { scaleX: 1.06, scaleY: 0.91, duration: 0.1, ease: 'power2.out' }, at);
    tl.to(squash, { scaleX: 1, scaleY: 1, duration: 0.5, ease: 'back.out(1.8)' }, at + 0.1);
  }
  const floor = scope.querySelector('.gx-floor');
  if (floor) {
    gsap.set(floor, { svgOrigin: origin(floor) });
    tl.fromTo(floor, { opacity: 0, scaleX: 0.5 }, { opacity: 1, scaleX: 1, duration: 0.4, ease: 'power2.out' }, at - 0.02);
    tl.to(floor, { opacity: 0.55, duration: 0.8, ease: 'power1.out' }, at + 0.4);
  }
  const halo = scope.querySelector('.gx-halo');
  if (halo) tl.fromTo(halo, { opacity: 0, scale: 0.8 }, { opacity: 0.55, scale: 1, duration: 0.7, ease: 'power2.out' }, at);
}

/** the burst at `pop`: the box swells twice, a flash, the lid sails off, the light, the ring, the
    confetti, the coin, the sparkles and the pills */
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
  // something inside is pushing: it swells, then swells more, then gives
  if (squash) {
    tl.to(squash, { scaleY: 1.03, scaleX: 0.985, duration: 0.1, ease: 'sine.inOut', yoyo: true, repeat: 1 }, pop - 0.42);
    tl.to(squash, { scaleY: 1.055, scaleX: 0.97, duration: 0.16, ease: 'sine.in' }, pop - 0.2);
    tl.to(squash, { scaleY: 0.93, scaleX: 1.045, duration: 0.07, ease: 'power2.out' }, pop - 0.04);
    tl.to(squash, { scaleY: 1, scaleX: 1, duration: 0.65, ease: 'back.out(1.8)' }, pop + 0.03);
  }
  // the shut render gives way to the open one with its real lid on, under the flash
  if (shut) tl.set(shut, { autoAlpha: 0 }, pop);
  if (open) tl.set(open, { autoAlpha: 1 }, pop);
  // the lid sails up and over to its place in one arc: across and round on a long ease, up then
  // gently down, so it never changes speed with a jolt
  if (lid) {
    tl.set(lid, { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: 0, scale: 1 }, pop);
    tl.to(lid, { xPercent: LID_REST.xPercent, rotation: LID_REST.rotation, scale: LID_REST.scale, duration: 1.2, ease: 'expo.out' }, pop);
    tl.to(lid, { yPercent: -60, duration: 0.4, ease: 'power2.out' }, pop);
    tl.to(lid, { yPercent: LID_REST.yPercent, duration: 0.9, ease: 'sine.inOut' }, pop + 0.4);
  }
  if (flash) {
    tl.fromTo(flash, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.1, duration: 0.08, ease: 'power2.out' }, pop - 0.02);
    tl.to(flash, { opacity: 0, scale: 1.5, duration: 0.7, ease: 'power2.out' }, pop + 0.06);
  }
  if (halo) tl.to(halo, { opacity: 1, scale: 1.06, duration: 0.3, ease: 'power2.out' }, pop);
  if (halo) tl.to(halo, { scale: 1, duration: 0.9, ease: 'sine.inOut' }, pop + 0.3);
  if (ring) {
    gsap.set(ring, { svgOrigin: origin(ring) });
    tl.fromTo(ring, { scale: 0.3, opacity: 0.9 }, { scale: 2.4, opacity: 0, duration: 1, ease: 'power2.out', immediateRender: false }, pop + 0.02);
  }
  if (rays) {
    gsap.set(rays, { svgOrigin: origin(rays) });
    tl.fromTo(rays, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.9, ease: 'expo.out' }, pop + 0.04);
  }
  tl.call(() => confetti(scope), undefined, pop + 0.02);
  if (coin) {
    gsap.set(coin, { svgOrigin: origin(coin) });
    tl.fromTo(coin, { opacity: 0, y: 150, scale: 0.4 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'back.out(1.3)' }, pop + 0.1);
  }
  scope.querySelectorAll('.gx-spark').forEach((s, i) => {
    gsap.set(s, { svgOrigin: origin(s) });
    tl.fromTo(s, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.8)' }, pop + 0.14 + i * 0.05);
  });
  pillsOut(gsap, tl, scope, pop);
}

/** the pills come out of the burst at `pop`, in the review build's orchestration (`PILLS`) */
function pillsOut(gsap: Gsap, tl: Timeline, scope: Element, pop: number) {
  const chips = Array.from(scope.querySelectorAll<HTMLElement>('.gx-chip'));
  const board = scope.querySelector<HTMLElement>('.gx');
  const px = (board?.clientWidth ?? 800) / 800;
  if (PILLS === 1) {
    // out of the light: each is thrown from the box's mouth on a short arc to its place, the lowest
    // first, so no arc crosses a pill that has landed
    chips.slice().reverse().forEach((c, i) => {
      const end: Pt = [c.offsetLeft / px, c.offsetTop / px];
      const arc: Arc = { from: MOUTH, via: [(MOUTH[0] + end[0]) / 2 + 20, Math.min(MOUTH[1], end[1]) - 120], to: end };
      const p = { t: 0 };
      const place = () => {
        const a = arcAt(arc, p.t);
        gsap.set(c, { x: (a.x - end[0]) * px, y: (a.y - end[1]) * px });
      };
      const at = pop + 0.3 + i * 0.14;
      tl.fromTo(p, { t: 0 }, { t: 1, duration: 0.85, ease: 'power3.out', onUpdate: place, onStart: place, immediateRender: false }, at);
      tl.fromTo(c, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, at);
    });
  } else if (PILLS === 2) {
    // a cascade: they slide out from the box's side one under another, top first
    chips.forEach((c, i) => {
      tl.fromTo(c, { opacity: 0, x: -40 * px, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'expo.out', immediateRender: false }, pop + 0.42 + i * 0.11);
    });
  } else {
    // lifted by the light: they rise out of the floor glow, the lowest first
    chips
      .slice()
      .reverse()
      .forEach((c, i) => {
        tl.fromTo(c, { opacity: 0, y: 46 * px, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'expo.out', immediateRender: false }, pop + 0.2 + i * 0.13);
      });
  }
}

/** how the pills wait (`PILLS`): 1 one slow wave down the stack, 2 still with a sheen passing down
    them now and then, 3 a pulse running down them now and then */
function pillsWait(gsap: Gsap, scope: Element, delay: number) {
  const pills = Array.from(scope.querySelectorAll<HTMLElement>('.gx-pill'));
  if (PILLS === 1) {
    pills.forEach((p, i) => gsap.to(p, { yPercent: -12, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + i * 0.3 }));
  } else if (PILLS === 2) {
    const sheens = scope.querySelectorAll('.gx-sheen');
    gsap.set(sheens, { xPercent: -120, opacity: 1 });
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: delay + 0.4 });
    sheens.forEach((sh, i) => tl.fromTo(sh, { xPercent: -120 }, { xPercent: 120, duration: 0.9, ease: 'power2.inOut' }, i * 0.22));
  } else {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: delay + 0.4 });
    pills.forEach((p, i) => {
      tl.to(p, { scale: 1.06, duration: 0.28, ease: 'power2.out' }, i * 0.16);
      tl.to(p, { scale: 1, duration: 0.55, ease: 'sine.inOut' }, i * 0.16 + 0.28);
    });
  }
}

/** the confetti: white, the RTX lavenders and indigo, silver, and a little of the sack's gold and
    Santa's red, with how often each comes */
const PAPER: readonly [string, number][] = [
  ['#ffffff', 0.18],
  ['#e4e4ff', 0.14],
  ['#c9caff', 0.16],
  ['#9c9eff', 0.12],
  ['#4b4bf7', 0.12],
  ['#d6dcec', 0.1],
  ['#f3c969', 0.1],
  ['#e0464c', 0.08],
];

/** Confetti out of the open box's mouth, on the board's canvas (`.gx-confetti`), until the last
    piece has fallen and faded. The canvas is emptied and shrunk to nothing after. */
export function confetti(scope: Element) {
  const cv = scope.querySelector<HTMLCanvasElement>('.gx-confetti');
  const board = cv?.parentElement;
  const ctx = cv?.getContext('2d');
  if (!cv || !board || !ctx) return;
  const u = board.clientWidth / 800;
  const cw = cv.clientWidth;
  const ch = cv.clientHeight;
  if (!u || !cw || !ch) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  cv.width = Math.round(cw * dpr);
  cv.height = Math.round(ch * dpr);
  // the board's corner inside the canvas, in css pixels
  const ox = -cv.offsetLeft;
  const oy = -cv.offsetTop;
  const rnd = Math.random;
  const paper = () => {
    let r = rnd();
    for (const [c, w] of PAPER) if ((r -= w) <= 0) return c;
    return PAPER[0][0];
  };
  const pieces = Array.from({ length: board.clientWidth < 420 ? 70 : 130 }, () => {
    const a = ((-90 + (rnd() * 2 - 1) * 62) * Math.PI) / 180;
    const sp = 380 + rnd() * 560;
    return {
      x: MOUTH[0] + (rnd() * 2 - 1) * 60,
      y: MOUTH[1] + 10 + rnd() * 20,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      w: 7 + rnd() * 8,
      h: 4 + rnd() * 4,
      dot: rnd() < 0.18,
      r: rnd() * Math.PI * 2,
      vr: (rnd() * 2 - 1) * 9,
      f: rnd() * Math.PI * 2,
      vf: 6 + rnd() * 10,
      sway: rnd() * Math.PI * 2,
      c: paper(),
      life: 1.9 + rnd() * 1.1,
      t: 0,
    };
  });
  let last = performance.now();
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!cv.isConnected) return;
    ctx.setTransform(dpr * u, 0, 0, dpr * u, ox * dpr, oy * dpr);
    let alive = 0;
    for (const p of pieces) {
      p.t += dt;
      if (p.t >= p.life) continue;
      alive++;
      // up fast against a little air, down slower against more, fluttering side to side as it falls
      const falling = p.vy > 0;
      const drag = Math.exp(-(falling ? 2.6 : 1.2) * dt);
      p.vx *= drag;
      p.vy = p.vy * drag + 1250 * dt;
      p.x += (p.vx + (falling ? Math.sin(p.t * 4 + p.sway) * 40 : 0)) * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      p.f += p.vf * dt;
      ctx.globalAlpha = Math.max(0, Math.min(1, (p.life - p.t) / 0.5, p.t / 0.08));
      ctx.fillStyle = p.c;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.scale(1, Math.cos(p.f));
      if (p.dot) {
        ctx.beginPath();
        ctx.arc(0, 0, p.h * 0.75, 0, Math.PI * 2);
        ctx.fill();
      } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(step);
    else {
      cv.width = 0;
      cv.height = 0;
    }
  };
  requestAnimationFrame(step);
}
