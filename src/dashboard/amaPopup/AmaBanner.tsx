import { useEffect, useRef, useState } from 'react';
import { calendarLink } from '../tokenLaunch/ama';
import { BAR_KEY, CLOSED_KEY, POPUP_CLOSED, X_AMA, X_AMA_END } from './event';
import './AmaBanner.css';

/**
 * The RTX AMA On X as a banner at the top of the dashboard (Filip, 14 Dec): "When this is closed, add
 * top banner on top that needs closing too with text + button". It comes once the popup is closed:
 * as the popup leaves, the banner takes its place in the page under the dim, so the page settles
 * before the dim has gone, and fades down into view. It keeps the event in sight with the date,
 * the hour and Add to calendar, the popup's own link, with Open on X beside it for the X Space
 * (Leo, 14 Dec).
 *
 * Only its X closes it. Closed, it stays closed for the visit (sessionStorage); signing out clears
 * that with the popup's flag (forgetAmaPopup), so the next sign-in brings the popup and then the
 * banner back. It stops by itself when the AMA ends. `?amapop` brings both back any time.
 */

const FORCED = new URLSearchParams(window.location.search).has('amapop');
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function flag(key: string) {
  try {
    return sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

export function AmaBanner() {
  // the popup was closed earlier in this visit: the banner is there from the first paint
  const [popupGone, setPopupGone] = useState(() => !FORCED && flag(CLOSED_KEY));
  const [arriving, setArriving] = useState(false);
  const [open, setOpen] = useState(() => FORCED || (Date.now() < X_AMA_END && !flag(BAR_KEY)));

  useEffect(() => {
    const on = () => {
      setArriving(true);
      setPopupGone(true);
    };
    window.addEventListener(POPUP_CLOSED, on);
    return () => window.removeEventListener(POPUP_CLOSED, on);
  }, []);

  if (!open || !popupGone) return null;
  return <Bar arriving={arriving} onClosed={() => setOpen(false)} />;
}

function Bar({ arriving, onClosed }: { arriving: boolean; onClosed: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);
  const cta = calendarLink(navigator.userAgent, X_AMA);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onClosed();
  };

  const close = () => {
    try {
      sessionStorage.setItem(BAR_KEY, '1');
    } catch {
      /* private mode */
    }
    if (still()) {
      finish();
      return;
    }
    setLeaving(true);
    // the leave is 200ms; this only covers a missed animationend
    window.setTimeout(finish, 320);
  };

  return (
    <section
      className={`xbar${arriving ? ' xbar--in' : ''}${leaving ? ' xbar--out' : ''}`}
      aria-labelledby="xbar-title"
      onAnimationEnd={(e) => {
        if (leaving && e.target === e.currentTarget) finish();
      }}
    >
      <span className="xbar__kicker">
        <i aria-hidden="true" />
        Live AMA
      </span>
      <p className="xbar__text">
        <strong id="xbar-title">RTX AMA On X</strong>
        <span>Sun 20 Dec, 4pm UTC</span>
      </p>
      <div className="xbar__acts">
        <a className="copy xbar__space" href={X_AMA.join} target="_blank" rel="noopener noreferrer">
          Open on X
          <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          className="copy xbar__cta"
          href={cta.href}
          target={cta.newTab ? '_blank' : undefined}
          rel={cta.newTab ? 'noopener noreferrer' : undefined}
        >
          Add to calendar
          <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
            <path d="M3 8h9M8.5 4 12.5 8 8.5 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
      <button type="button" className="xbar__close" aria-label="Close the AMA banner" onClick={close}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
    </section>
  );
}
