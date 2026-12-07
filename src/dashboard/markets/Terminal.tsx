import { ArrowOut } from '../icons';
import { Skel } from '../Skeleton';
import { MARKETS_URL } from './urls';
import { PAIRS, fmt, type Book as BookData, type Candle, type Pair } from './feed';
import type { Feed } from './useFeed';

/**
 * The trading product, in miniature: the picked pair's hourly candles and the top of its book, live.
 * The pair is picked in the page's hero, which holds the feed; the footer is the way into the
 * platform. While the feed loads, the chart and the book are skeletons of their own size.
 */

const W = 800, H = 240, PAD = 8;

function Chart({ candles, p }: { candles: Candle[]; p: Pair }) {
  const lo = Math.min(...candles.map((c) => c.l)), hi = Math.max(...candles.map((c) => c.h));
  const span = hi - lo || 1;
  const y = (v: number) => PAD + (1 - (v - lo) / span) * (H - PAD * 2);
  const step = W / candles.length, bw = step * 0.56;
  const last = candles[candles.length - 1];
  const ticks = [0, 1, 2, 3].map((i) => lo + (span * i) / 3);
  // gridline labels need no cents above 1,000, which keeps BTC's axis inside the card on a phone
  const ad = hi >= 1000 ? 0 : p.decimals;
  return (
    <div className="tm__chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="tm__svg" aria-label={`${p.base}/${p.quote} price, last ${fmt(last.c, p.decimals)}`}>
        {ticks.map((t) => <line key={t} x1="0" x2={W} y1={y(t)} y2={y(t)} className="tm__grid" />)}
        {candles.map((c, i) => {
          const x = i * step + step / 2;
          const up = c.c >= c.o;
          return (
            <g key={i} className={up ? 'tm__c tm__c--up' : 'tm__c tm__c--down'}>
              <line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} />
              <rect x={x - bw / 2} y={y(Math.max(c.o, c.c))} width={bw} height={Math.max(1.2, Math.abs(y(c.o) - y(c.c)))} />
            </g>
          );
        })}
        <line x1="0" x2={W} y1={y(last.c)} y2={y(last.c)} className="tm__last" />
      </svg>
      <span className="tm__axis" aria-hidden="true">
        {ticks.slice().reverse().map((t) => <span key={t} className="num" style={{ visibility: Math.abs(y(t) - y(last.c)) < 16 ? 'hidden' : undefined }}>{fmt(t, ad)}</span>)}
      </span>
      <span className="tm__tag num" style={{ top: `${(y(last.c) / H) * 100}%` }} aria-hidden="true">{fmt(last.c, p.decimals)}</span>
    </div>
  );
}

function Book({ book, last, p }: { book: BookData | null; last?: number; p: Pair }) {
  if (!book || last === undefined) {
    // the book's own rows with skeletons in them, so it is the same height when the levels land
    const blank = Array.from({ length: 6 }, (_, i) => (
      <li key={i}><span className="num"><Skel w={72} h={12} r={4} /></span><span className="num"><Skel w={44} h={12} r={4} /></span></li>
    ));
    return (
      <div className="tm__book" aria-busy="true" aria-label="Order book loading">
        <p className="tm__book-head"><span>Price</span><span>Size ({p.base})</span></p>
        <ul className="tm__side tm__side--ask">{blank}</ul>
        <p className="tm__spread num"><span className="tm__spread-px"><Skel w={88} h={14} r={4} /></span> <span><Skel w={64} h={11} r={4} /></span></p>
        <ul className="tm__side tm__side--bid">{blank}</ul>
      </div>
    );
  }
  const asks = book.asks.slice().reverse(), bids = book.bids;
  const max = Math.max(...[...asks, ...bids].map(([, q]) => q)) || 1;
  const spread = book.asks.length && book.bids.length ? book.asks[0][0] - book.bids[0][0] : 0;
  const row = ([px, q]: [number, number], i: number) => (
    <li key={i} style={{ '--w': `${(q / max) * 100}%` } as React.CSSProperties}><span className="num">{fmt(px, p.decimals)}</span><span className="num">{fmt(q, p.qd)}</span></li>
  );
  return (
    <div className="tm__book" aria-label="Order book">
      <p className="tm__book-head"><span>Price</span><span>Size ({p.base})</span></p>
      <ul className="tm__side tm__side--ask">{asks.map(row)}</ul>
      <p className="tm__spread num">{fmt(last, p.decimals)} <span>spread {fmt(spread, p.decimals)}</span></p>
      <ul className="tm__side tm__side--bid">{bids.map(row)}</ul>
    </div>
  );
}

export function Terminal({ feed, sel }: { feed: Feed; sel: string }) {
  const p = PAIRS.find((x) => x.id === sel)!;
  const st = feed.stats[sel];
  const candles = feed.candles[sel];

  return (
    <section className="card tm" aria-labelledby="tm-title">
      <h2 className="sr-only" id="tm-title">{p.base}/{p.quote} chart and order book</h2>
      <div className="tm__body">
        <div className="tm__main">
          <header className="tm__head">
            <span className="tm__sym">{p.base}/{p.quote} <span className="pstat pstat--sm">{p.kind === 'Perp' ? 'Perpetual' : 'Spot'}</span></span>
            <span className="tm__meta">
              <span>24h high {st ? <b className="num">{fmt(st.high, p.decimals)}</b> : <Skel w={72} h={14} />}</span>
              <span>24h low {st ? <b className="num">{fmt(st.low, p.decimals)}</b> : <Skel w={72} h={14} />}</span>
              <span>1h candles</span>
            </span>
          </header>
          {candles?.length ? <Chart candles={candles} p={p} /> : <div className="tm__chart" aria-busy="true"><Skel h={240} r={8} /></div>}
        </div>
        <Book book={feed.book} last={st?.last} p={p} />
      </div>

      <footer className="tm__foot">
        <p className="pnote">Live prices and volume from Binance. Your orders and balances are on the trading platform.</p>
        {/* the hero holds the one filled way in; this is the pair-specific one, outlined */}
        <a className="fh__btn fh__btn--ghost" href={`${MARKETS_URL}trade/${p.id}`} target="_blank" rel="noopener">
          Trade {p.base}/{p.quote} on Remittix Markets
          <ArrowOut className="icon-16" />
        </a>
      </footer>
    </section>
  );
}
