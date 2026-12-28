import type { Gsap, Timeline } from '../xmas/motion';

/**
 * The popup's beats. The field's rings light from the outside in, the parachute comes in past the
 * camera, large and out of focus, as the Airdrop Pass's own drop does (Filip, 21 Dec, "Go with 3
 * please"), and settles over the bullseye with its light on the grass. It is arriving, so it never
 * touches down: it hangs there, and the rings keep calling it in.
 */
export const HERE = 2.05;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export function arrive(tl: Timeline, el: HTMLElement) {
  const ground = el.querySelector<HTMLElement>('.abuy__ground')!;

  tl.from('.abuy__dim', { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0);
  tl.from('.abuy__panel', { opacity: 0, y: 8, scale: 0.96, duration: 0.45, ease: 'power3.out' }, 0.05);
  tl.from('.abuy__copy > *', { opacity: 0, y: 8, duration: 0.5, ease: 'power3.out', stagger: 0.08 }, 0.25);
  tl.from('.abuy__close', { opacity: 0, scale: 0.8, duration: 0.35, ease: 'back.out(2)' }, 0.4);

  // the rings light, the outside one first
  tl.from('.bull__light--1', { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.35);
  tl.from('.bull__light--2', { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.6);
  tl.from('.bull__light--3', { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.85);

  // the drop, through the camera
  tl.set('.abuy__drop', { autoAlpha: 0 }, 0);
  tl.set('.abuy__drop', { autoAlpha: 1 }, 0.55);
  tl.fromTo('.abuy__drop', { yPercent: -58, scale: 2.1, filter: 'blur(14px)' }, { yPercent: 0, scale: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power3.out', clearProps: 'filter,scale' }, 0.55);
  tl.fromTo('.abuy__sway', { rotation: 9 }, { rotation: 0, duration: 1.5, ease: 'power3.out' }, 0.55);
  tl.to('.abuy__sway', { rotation: -2.5, duration: 0.4, ease: 'sine.inOut' }, HERE);
  tl.to('.abuy__sway', { rotation: 1.5, duration: 0.45, ease: 'sine.inOut' }, HERE + 0.4);
  tl.to('.abuy__sway', { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, HERE + 0.85);

  // its light finds the target, and its air runs out over the grass
  tl.from('.bull__light--4', { opacity: 0, duration: 0.8, ease: 'power2.in' }, 1.1);
  tl.from('.abuy__beam', { opacity: 0, duration: 0.6, ease: 'power2.out' }, 1.5);
  tl.fromTo('.abuy__wave', { opacity: 0.9, scale: 0.2 }, { opacity: 0, scale: 1.5, duration: 1.2, ease: 'power1.out', immediateRender: false }, HERE - 0.25);
  const w = ground.offsetWidth;
  const bits = Array.from({ length: 28 }, (_, i) => {
    const s = document.createElement('span');
    s.className = 'abuy__bit';
    ground.appendChild(s);
    const a = (i / 28) * Math.PI * 2 + rnd(-0.15, 0.15);
    const r = w * rnd(0.32, 0.62);
    tl.fromTo(
      s,
      { x: Math.cos(a) * w * 0.1, y: Math.sin(a) * w * 0.03, scale: rnd(0.7, 1.3), opacity: 1 },
      { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.27 - rnd(6, 40), scale: 0.25, opacity: 0, duration: rnd(0.8, 1.2), ease: 'power3.out', immediateRender: false },
      HERE - 0.15,
    );
    return s;
  });
  tl.add(() => bits.forEach((s) => s.remove()), HERE + 1.2);
}

/** While it waits: it floats, its light brightens as it dips, and the rings run in towards the middle. */
export function hover(gsap: Gsap, at: number) {
  const float = { duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: at };
  gsap.to('.abuy__drop', { y: -8, ...float });
  gsap.to('.bull__light--4', { opacity: 0.66, ...float });
  gsap.to('.abuy__beam', { opacity: 0.6, ...float });
  gsap.to('.abuy__sway', { rotation: 2, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: at });
  gsap
    .timeline({ repeat: -1, repeatDelay: 1.6, delay: at + 0.4 })
    .to('.bull__light--1, .bull__light--2, .bull__light--3', { opacity: 0.35, duration: 0.3, ease: 'power1.in', stagger: 0.22 }, 0)
    .to('.bull__light--1, .bull__light--2, .bull__light--3', { opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.22 }, 0.3);
}
