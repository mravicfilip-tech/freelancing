import { ArrowOut } from '../icons';
import { MARKETS_URL } from './urls';
import { Skel } from '../Skeleton';
import { PAIRS, fmt, vol } from './feed';
import type { Feed } from './useFeed';

function Spark({ closes }: { closes: number[] }) {
  const lo = Math.min(...closes), hi = Math.max(...closes), span = hi - lo || 1;
  const pts = closes.map((c, i) => `${(i / (closes.length - 1)) * 80},${22 - ((c - lo) / span) * 20 + 1}`).join(' ');
  const up = closes[closes.length - 1] >= closes[0];
  return (
    <svg viewBox="0 0 80 24" className={`pl__spark${up ? ' is-up' : ' is-down'}`} aria-hidden="true"><polyline points={pts} /></svg>
  );
}

/**
 * Every market on the platform: last, 24h change and volume, two days of hourly closes, and the way
 * in. It reads the page's live feed, so a pair shows one price wherever it appears.
 */
export function PairList({ feed }: { feed: Feed }) {
  const rows = PAIRS.map((p) => ({ p, st: feed.stats[p.id], cs: feed.candles[p.id] }));
  return (
    <section className="card orders pl" aria-labelledby="pl-title">
      <header className="card__head">
        <div>
          <h2 className="card__title" id="pl-title">Markets on the platform</h2>
          <p className="orders__sub">Spot pairs, live prices from Binance</p>
        </div>
        <a className="link-quiet" href={MARKETS_URL} target="_blank" rel="noopener">
          All markets
          <ArrowOut className="icon-14" />
        </a>
      </header>
      <div className="orders__scroll">
        <table className="orders__table">
          <thead>
            <tr>
              <th scope="col">Market</th>
              <th scope="col">Type</th>
              <th scope="col">Last</th>
              <th scope="col">24h</th>
              <th scope="col" className="pl__vol">24h volume</th>
              <th scope="col" className="pl__day"><span className="sr-only">Last day</span></th>
              <th scope="col" className="is-right"><span className="sr-only">Trade</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, st, cs }) => {
              const ch = st?.chg ?? 0;
              return (
                <tr key={p.id}>
                  <td className="pl__mkt"><b>{p.base}</b><span>/{p.quote}</span></td>
                  <td className="pl__kind is-a">{p.kind === 'Perp' ? 'Perpetual' : 'Spot'}</td>
                  <td className="num pl__last is-key">{st ? fmt(st.last, p.decimals) : <Skel w={84} h={16} />}</td>
                  <td className={`num pl__chg is-b${ch >= 0 ? ' is-up' : ' is-down'}`}>{st ? `${ch >= 0 ? '+' : ''}${ch.toFixed(2)}%` : <Skel w={52} h={16} />}</td>
                  <td className="num pl__vol">{st ? vol(st.vol) : <Skel w={48} h={16} />}</td>
                  <td className="pl__day">{cs?.length ? <Spark closes={cs.map((c) => c.c)} /> : <Skel w={80} h={24} r={6} />}</td>
                  <td className="is-right is-c"><a className="chip pl__go" href={`${MARKETS_URL}trade/${p.id}`} target="_blank" rel="noopener">Trade</a></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
