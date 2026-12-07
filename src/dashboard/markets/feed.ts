/**
 * The Markets pairs and the shapes of their live data. Prices, the 24h figures, the hourly
 * candles and the order book come from Binance's public market data (live.ts, useFeed.ts); the
 * pairs trade on remittixmarkets.io.
 */
export type Pair = {
  id: string;
  base: string;
  quote: string;
  kind: 'Spot' | 'Perp';
  /** Binance's symbol for the pair. */
  symbol: string;
  /** Price decimals, the exchange's tick. */
  decimals: number;
  /** Order book size decimals, in the base coin. */
  qd: number;
};

/** One hourly candle; `t` is its open time in ms. */
export type Candle = { t: number; o: number; h: number; l: number; c: number };

/** A pair's rolling 24h figures; `vol` is quoted in USDT. */
export type Stat = { last: number; chg: number; high: number; low: number; vol: number };

/** The top of the book, best price first on each side. */
export type Book = { bids: [number, number][]; asks: [number, number][] };

export const PAIRS: Pair[] = [
  { id: 'BTC-USDT', base: 'BTC', quote: 'USDT', kind: 'Spot', symbol: 'BTCUSDT', decimals: 2, qd: 4 },
  { id: 'ETH-USDT', base: 'ETH', quote: 'USDT', kind: 'Spot', symbol: 'ETHUSDT', decimals: 2, qd: 3 },
  { id: 'SOL-USDT', base: 'SOL', quote: 'USDT', kind: 'Spot', symbol: 'SOLUSDT', decimals: 2, qd: 2 },
  { id: 'BNB-USDT', base: 'BNB', quote: 'USDT', kind: 'Spot', symbol: 'BNBUSDT', decimals: 2, qd: 3 },
  { id: 'TRX-USDT', base: 'TRX', quote: 'USDT', kind: 'Spot', symbol: 'TRXUSDT', decimals: 4, qd: 0 },
  { id: 'XRP-USDT', base: 'XRP', quote: 'USDT', kind: 'Spot', symbol: 'XRPUSDT', decimals: 4, qd: 1 },
];

/** Hourly candles shown per pair, two days. */
export const N = 48;

export const fmt = (n: number, d: number) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const pct = (a: number, b: number) => (a / b - 1) * 100;
export const vol = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : `${(n / 1e3).toFixed(0)}K`);
