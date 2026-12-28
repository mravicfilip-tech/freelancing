import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AIRDROP } from '../airdropPass/content';
import { AirdropTicket, TicketRim } from '../airdropPass/AirdropTicket';
import { coinPlacer } from '../airdropPass/coins';
import { POP, dropIn, idle } from '../airdropPass/drop';
import type { Electric } from '../tokenLaunch/electric';

/* the digits' own full stop is a plus below the line, which reads as a comma, so it is set apart */
const [dollars, cents] = AIRDROP.price.split('.');

const art = (name: string) => `${import.meta.env.BASE_URL}airdrop/${name}`;

/** the art the show waits for, never more than 1.6s */
const artReady = (el: Element) =>
  Promise.race([
    Promise.all(Array.from(el.querySelectorAll<HTMLImageElement>('.aat__art, .bull img')).map((i) => i.decode().catch(() => undefined))),
    new Promise((r) => setTimeout(r, 1600)),
  ]);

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
 * The RTX Airdrop Pass card: the Christmas card's shape, with the website popup's sky on its stage.
 * On the left, what it is, three ticked points and the delivery fee with the way to get it; on the
 * right Leo's ticket on its electric wire between the clouds, with the parachute and the RTX crate
 * in it. The first time the card comes into view the parachute drops in past the camera and the RTX
 * coins pop out into their orbit (airdropPass/drop.ts); after that it floats. With reduced motion it
 * is simply there, landed. Its wire and coins only run while the card is the one showing and on
 * screen.
 */
export function AirdropCard({ active = true, nav }: { active?: boolean; nav?: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const wire = useRef<Electric | null>(null);
  const rim = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const running = active && onScreen;
  const runs = useRef(running);

  useEffect(() => {
    runs.current = running;
    wire.current?.setRunning(running);
  }, [running]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const field = el.querySelector<HTMLElement>('.apass__field')!;
    const unhold = () => void delete field.dataset.phase;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let played = false;
    let ctx: gsap.Context | undefined;
    let stopCoins: (() => void) | undefined;

    const play = () =>
      Promise.all([import('gsap'), artReady(el)]).then(
        ([{ gsap }]) => {
          if (cancelled) return;
          const placeCoins = coinPlacer(el);
          ctx = gsap.context(() => {
            if (still) {
              wire.current?.setDraw(1);
              placeCoins(gsap, 0, null);
              unhold();
              return;
            }
            // started two frames after the card is first shown, so its first paint lands before the motion
            const tl = gsap.timeline({ paused: true });
            dropIn(tl, el, () => wire.current);
            tl.from('.launch__info > :not(.gold__ticks)', { y: 12, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07 }, 0);
            tl.from('.gold__ticks li', { x: -10, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.12 }, 1.2);
            tl.from('.gold__tick', { scale: 0.4, duration: 0.5, ease: 'back.out(2.4)', stagger: 0.12, transformOrigin: '50% 50%' }, 1.2);
            tl.from('.launch__reserve', { scale: 0.9, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 1.6);
            idle(gsap, () => wire.current, 4.2);
            const t0 = performance.now();
            const tick = () => {
              if (runs.current) placeCoins(gsap, (performance.now() - t0) / 1000, POP);
            };
            gsap.ticker.add(tick);
            stopCoins = () => gsap.ticker.remove(tick);
            unhold();
            requestAnimationFrame(() => requestAnimationFrame(() => tl.play()));
          }, el);
        },
        () => {
          wire.current?.setDraw(1);
          unhold();
        },
      );

    // it plays when the card is on screen, so it is seen, and rests whenever it is off it
    const io = new IntersectionObserver(
      ([e]) => {
        setOnScreen(e.isIntersecting);
        if (played || e.intersectionRatio < 0.35) return;
        played = true;
        play();
      },
      { threshold: [0, 0.35] },
    );
    io.observe(field);
    return () => {
      cancelled = true;
      io.disconnect();
      stopCoins?.();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="card launch apass" data-active={active || undefined} aria-labelledby="apass-title">
      <div className="launch__info">
        <div className="promo__top">
          <p className="launch__kicker">
            <svg className="apass__glyph" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 9a7 5.5 0 0 1 14 0M3 9h14M3 9l7 7 7-7M10 9v7" />
            </svg>
            {AIRDROP.badge}
          </p>
          {nav}
        </div>
        <h2 className="flash__title" id="apass-title">
          {AIRDROP.title}
        </h2>
        <p className="flash__copy">{AIRDROP.copy}</p>

        <ul className="gold__ticks">
          {AIRDROP.points.map((p) => (
            <li key={p}>
              <Tick />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <div className="flash__code launch__stub">
          <span className="gold__stub-text">
            <span className="flash__code-label">{AIRDROP.fee}</span>
            <span className="launch__when">
              {dollars}
              <span className="apass__stop">.</span>
              {cents}
            </span>
          </span>
          <a className="copy launch__reserve" href={AIRDROP.href}>
            {AIRDROP.cta}
            <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
              <path d="M3 8h9M8.5 4 12.5 8 8.5 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* the popup's sky, on a stage of its own: a cloud bank each side, the ticket, the clouds that lap
          its lower corners and the lime wire over them */}
      <div className="launch__field apass__field" data-phase="mint" aria-hidden="true">
        <img className="apass__cloud apass__bank--l" src={art('cloud-l.webp')} alt="" draggable={false} decoding="async" />
        <img className="apass__cloud apass__bank--r" src={art('cloud-m.webp')} alt="" draggable={false} decoding="async" />
        <div className="launch__spot">
          <AirdropTicket ctl={wire} drawn={false} rim={rim} />
          <div className="apass__over apass__laps">
            <img className="apass__cloud apass__lap--l" src={art('cloud-m.webp')} alt="" draggable={false} decoding="async" />
            <img className="apass__cloud apass__lap--r" src={art('cloud-s.webp')} alt="" draggable={false} decoding="async" />
          </div>
          <TicketRim rimRef={rim} className="apass__over apass__rim" />
        </div>
      </div>
    </section>
  );
}
