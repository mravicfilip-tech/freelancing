import { AMA, AMA_END } from './ama';

/**
 * The live session the dashboard's first campaign card carries: the RTX Developer AMA (Leo, 8 Dec,
 * renamed 10 Dec), the same session the landing page's popup announces (remittix-website,
 * FigmaHero/launch/content.ts). It replaces the Token Launch Strategy Call of 26 Nov, on the same
 * On Air player. The event's facts (when, how long, where to join) are in ama.ts; these are the words.
 */
export const LAUNCH = {
  /** the client's words (10 Dec): "RTX DEVELOPER AMA" */
  title: 'RTX Developer AMA',
  /** Leo, 24 Nov: it has to say LIVE AMA */
  badge: 'Live AMA',
  at: AMA.start,
  end: AMA_END,
  day: 'Sat',
  date: '12 Dec 2026',
  dateShort: '12 Dec',
  time: '5pm UTC',
  format: 'Live AMA',
  /** the when is in the kicker and on the card's facts, so the line under the title doesn't repeat it */
  copy: 'Ask the RTX developer anything, live.',
  cta: 'Add to calendar',
  /** one voice along On Air's recording: the developer's */
  voices: 1,
  /** On Air's live questions: none yet, so the player stands on its own (the Token Launch's
   *  placeholders are gone) */
  questions: [] as { who: string; photo: string; q: string; votes: number }[],
  /** words that rise out of On Air's recording at the playhead: none for this one */
  words: [] as string[],
} as const;

/**
 * The card shows until the session starts, or with a join link until it ends; after that the
 * slider carries the Golden Ticket alone. `?ama` shows it any time, `?ama=live` as it runs with
 * Join now.
 */
const params = new URLSearchParams(window.location.search);
const now = Date.now();
/** the session is on, and there is somewhere to join it */
export const AMA_LIVE = params.get('ama') === 'live' || (!!AMA.join && now >= AMA.start && now < AMA_END);
export const AMA_ON = params.has('ama') || now < (AMA.join ? AMA_END : AMA.start);

/** Days, hours, minutes and seconds to the session, as two-digit strings. */
export function untilSession(now = Date.now(), at: number = LAUNCH.at) {
  const left = Math.max(0, at - now);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    d: pad(Math.floor(left / 86_400_000)),
    h: pad(Math.floor((left % 86_400_000) / 3_600_000)),
    m: pad(Math.floor((left % 3_600_000) / 60_000)),
    s: pad(Math.floor((left % 60_000) / 1000)),
  };
}
