import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { calendarLink } from '../tokenLaunch/ama';
import type { Electric } from '../tokenLaunch/electric';
import { OnAirArt, airDirection, type AirInfo } from '../tokenLaunch/OnAir';
import { CLOSED_KEY as KEY, POPUP_CLOSED, X_AMA, X_AMA_END } from './event';
import './AmaPopup.css';

/**
 * The RTX AMA On X as a sticky ad over the dashboard (Leo via Filip, 14 Dec): "a very simple pop up
 * image ... where users have to click X to close it. If they click on it you can add the time and
 * date to your calendar." Filip's pick is the dashboard's own AMA event card, enlarged: the On Air
 * player with the date, the hour and where it is, its electric wire, on the slider card's stage.
 *
 * The whole card is one link that adds the event to a calendar (Google Calendar in a new tab, or the
 * invite file on an Apple device), and it stays up after. Under it, Open the Space on X goes to the
 * X Space (Leo, 14 Dec), where it can be set as a reminder or joined. Only its X closes it, or Escape, the X's
 * keyboard twin; a click on the dim behind does nothing. It shows each time a wallet enters the
 * dashboard: closed, it stays closed for that visit (sessionStorage), and signing out clears that, so
 * the next sign-in brings it back. It stops by itself when the AMA ends. `?amapop` shows it any time.
 * Closed, it leaves the AMA as a banner at the top of the page (AmaBanner.tsx), which has its own X.
 */

const params = new URLSearchParams(window.location.search);
const FORCED = params.has('amapop');
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const INFO: AirInfo = { badge: 'Live AMA', at: X_AMA.start, day: 'Sun', dateShort: '20 Dec', time: '4pm UTC', format: 'On X', live: false };

function closedThisVisit() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export function AmaPopup() {
  const [open, setOpen] = useState(() => FORCED || (Date.now() < X_AMA_END && !closedThisVisit()));
  if (!open) return null;
  return <Ad onClosed={() => setOpen(false)} />;
}

function Ad({ onClosed }: { onClosed: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const ctl = useRef<Electric | null>(null);
  const gsapRef = useRef<typeof import('gsap').gsap | null>(null);
  const leaving = useRef(false);
  const cta = calendarLink(navigator.userAgent, X_AMA);

  // the page behind does not scroll while the ad is up
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev;
    };
  }, []);

  // it arrives: the dim, then the card rising into place; then the player runs on
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    if (still()) {
      ctl.current?.setDraw(1);
      return;
    }
    let cancelled = false;
    let ctx: gsap.Context | undefined;
    import('gsap').then(({ gsap }) => {
      if (cancelled) return;
      gsapRef.current = gsap;
      ctx = gsap.context(() => {
        const tl = gsap.timeline();
        tl.from('.xama__dim', { opacity: 0, duration: 0.3, ease: 'power2.out' }, 0);
        tl.from('.xama__panel', { opacity: 0, y: 8, scale: 0.96, duration: 0.45, ease: 'power3.out' }, 0.05);
        tl.from('.xama__close', { opacity: 0, scale: 0.8, duration: 0.35, ease: 'back.out(2)' }, 0.3);
        airDirection.settle(gsap, el.querySelector<HTMLElement>('.xama__spot')!, ctl, 0.4);
      }, el);
    });
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const close = () => {
    if (leaving.current) return;
    leaving.current = true;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private mode */
    }
    // the top banner takes its place in the page now, under the dim, and shows as the dim goes
    window.dispatchEvent(new Event(POPUP_CLOSED));
    const gsap = gsapRef.current;
    const el = root.current;
    if (!gsap || !el || still()) {
      onClosed();
      return;
    }
    const tl = gsap.timeline({ onComplete: onClosed });
    tl.to(el.querySelector('.xama__panel'), { opacity: 0, y: 6, scale: 0.98, duration: 0.2, ease: 'power2.in' }, 0);
    tl.to(el.querySelector('.xama__dim'), { opacity: 0, duration: 0.24, ease: 'power2.in' }, 0.04);
  };

  // Escape is the X's keyboard twin; Tab stays between the card and its X
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const el = root.current;
        if (!el) return;
        const items = ['.xama__ad', '.xama__space', '.xama__close'].map((s) => el.querySelector<HTMLElement>(s)).filter((x): x is HTMLElement => !!x);
        e.preventDefault();
        const i = items.indexOf(document.activeElement as HTMLElement);
        const next = i < 0 ? (e.shiftKey ? items.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + items.length) % items.length;
        items[next].focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // inside the dashboard's own element, so the ad takes the dashboard's theme
  const host = document.querySelector('.dash') ?? document.body;
  return createPortal(
    <div ref={root} className="xama" role="dialog" aria-modal="true" aria-labelledby="xama-title" aria-describedby="xama-when" tabIndex={-1}>
      <div className="xama__dim" />
      <div className="xama__panel">
        <a className="xama__ad" href={cta.href} target={cta.newTab ? '_blank' : undefined} rel={cta.newTab ? 'noopener noreferrer' : undefined}>
          <span className="xama__kicker">
            <i aria-hidden="true" />
            Live AMA · Sun 20 Dec
          </span>
          <span className="xama__title" id="xama-title">
            RTX AMA <em>On X</em>
          </span>
          <span className="xama__field" aria-hidden="true">
            <span className="xama__grid" />
            <span className="xama__halo" />
            <span className="xama__spot">
              <OnAirArt ctl={ctl} running info={INFO} />
            </span>
          </span>
          <span className="xama__foot">
            <span className="xama__when" id="xama-when">
              20 December, 4pm UTC
              <small>A reminder 30 min before, in your calendar</small>
            </span>
            <span className="copy xama__cta">
              Add to calendar
              <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
                <path d="M3 8h9M8.5 4 12.5 8 8.5 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </a>
        {/* the X Space itself, Leo's link (14 Dec): its own link under the card, which stays the calendar's */}
        <div className="xama__more">
          <a className="copy xama__space" href={X_AMA.join} target="_blank" rel="noopener noreferrer">
            Open the Space on X
            <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
              <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <button type="button" className="xama__close" aria-label="Close" onClick={close}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
    </div>,
    host,
  );
}
