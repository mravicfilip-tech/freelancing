import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AIRDROP_BUY } from './content';
import { BOUGHT, showPass } from './event';
import { HERE, arrive, hover } from './motion';
import './AirdropBuyPopup.css';

/**
 * The RTX Airdrop Pass, offered the moment a buyer's $RTX purchase goes through (Filip, 28 Dec):
 * the parachute with the lime crate arriving over a bullseye painted on a field at night, one line
 * and one button.
 *
 * The field is a render of real grass (Blender, five light states of one picture, public/airdrop/
 * field-*.webp): the field unlit, then what each ring and the crate's own light add to it. The four
 * light layers are laid on with `plus-lighter`, so together they are exactly the lit render, and
 * each can be turned up and down by itself. The scene is night in both themes.
 *
 * It opens on `BOUGHT` (event.ts), after every purchase. Its X, Escape and its button close it; a
 * click on the dim does nothing, as on the dashboard's other popup. `?airdropbuy` opens it with the
 * page, for review.
 */

const FORCED = new URLSearchParams(window.location.search).has('airdropbuy');
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const art = (name: string) => `${import.meta.env.BASE_URL}airdrop/${name}`;

/** the art the show waits for, never more than 1.6s */
const artReady = (el: Element) =>
  Promise.race([
    Promise.all(Array.from(el.querySelectorAll('img')).map((i) => i.decode().catch(() => undefined))),
    new Promise((r) => setTimeout(r, 1600)),
  ]);

/** star dust, fixed so every purchase draws the same sky */
const STARS = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return { x: Math.round(r(1) * 960), y: Math.round(r(2) * 270), s: 0.5 + r(3) * 0.9, o: 0.2 + r(4) * 0.55 };
});

export function AirdropBuyPopup() {
  const [open, setOpen] = useState(FORCED);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(BOUGHT, on);
    return () => window.removeEventListener(BOUGHT, on);
  }, []);
  return open ? <Popup onClosed={() => setOpen(false)} /> : null;
}

function Popup({ onClosed }: { onClosed: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<typeof import('gsap').gsap | null>(null);
  const leaving = useRef(false);

  // the page behind does not scroll while it is up, and gets its focus back after
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    const from = document.activeElement as HTMLElement | null;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev;
      from?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const ready = () => void delete el.dataset.phase;
    if (still()) {
      ready();
      return;
    }
    let cancelled = false;
    let ctx: gsap.Context | undefined;
    Promise.all([import('gsap'), artReady(el)]).then(([{ gsap }]) => {
      if (cancelled) return;
      gsapRef.current = gsap;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ paused: true });
        arrive(tl, el);
        hover(gsap, HERE + 1.3);
        ready();
        requestAnimationFrame(() => requestAnimationFrame(() => tl.play()));
      }, el);
    }, ready);
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const close = (then?: () => void) => {
    if (leaving.current) return;
    leaving.current = true;
    const done = () => {
      onClosed();
      if (then) setTimeout(then);
    };
    const gsap = gsapRef.current;
    const el = root.current;
    if (!gsap || !el || still()) {
      done();
      return;
    }
    const tl = gsap.timeline({ onComplete: done });
    tl.to(el.querySelector('.abuy__panel'), { opacity: 0, y: 6, scale: 0.98, duration: 0.2, ease: 'power2.in' }, 0);
    tl.to(el.querySelector('.abuy__dim'), { opacity: 0, duration: 0.24, ease: 'power2.in' }, 0.04);
  };

  // Escape is the X's keyboard twin; Tab stays between the button and the X
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const items = Array.from(root.current?.querySelectorAll<HTMLElement>('.abuy__cta, .abuy__close') ?? []);
        if (!items.length) return;
        e.preventDefault();
        const i = items.indexOf(document.activeElement as HTMLElement);
        items[i < 0 ? (e.shiftKey ? items.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [before, name, after] = AIRDROP_BUY.title;
  const get = () => {
    if (AIRDROP_BUY.checkout) window.location.assign(AIRDROP_BUY.checkout);
    else close(showPass);
  };

  // inside the dashboard's own element, so it takes the dashboard's type
  return createPortal(
    <div ref={root} className="abuy" data-phase="wait" role="dialog" aria-modal="true" aria-labelledby="abuy-title" tabIndex={-1}>
      <div className="abuy__dim" />
      <div className="abuy__panel">
        <div className="abuy__scene" aria-hidden="true">
          <svg className="abuy__stars" viewBox="0 0 960 300" preserveAspectRatio="xMidYMin slice">
            {STARS.map(({ x, y, s, o }) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={s} opacity={o} />
            ))}
          </svg>
          <img className="abuy__cloud abuy__cloud--l" src={art('cloud-m.webp')} alt="" draggable={false} />
          <img className="abuy__cloud abuy__cloud--r" src={art('cloud-l.webp')} alt="" draggable={false} />
          <img className="abuy__far abuy__far--a" src={art('drop-far-eth.webp')} alt="" draggable={false} />
          <img className="abuy__far abuy__far--b" src={art('drop-far-usdt.webp')} alt="" draggable={false} />
          <div className="abuy__field">
            <img src={art('field.webp')} alt="" draggable={false} />
            {[1, 2, 3, 4].map((n) => (
              <img key={n} className={`abuy__light abuy__light--${n}`} src={art(`field-${n}.webp`)} alt="" draggable={false} />
            ))}
          </div>
          <span className="abuy__mist" />
          <div className="abuy__ground">
            <span className="abuy__wave" />
          </div>
          <span className="abuy__beam" />
          <span className="abuy__shade" />
        </div>
        <div className="abuy__drop" aria-hidden="true">
          <div className="abuy__sway">
            <img src={art('hero-rig.webp')} alt="" draggable={false} />
            <img src={art('hero-crate.webp')} alt="" draggable={false} />
          </div>
        </div>
        <div className="abuy__copy">
          <h2 className="abuy__title" id="abuy-title">
            {before} <em>{name}</em> {after}
          </h2>
          <div className="abuy__act">
            <button type="button" className="copy abuy__cta" onClick={get}>
              {AIRDROP_BUY.cta}
              <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
                <path d="M3 8h9M8.5 4 12.5 8 8.5 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
        <button type="button" className="abuy__close" aria-label="Close" onClick={() => close()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
    </div>,
    document.querySelector('.dash') ?? document.body,
  );
}
