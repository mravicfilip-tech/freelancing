import { useEffect, useRef, useState } from 'react';
import { PAIRS, history, rng, tick, type Candle } from './feed';

export type Books = Record<string, Candle[]>;

/**
 * Every pair's candles, ticking on their own every 2.6s (indicative, the real feed is on
 * remittixmarkets.io). Held by the Markets page, so the hero's picker and the terminal read the
 * same prices. Under reduced motion the prices hold still.
 */
export function useFeed(): Books {
  const [books, setBooks] = useState<Books>(() => Object.fromEntries(PAIRS.map((p) => [p.id, history(p)])));
  const n = useRef(0);
  const r = useRef(rng(1234));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      n.current += 1;
      setBooks((b) => Object.fromEntries(PAIRS.map((p) => [p.id, tick(b[p.id], n.current, r.current)])));
    }, 2600);
    return () => window.clearInterval(id);
  }, []);
  return books;
}
