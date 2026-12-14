/**
 * The RTX Developer AMA (Leo, 8 Dec, renamed 10 Dec): the facts the dashboard's AMA card and its
 * calendar invite read. The same facts as the landing page's (remittix-website,
 * FigmaHero/launch/ama.ts), with the same invite UID, so saving it from either updates one event.
 *
 * The day and the hour are the client's ("Saturday 5pm UTC", taken as Saturday 12 Dec). The length
 * and the link to join are still to come from him: until then the invite runs an hour and carries
 * no link. Kept free of the browser at load, so vite.config.ts can build the invite file from it.
 */
/** One live session's facts, enough to build its calendar invite. */
export type AmaEvent = {
  name: string;
  start: number;
  minutes: number;
  join: string;
  details: string;
  file: string;
  /** the invite's UID stem: the same stem and start update one event in a calendar */
  uid: string;
};

export const AMA: AmaEvent = {
  /** the client's words (10 Dec); the calendar event carries it as it is */
  name: 'RTX Developer AMA',
  /** Saturday 12 December 2026, 5pm UTC */
  start: Date.UTC(2026, 11, 12, 17, 0, 0),
  /** how long it runs, to confirm with Leo */
  minutes: 60,
  /** where to join (a voice chat or a live Space), from Leo. Empty leaves it out of the invite and
   *  keeps the Join now button off; set, the popup stays up through the session with Join now. */
  join: '',
  details: 'Ask the RTX developer anything, live.',
  /** the invite, built from this at dev and build time and served as text/calendar */
  file: '/ama/remittix-lead-developer-voice-ama.ics',
  uid: 'lead-developer-voice-ama',
};

export const AMA_END = AMA.start + AMA.minutes * 60_000;
const end = (e: AmaEvent) => e.start + e.minutes * 60_000;

/** 20261212T170000Z */
const stamp = (t: number) => new Date(t).toISOString().replace(/\.\d{3}/, '').replace(/[-:]/g, '');

function description(e: AmaEvent) {
  return [e.details, e.join && `Join at ${e.join}`, 'remittix.io'].filter(Boolean).join('\n\n');
}

/** Google Calendar's new-event page with the session filled in. */
export function googleUrl(e: AmaEvent = AMA) {
  const p = new URLSearchParams({ action: 'TEMPLATE', text: e.name, dates: `${stamp(e.start)}/${stamp(end(e))}`, details: description(e) });
  if (e.join) p.set('location', e.join);
  return `https://calendar.google.com/calendar/render?${p}`;
}

/** The invite as an .ics file (Apple Calendar, Outlook and the rest), with a reminder 30 minutes
 *  before. The UID stays the same, so saving it again after a change updates the one event. */
export function icsText(now = Date.now(), e: AmaEvent = AMA) {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  // lines longer than 75 octets fold onto the next with a leading space (all of it is ASCII)
  const fold = (line: string) => {
    const out: string[] = [];
    let rest = line;
    while (rest.length > 75) {
      out.push(rest.slice(0, 75));
      rest = ` ${rest.slice(75)}`;
    }
    out.push(rest);
    return out.join('\r\n');
  };
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Remittix//Voice AMA//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${e.uid}-${stamp(e.start)}@remittix.io`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(end(e))}`,
    `SUMMARY:${esc(e.name)}`,
    `DESCRIPTION:${esc(description(e))}`,
    ...(e.join ? [`LOCATION:${esc(e.join)}`, `URL:${e.join}`] : []),
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(`${e.name} starts in 30 minutes`)}`,
    'TRIGGER:-PT30M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `${lines.map(fold).join('\r\n')}\r\n`;
}

/** Which calendar the button opens: an Apple device gets the invite file, which opens its own
 *  Calendar's Add Event sheet; everything else gets Google Calendar, in a new tab. */
export function calendarLink(ua = navigator.userAgent, e: AmaEvent = AMA) {
  return /iPhone|iPad|iPod|Macintosh/.test(ua) ? { href: e.file, newTab: false } : { href: googleUrl(e), newTab: true };
}

/** The start in the visitor's own time ("6pm", or "Sun 2am" when it falls on another day), or
 *  null where that is UTC anyway. */
export function localStart(start = AMA.start) {
  const d = new Date(start);
  if (d.getTimezoneOffset() === 0) return null;
  const h = d.getHours();
  const m = d.getMinutes();
  const time = `${h % 12 || 12}${m ? `.${String(m).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`;
  const day = d.getDay() === new Date(start).getUTCDay() ? '' : `${d.toLocaleDateString('en-GB', { weekday: 'short' })} `;
  return `${day}${time}`;
}
