import type { Electric } from '../tokenLaunch/electric';
import type { Gsap, Timeline } from '../xmas/motion';

/**
 * The Airdrop Pass's beats on the dashboard card, the website popup's own, with its picked drop
 * (Filip, 21 Dec, "Go with 3 please"). The ticket rises and traces in on its wire. The parachute
 * comes in past the camera, large and out of focus, falls into its place through a puff of cloud on
 * the ticket's top rim and settles in lime sparks. Meanwhile the bullseye's rings light from the
 * outside in; as it arrives over them the crate's light finds the middle, a ring of air runs out over
 * the grass and the stub's chevrons light down. The coins (coins.ts) pop out at `POP`.
 *
 * It never shakes the card and never flashes.
 */
export const LAND = 2.4;
export const POP = 2.45;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

const make = (host: Element, cls: string, style: Partial<CSSStyleDeclaration> = {}) => {
  const s = document.createElement('span');
  s.className = cls;
  s.setAttribute('aria-hidden', 'true');
  Object.assign(s.style, style);
  host.appendChild(s);
  return s;
};

export function dropIn(tl: Timeline, el: HTMLElement, wire: () => Electric | null) {
  const ticket = el.querySelector<HTMLElement>('.aat');
  const sway = el.querySelector<HTMLElement>('.aat__sway');
  if (!ticket || !sway) return;

  // the cloud banks part from the middle, the ticket rises and its wire runs round it once
  tl.from('.apass__bank--l, .apass__lap--l', { xPercent: 16, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0);
  tl.from('.apass__bank--r, .apass__lap--r', { xPercent: -16, opacity: 0, duration: 1.8, ease: 'power2.out' }, 0);
  tl.from('.launch__spot', { opacity: 0, y: 16, scale: 0.96, duration: 0.8, ease: 'power3.out' }, 0.25);
  const trace = { p: 0 };
  wire()?.setDraw(0);
  tl.to(trace, { p: 1, duration: 1.1, ease: 'power1.inOut', onUpdate: () => wire()?.setDraw(trace.p) }, 0.3);
  tl.set('.aat__chev', { opacity: 0 }, 0);

  // the bullseye's rings call it in, the outside one first
  [1, 2, 3].forEach((n) => tl.from(`.bull__light--${n}`, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.45 + n * 0.25));

  // through the camera, the canopy already open
  tl.set('.aat__drop', { autoAlpha: 0 }, 0);
  tl.set('.aat__drop', { autoAlpha: 1 }, 0.8);
  tl.fromTo('.aat__drop', { yPercent: -40, scale: 2.1, filter: 'blur(14px)' }, { yPercent: 0, scale: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power3.out', clearProps: 'filter,scale' }, 0.8);
  tl.fromTo('.aat__sway', { rotation: 9 }, { rotation: 0, duration: 1.5, ease: 'power3.out' }, 0.8);
  // the puff of cloud on the top rim it passes through, parting round it
  const puffL = make(ticket, 'aat__rimCloud aat__rimCloud--l');
  const puffR = make(ticket, 'aat__rimCloud aat__rimCloud--r');
  tl.fromTo([puffL, puffR], { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, 0.7);
  tl.to(puffL, { xPercent: -70, opacity: 0, duration: 1.1, ease: 'power2.out' }, 1.15);
  tl.to(puffR, { xPercent: 70, opacity: 0, duration: 1.1, ease: 'power2.out' }, 1.15);
  tl.add(() => [puffL, puffR].forEach((p) => p.remove()), LAND);
  tl.add(() => wire()?.surge(1.8), 1.5);
  // lime sparks off the canopy as it settles, unseen until then (immediateRender would show all 22,
  // stacked as one dot on the canopy, from the start)
  const w = sway.offsetWidth || 260;
  const sparks = Array.from({ length: 22 }, (_, i) => {
    const s = make(sway, 'aat__spark', { left: '50%', top: '30%', opacity: '0' });
    const a = (i / 22) * Math.PI * 2 + rnd(-0.2, 0.2);
    const r = w * rnd(0.3, 0.75);
    tl.fromTo(s, { x: 0, y: 0, scale: rnd(0.8, 1.4), opacity: 1 }, { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.8 + r * 0.25, scale: 0.2, opacity: 0, duration: rnd(0.6, 0.9), ease: 'power3.out', immediateRender: false }, 1.95);
    return s;
  });
  tl.add(() => sparks.forEach((s) => s.remove()), 2.95);
  // and it sways to a stop
  tl.to('.aat__sway', { rotation: -2.5, duration: 0.4, ease: 'sine.inOut' }, 2.35);
  tl.to('.aat__sway', { rotation: 1.5, duration: 0.45, ease: 'sine.inOut' }, 2.75);
  tl.to('.aat__sway', { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, 3.2);

  // it is over the target
  tl.from('.bull__light--4', { opacity: 0, duration: 0.8, ease: 'power2.in' }, LAND - 0.8);
  tl.from('.aat__beam', { opacity: 0, duration: 0.6, ease: 'power2.out' }, LAND - 0.5);
  tl.fromTo('.aat__wave', { opacity: 0.9, scale: 0.2 }, { opacity: 0, scale: 1.5, duration: 1.2, ease: 'power1.out', immediateRender: false }, LAND - 0.1);
  tl.add(() => wire()?.surge(2.4), LAND + 0.02);
  tl.fromTo('.aat__chev', { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.12 }, LAND + 0.1);
}

/** While it waits, from `at`: the parachute floats and sways a little, its light brightening as it
    dips, the rings run in towards the middle, the chevrons pulse down every few seconds and the wire
    surges. */
export function idle(gsap: Gsap, wire: () => Electric | null, at: number) {
  gsap.to('.aat__drop', { y: -6, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: at });
  gsap.to('.bull__light--4, .aat__beam', { opacity: 0.64, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: at });
  gsap
    .timeline({ repeat: -1, repeatDelay: 1.6, delay: at + 0.4 })
    .to('.bull__light--1, .bull__light--2, .bull__light--3', { opacity: 0.35, duration: 0.3, ease: 'power1.in', stagger: 0.22 }, 0)
    .to('.bull__light--1, .bull__light--2, .bull__light--3', { opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.22 }, 0.3);
  gsap.to('.aat__sway', { rotation: 2, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: at });
  gsap
    .timeline({ repeat: -1, repeatDelay: 1.8, delay: at + 0.4 })
    .to('.aat__chev', { opacity: 0.35, duration: 0.25, ease: 'power1.in', stagger: 0.12 })
    .to('.aat__chev', { opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.12 }, 0.25);
  gsap.timeline({ repeat: -1, repeatDelay: 3.2, delay: at + 1.6 }).add(() => wire()?.surge(1.8));
}
