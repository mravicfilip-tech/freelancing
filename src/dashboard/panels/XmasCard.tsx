import { useEffect, useRef, type ReactNode } from 'react';
import { XMAS } from '../xmas/content';
import { Gifts, Sky, Snow, artReady } from '../xmas/GiftScene';
import { ajar, idle, sceneIn } from '../xmas/motion';
import '../xmas/GiftScene.css';

/** A tick on the dashboard's confirming green, as on the Golden Ticket card. */
function Tick() {
  return (
    <svg className="gold__tick" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.8 10.3 8.6 13 14.2 7.2" />
    </svg>
  );
}

/**
 * The Christmas Bonus card: the AMA card's shape, with the website popup's night on its stage. On
 * the left, what it is, three ticked points and the way to buy; on the right the moon, the stars
 * and the snow, Robot Santa and the Mystery Box: Santa rises, throws the box out of his sack, and it
 * lands and bursts open in confetti; then Santa tips his fedora while it waits. It plays the first
 * time the card comes into view. With reduced motion it is simply there, open.
 */
export function XmasCard({ active = true, nav }: { active?: boolean; nav?: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const field = el.querySelector<HTMLElement>('.xmas__field')!;
    const unhold = () => void delete field.dataset.phase;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let ctx: gsap.Context | undefined;

    const play = () =>
      Promise.all([import('gsap'), artReady(el)]).then(
        ([{ gsap }]) => {
          if (cancelled) return;
          ctx = gsap.context(() => {
            if (still) {
              ajar(gsap, el);
              unhold();
              return;
            }
            // started two frames after the card is first shown, so its first paint lands before the motion
            const tl = gsap.timeline({ paused: true });
            tl.from('.xmas__moon', { scale: 0.96, opacity: 0, duration: 1.2, ease: 'power3.out' }, 0);
            tl.add(sceneIn(gsap, el), 0.2);
            tl.from('.launch__info > :not(.gold__ticks)', { y: 12, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 0);
            tl.from('.gold__ticks li', { x: -10, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.12 }, 1.2);
            tl.from('.gold__tick', { scale: 0.4, duration: 0.5, ease: 'back.out(2.4)', stagger: 0.12, transformOrigin: '50% 50%' }, 1.2);
            tl.from('.xmas__buy', { scale: 0.9, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 1.6);
            idle(gsap, el, 4.1);
            gsap.to('.xmas__float', { y: -5, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 4.1 });
            unhold();
            requestAnimationFrame(() => requestAnimationFrame(() => tl.play()));
          }, el);
        },
        unhold,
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
  }, []);

  return (
    <section ref={root} className="card launch xmas" data-active={active || undefined} aria-labelledby="xmas-title">
      <div className="launch__info">
        <div className="promo__top">
          <p className="launch__kicker xmas__kicker">
            <svg className="xmas__flake" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 1.5v17M2.6 5.75l14.8 8.5M2.6 14.25l14.8-8.5M7.6 2.9 10 5.3l2.4-2.4M7.6 17.1 10 14.7l2.4 2.4" />
            </svg>
            <span className="xmas__kickerText">
              {XMAS.badge}
              <span className="xmas__kickerLead"> · With every buy</span>
            </span>
          </p>
          {nav}
        </div>
        <h2 className="flash__title" id="xmas-title">
          {XMAS.title}
        </h2>
        <p className="flash__copy">{XMAS.copy}</p>

        <ul className="gold__ticks">
          <li>
            <Tick />
            <span>A Mystery Box with every $RTX buy</span>
          </li>
          <li>
            <Tick />
            <span>Exclusive RTX rewards, bonuses and prizes inside</span>
          </li>
          <li>
            <Tick />
            <span>For Christmas only, from 12 December</span>
          </li>
        </ul>

        <div className="flash__code launch__stub">
          <span className="gold__stub-text">
            <span className="flash__code-label">With every buy</span>
            <span className="launch__when">+1 BOX</span>
          </span>
          <a className="copy launch__reserve xmas__buy" href="#buy">
            {XMAS.cta}
            <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
              <path d="M3 8h9M8.5 4 12.5 8 8.5 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* the popup's night, on a stage of its own */}
      <div className="launch__field xmas__field" data-phase="mint" aria-hidden="true">
        <Sky count={30} seed={9} />
        <Snow className="xsnow--far" count={40} seed={21} size={[1.5, 3]} speed={0.8} />
        <span className="xmas__moon" />
        <div className="launch__spot">
          <div className="xmas__float">
            <Gifts />
          </div>
        </div>
      </div>
    </section>
  );
}
