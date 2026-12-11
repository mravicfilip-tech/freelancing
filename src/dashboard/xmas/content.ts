/**
 * The Christmas Bonus (Leo, 11 Dec), as on the website (remittix-website, FigmaHero/xmas): a
 * Remittix Mystery Box as a gift with every $RTX purchase. Its card leads the dashboard's campaigns
 * from 12:00 UTC on Saturday 12 December and goes at the turn of the year. Before then it shows on
 * a link with `?xmas`. The minimum buy, which box and the end date are not stated until Leo gives
 * them.
 */
const params = new URLSearchParams(window.location.search);

export const XMAS = {
  start: Date.UTC(2026, 11, 12, 12, 0, 0),
  end: Date.UTC(2027, 0, 1, 0, 0, 0),
  badge: 'Christmas Bonus',
  title: 'Christmas Mystery Box',
  copy: 'Buy $RTX and get a Remittix Mystery Box as a gift, with exclusive RTX rewards, bonuses and prizes inside.',
  cta: 'Buy $RTX',
};

const now = Date.now();
export const XMAS_ON = params.has('xmas') || (now >= XMAS.start && now < XMAS.end);
