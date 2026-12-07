import { useSyncExternalStore } from 'react';
import type { TokenId } from './data';
import { REST } from './markets/live';

/**
 * Live USD prices for the coins the calculators take (the presale's Buy panel and PayFi), from the
 * same Binance public market data as Markets. One fetch for every coin, refreshed every 30s while a
 * calculator is on screen and shared between them. USDT and USDC are priced as dollars.
 *
 * Until the first answer a coin has no price, and the calculators show its figures as skeletons;
 * if that answer never comes, they say so with a Retry. Once a price has landed, a failed refresh
 * keeps it. `?feed=slow` and `?feed=fail` show the two states, as on Markets.
 */
const SYMBOL: Partial<Record<TokenId, string>> = { BTC: 'BTCUSDT', ETH: 'ETHUSDT', SOL: 'SOLUSDT', BNB: 'BNBUSDT' };
const REFRESH_MS = 30_000;
const MODE = new URLSearchParams(window.location.search).get('feed');

export type Rates = { status: 'loading' | 'live' | 'error'; usd: Partial<Record<TokenId, number>> };

let snap: Rates = { status: 'loading', usd: { USDT: 1, USDC: 1 } };
const subs = new Set<() => void>();
let timer = 0;
let inflight: Promise<void> | null = null;

function emit(next: Rates) {
  snap = next;
  subs.forEach((f) => f());
}

export function refreshRates(): Promise<void> {
  if (inflight) return inflight;
  if (snap.status === 'error') emit({ ...snap, status: 'loading' });
  inflight = (async () => {
    try {
      if (MODE === 'fail') throw new Error('forced by ?feed=fail');
      if (MODE === 'slow' && snap.status === 'loading') await new Promise((r) => setTimeout(r, 2000));
      const q = encodeURIComponent(JSON.stringify(Object.values(SYMBOL)));
      const r = await fetch(`${REST}/ticker/price?symbols=${q}`);
      if (!r.ok) throw new Error(`${r.status}`);
      const rows = (await r.json()) as { symbol: string; price: string }[];
      const usd = { ...snap.usd };
      for (const id of Object.keys(SYMBOL) as TokenId[]) {
        const row = rows.find((x) => x.symbol === SYMBOL[id]);
        if (row) usd[id] = +row.price;
      }
      emit({ status: 'live', usd });
    } catch {
      if (snap.status !== 'live') emit({ ...snap, status: 'error' });
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}

function subscribe(f: () => void) {
  subs.add(f);
  if (subs.size === 1) {
    void refreshRates();
    timer = window.setInterval(() => void refreshRates(), REFRESH_MS);
  }
  return () => {
    subs.delete(f);
    if (!subs.size) window.clearInterval(timer);
  };
}

export function useRates(): Rates {
  return useSyncExternalStore(subscribe, () => snap);
}
