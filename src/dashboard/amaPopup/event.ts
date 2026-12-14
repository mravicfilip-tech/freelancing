import type { AmaEvent } from '../tokenLaunch/ama';

/**
 * The RTX AMA On X (Leo, 14 Dec): "RTX AMA On X 20th December 4PM UTC". Its own event, with its own
 * invite file and UID, so saving it leaves the 12 Dec RTX Developer AMA in a calendar as it was.
 * The link to the X Space came from Leo on 14 Dec, "PLEASE ADD IT TO THE NOTIFICATION": it goes in
 * the invite and on the popup and the banner. The length is still to come, so the invite runs an
 * hour. Kept free of the browser at load, so vite.config.ts can build the invite file from it.
 */
export const X_AMA: AmaEvent = {
  /** the client's words, as the calendar event's title */
  name: 'RTX AMA On X',
  /** Sunday 20 December 2026, 4pm UTC */
  start: Date.UTC(2026, 11, 20, 16, 0, 0),
  /** how long it runs, to confirm with Leo */
  minutes: 60,
  /** the X Space, Leo's link as he sent it (14 Dec); empty would leave it out of the invite */
  join: 'https://x.com/i/spaces/1yblmloEBANJnk/peek',
  details: 'The RTX AMA, live on X.',
  file: '/ama/remittix-rtx-ama-on-x.ics',
  uid: 'rtx-ama-on-x',
};

export const X_AMA_END = X_AMA.start + X_AMA.minutes * 60_000;

/** The popup's closed-for-this-visit flag in sessionStorage (AmaPopup.tsx). */
export const CLOSED_KEY = 'rtx-ama-x-closed';

/** The top banner's own closed flag (AmaBanner.tsx): it comes once the popup is closed, and needs its own X. */
export const BAR_KEY = 'rtx-ama-x-bar-closed';

/** The popup tells the banner it has just closed, so the banner arrives as the popup leaves. */
export const POPUP_CLOSED = 'rtx-ama-x-popup-closed';

/** Signing out clears both closed flags, so the popup and then the banner greet the next sign-in (auth/session.ts). */
export function forgetAmaPopup() {
  try {
    sessionStorage.removeItem(CLOSED_KEY);
    sessionStorage.removeItem(BAR_KEY);
  } catch {
    /* private mode */
  }
}
