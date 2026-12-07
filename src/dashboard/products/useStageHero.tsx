import { useEffect, useRef, useState } from 'react';
import { electric, fromPolyline, type Electric } from '../tokenLaunch/electric';
import { rounded } from '../tokenLaunch/OnAir';
import { useTheme, wireLook } from '../tokenLaunch/wireLook';

export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The stage hero that Markets and PayFi open on, in Earn's shape (EarnHero keeps its own copy of
 * this, so Earn does not move): the indigo wire round the glass card, running only while the hero
 * is on screen, and the entrance the first time it is seen. The card rises in the dark while the
 * wire traces its edge, then `parts` (the card's own contents) come up, the ticks arrive, and the
 * wire surges now and then after that. With reduced motion everything is simply there.
 *
 * The field holds `data-phase="charge"` in its markup, so nothing of the card's contents shows
 * before the entrance takes over; this removes it.
 */
export function useStageHero(parts: string) {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const wire = useRef<Electric | null>(null);
  const drawn = useRef(false);
  const theme = useTheme();
  /** true once the card has lit: its figures may count from then on */
  const [live, setLive] = useState(false);

  // the wire round the card, in the theme's colours
  useEffect(() => {
    if (!host.current || !fx.current) return;
    const e = electric(fx.current, host.current, {
      ...wireLook(host.current, theme, 0.6),
      pad: 0.12,
      shape: (w, h) => fromPolyline(rounded(w, h, (w * 22) / 400)),
      unit: (w) => w / 420,
      amp: 0.3,
      surgeAmp: 0.3,
      halo: 0.55,
      sparks: false,
      draw: drawn.current ? 1 : 0,
      tip: 'comet',
    });
    wire.current = e;
    return () => {
      e.stop();
      wire.current = null;
    };
  }, [theme]);

  // it only runs while it is on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => wire.current?.setRunning(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the entrance, the first time it is seen
  useEffect(() => {
    const el = root.current;
    const field = el?.querySelector<HTMLElement>('.ehero__field');
    if (!el || !field) return;
    const unhold = () => void delete field.dataset.phase;
    const done = () => {
      drawn.current = true;
      wire.current?.setDraw(1);
      unhold();
      setLive(true);
    };
    if (still()) {
      done();
      return;
    }
    let cancelled = false;
    let ctx: gsap.Context | undefined;

    const play = () =>
      import('gsap').then(
        ({ gsap }) => {
          if (cancelled) return;
          ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.from('.ehero__halo', { scale: 0.7, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0);
            tl.from('.ehero__info > :not(.gold__ticks)', { y: 12, opacity: 0, duration: 0.6, stagger: 0.07, clearProps: 'transform,opacity' }, 0);
            // the card rises in the dark while the wire traces its edge
            tl.from('.ecalc', { y: 24, rotationY: -18, opacity: 0, transformPerspective: 1200, duration: 0.9, clearProps: 'transform,opacity' }, 0.1);
            const trace = { p: 0 };
            tl.to(trace, { p: 1, duration: 1.1, ease: 'power1.inOut', onUpdate: () => wire.current?.setDraw(trace.p) }, 0.2);
            tl.add(() => {
              drawn.current = true;
              setLive(true);
              wire.current?.surge(2);
            }, 1.15);
            // then it lights: its contents, then the ticks
            tl.from(parts, { y: 8, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity' }, 1.15);
            tl.from('.gold__ticks li', { x: -10, opacity: 0, duration: 0.5, stagger: 0.12, clearProps: 'transform,opacity' }, 1.2);
            tl.from('.gold__tick', { scale: 0.4, duration: 0.5, ease: 'back.out(2.4)', stagger: 0.12, transformOrigin: '50% 50%' }, 1.2);
            // the tweens above now hold their own start, so the stage can stop holding it
            unhold();
            // after that the wire surges now and then
            gsap.timeline({ repeat: -1, repeatDelay: 4.6, delay: 4 }).add(() => wire.current?.surge(1.2));
          }, el);
        },
        done,
      );

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        play();
      },
      { threshold: 0.35 },
    );
    io.observe(field);
    return () => {
      cancelled = true;
      io.disconnect();
      ctx?.revert();
    };
    // `parts` is a fixed selector per hero
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const surge = (k: number) => wire.current?.surge(k);
  return { root, host, fx, live, surge };
}

/** A figure that runs to its new value after the reader's own change, and lands at once when still. */
export function useCount(target: number, ms = 650) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (still()) {
      cur.current = target;
      setV(target);
      return;
    }
    const from = cur.current;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      cur.current = from + (target - from) * (1 - Math.pow(1 - k, 3));
      setV(cur.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

/**
 * Which way a live figure last moved, for its flash (it never counts). The direction holds until the
 * figure moves again, and a new `scope` (another pair picked) starts flat, so a switch does not flash.
 */
export function useDir(value: number, scope: string): 'up' | 'down' | 'flat' {
  const last = useRef({ value, scope, dir: 'flat' as 'up' | 'down' | 'flat' });
  const l = last.current;
  if (scope !== l.scope) last.current = { value, scope, dir: 'flat' };
  else if (value !== l.value) last.current = { value, scope, dir: value > l.value ? 'up' : 'down' };
  return last.current.dir;
}

/** A tick on the dashboard's confirming green, as on the slider's cards and Earn's hero. */
export function Tick() {
  return (
    <svg className="gold__tick" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.8 10.3 8.6 13 14.2 7.2" />
    </svg>
  );
}
