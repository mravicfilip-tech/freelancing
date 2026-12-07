import { N, PAIRS, type Book, type Candle, type Stat } from './feed';

/**
 * Binance's public market data: no key, open to browsers (CORS *), and not region-blocked the way
 * api.binance.com is. REST for the first picture, one combined stream for every update after it.
 */
export const REST = 'https://data-api.binance.vision/api/v3';
export const STREAM = 'wss://data-stream.binance.vision/stream';

type Ticker = { symbol: string; lastPrice: string; priceChangePercent: string; highPrice: string; lowPrice: string; quoteVolume: string };
type Kline = [number, string, string, string, string, ...unknown[]];
type Depth = { bids: [string, string][]; asks: [string, string][] };

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const r = await fetch(`${REST}${path}`, { signal });
  if (!r.ok) throw new Error(`${r.status} on ${path}`);
  return r.json() as Promise<T>;
}

const byId = (symbol: string) => PAIRS.find((p) => p.symbol === symbol)!.id;

/** Every pair's 24h figures in one call. */
export async function loadStats(signal?: AbortSignal): Promise<Record<string, Stat>> {
  const q = encodeURIComponent(JSON.stringify(PAIRS.map((p) => p.symbol)));
  const rows = await get<Ticker[]>(`/ticker/24hr?symbols=${q}`, signal);
  return Object.fromEntries(
    rows.map((t) => [
      byId(t.symbol),
      { last: +t.lastPrice, chg: +t.priceChangePercent, high: +t.highPrice, low: +t.lowPrice, vol: +t.quoteVolume },
    ]),
  );
}

/** A pair's last N hourly candles, the newest still open. */
export async function loadCandles(symbol: string, signal?: AbortSignal): Promise<Candle[]> {
  const rows = await get<Kline[]>(`/klines?symbol=${symbol}&interval=1h&limit=${N}`, signal);
  return rows.map(([t, o, h, l, c]) => ({ t, o: +o, h: +h, l: +l, c: +c }));
}

/** The top of a pair's book, six levels a side. */
export async function loadBook(symbol: string, signal?: AbortSignal): Promise<Book> {
  return toBook(await get<Depth>(`/depth?symbol=${symbol}&limit=6`, signal));
}

export function toBook(d: Depth): Book {
  const side = (rows: [string, string][]) => rows.slice(0, 6).map(([p, q]) => [+p, +q] as [number, number]);
  return { bids: side(d.bids), asks: side(d.asks) };
}

/** Stream names: every pair's mini ticker and hourly candle, and the picked pair's book. */
export const tickerStreams = () => PAIRS.flatMap((p) => [`${p.symbol.toLowerCase()}@miniTicker`, `${p.symbol.toLowerCase()}@kline_1h`]);
export const bookStream = (symbol: string) => `${symbol.toLowerCase()}@depth10@1000ms`;
export { byId };
