import { useCallback, useEffect, useRef, useState } from 'react';
import { PAIRS, pct, type Book, type Candle, type Stat } from './feed';
import { STREAM, bookStream, byId, loadBook, loadCandles, loadStats, tickerStreams, toBook } from './live';

export type Feed = {
  status: 'loading' | 'live' | 'error';
  /** False once the stream has been quiet for 10s; the figures are then the last ones received. */
  fresh: boolean;
  stats: Record<string, Stat>;
  candles: Record<string, Candle[]>;
  /** The picked pair's book, null until it lands. */
  book: Book | null;
  retry: () => void;
};

type Store = {
  loaded: boolean;
  stats: Record<string, Stat>;
  candles: Record<string, Candle[]>;
  book: Book | null;
  bookFor: string;
  at: number;
  dirty: boolean;
};

const params = new URLSearchParams(window.location.search);
/** `?feed=slow` holds the first load 2s to show the skeleton; `?feed=fail` shows the error and Retry. */
const MODE = params.get('feed');
const QUIET_MS = 10_000;

const symbolOf = (id: string) => PAIRS.find((p) => p.id === id)!.symbol;

/**
 * Live prices for every pair, held by the Markets page so the hero, the terminal and the table read
 * the same figures. REST gives the first picture; one socket then carries every pair's mini ticker
 * and hourly candle and the picked pair's book. Updates are gathered and drawn once a second. A
 * dropped socket reconnects on its own, backing off to 30s, and the page says Delayed meanwhile.
 */
export function useFeed(sel: string): Feed {
  const [state, setState] = useState<Omit<Feed, 'retry'>>({ status: 'loading', fresh: false, stats: {}, candles: {}, book: null });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const store = useRef<Store>({ loaded: false, stats: {}, candles: {}, book: null, bookFor: symbolOf(sel), at: 0, dirty: false });
  const sock = useRef<{ ws: WebSocket; book: string } | null>(null);
  const symbol = symbolOf(sel);

  useEffect(() => {
    const s = store.current;
    const ctl = new AbortController();
    let closed = false;
    let wait = 1000;
    let timer = 0;
    s.loaded = false;
    setState((x) => ({ ...x, status: 'loading' }));

    const load = async () => {
      if (MODE === 'fail') throw new Error('forced by ?feed=fail');
      if (MODE === 'slow') await new Promise((r) => setTimeout(r, 2000));
      const sym = s.bookFor;
      const [stats, book, ...cs] = await Promise.all([
        loadStats(ctl.signal),
        loadBook(sym, ctl.signal),
        ...PAIRS.map((p) => loadCandles(p.symbol, ctl.signal)),
      ]);
      s.stats = stats;
      s.candles = Object.fromEntries(PAIRS.map((p, i) => [p.id, cs[i]]));
      if (s.bookFor === sym) s.book = book;
      s.loaded = true;
      s.at = Date.now();
      s.dirty = true;
    };

    const flush = () => {
      if (closed || !s.loaded) return;
      const fresh = Date.now() - s.at < QUIET_MS;
      if (!s.dirty) {
        setState((x) => (x.fresh === fresh ? x : { ...x, fresh }));
        return;
      }
      s.dirty = false;
      setState({ status: 'live', fresh, stats: { ...s.stats }, candles: { ...s.candles }, book: s.book });
    };

    /** The candle's close follows the ticker, so a pair shows one price on the chart and the card. */
    const follow = (id: string, price: number) => {
      const cs = s.candles[id];
      if (!cs?.length) return;
      const k = cs[cs.length - 1];
      s.candles[id] = [...cs.slice(0, -1), { ...k, c: price, h: Math.max(k.h, price), l: Math.min(k.l, price) }];
    };

    const onMessage = (m: { stream?: string; data?: Record<string, unknown> }) => {
      if (!m.stream || !m.data) return; // a SUBSCRIBE ack
      const [name, kind] = m.stream.split('@');
      const sym = name.toUpperCase();
      const id = byId(sym);
      const d = m.data as Record<string, string> & { k?: Record<string, string | number>; bids?: [string, string][]; asks?: [string, string][] };
      if (kind === 'miniTicker') {
        const c = +d.c;
        s.stats[id] = { last: c, chg: pct(c, +d.o), high: +d.h, low: +d.l, vol: +d.q };
        follow(id, c);
      } else if (kind === 'kline_1h' && d.k) {
        const k = d.k;
        const next: Candle = { t: +k.t, o: +k.o, h: +k.h, l: +k.l, c: +k.c };
        const cs = s.candles[id];
        if (!cs?.length) return;
        const last = cs[cs.length - 1];
        if (next.t === last.t) s.candles[id] = [...cs.slice(0, -1), next];
        else if (next.t > last.t) s.candles[id] = [...cs.slice(1), next];
        const price = s.stats[id]?.last;
        if (price) follow(id, price);
      } else if (kind.startsWith('depth') && d.bids && d.asks) {
        if (sym === s.bookFor) s.book = toBook({ bids: d.bids, asks: d.asks });
      }
      s.at = Date.now();
      s.dirty = true;
    };

    const connect = () => {
      if (closed) return;
      const book = s.bookFor;
      const ws = new WebSocket(`${STREAM}?streams=${[...tickerStreams(), bookStream(book)].join('/')}`);
      sock.current = { ws, book };
      ws.onopen = () => {
        wait = 1000;
        // the pick moved while the socket was connecting
        if (s.bookFor !== book) swapBook(ws, book, s.bookFor);
      };
      ws.onmessage = (e) => {
        try {
          onMessage(JSON.parse(e.data as string));
        } catch {
          /* a malformed frame changes nothing */
        }
      };
      ws.onclose = () => {
        if (closed) return;
        sock.current = null;
        timer = window.setTimeout(() => {
          load()
            .catch(() => undefined)
            .finally(connect);
        }, wait);
        wait = Math.min(wait * 2, 30_000);
      };
    };

    load().then(
      () => {
        flush();
        connect();
      },
      () => {
        if (!closed) setState((x) => ({ ...x, status: 'error' }));
      },
    );
    const tick = window.setInterval(flush, 1000);

    return () => {
      closed = true;
      ctl.abort();
      window.clearTimeout(timer);
      window.clearInterval(tick);
      sock.current?.ws.close();
      sock.current = null;
    };
  }, [attempt]);

  // A new pick: its book over REST at once, and the socket moves its book stream across.
  useEffect(() => {
    const s = store.current;
    if (s.bookFor === symbol) return;
    s.bookFor = symbol;
    s.book = null;
    s.dirty = true;
    const open = sock.current;
    if (open && open.ws.readyState === WebSocket.OPEN) swapBook(open.ws, open.book, symbol);
    if (open) open.book = symbol;
    const ctl = new AbortController();
    loadBook(symbol, ctl.signal).then(
      (b) => {
        if (s.bookFor === symbol && !s.book) {
          s.book = b;
          s.dirty = true;
        }
      },
      () => undefined,
    );
    return () => ctl.abort();
  }, [symbol]);

  return { ...state, retry };
}

function swapBook(ws: WebSocket, from: string, to: string) {
  if (from === to) return;
  ws.send(JSON.stringify({ method: 'UNSUBSCRIBE', params: [bookStream(from)], id: 1 }));
  ws.send(JSON.stringify({ method: 'SUBSCRIBE', params: [bookStream(to)], id: 2 }));
}
