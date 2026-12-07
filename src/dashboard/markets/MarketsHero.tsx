import { ArrowOut, PayMark, RtxMark } from '../icons';
import type { TokenId } from '../data';
import { Tick, useDir, useStageHero } from '../products/useStageHero';
import { PAIRS, fmt, pct, vol, type Pair } from './feed';
import type { Books } from './useFeed';
import { MARKETS_URL } from './urls';
import '../earn/earnHero.css';
import '../products/stageHero.css';

const W = 360;
const H = 96;

function Mark({ p, className }: { p: Pair; className: string }) {
  return p.base === 'RTX' ? <RtxMark className={className} /> : <PayMark id={p.base as TokenId} className={className} />;
}

/** The picked pair's closes as a line over a flat wash, ending on a dot at the last price. */
function Line({ closes }: { closes: number[] }) {
  const lo = Math.min(...closes);
  const hi = Math.max(...closes);
  const span = hi - lo || 1;
  const x = (i: number) => (i / (closes.length - 1)) * W;
  const y = (v: number) => 6 + (1 - (v - lo) / span) * (H - 12);
  const pts = closes.map((c, i) => `${x(i).toFixed(1)},${y(c).toFixed(1)}`);
  const last = closes[closes.length - 1];
  return (
    <div className="shc__chart" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <path className="shc__area" d={`M0,${H} L${pts.join(' L')} L${W},${H} Z`} />
        <polyline className="shc__line" points={pts.join(' ')} />
        <line className="shc__last" x1="0" x2={W} y1={y(last)} y2={y(last)} />
      </svg>
      <span className="shc__dot" style={{ top: `${(y(last) / H) * 100}%` }} />
    </div>
  );
}

/**
 * Markets' hero, in Earn's shape: what the platform is, three ticked reasons, the market picker
 * and the picked pair's price with the way in on the left; on the right that pair on a glass card
 * in the indigo wire, ticking. The picker also sets the terminal under the hero. Prices are
 * indicative, as the rest of the page says, and flash the way they moved without counting.
 */
export function MarketsHero({ books, sel, onSel }: { books: Books; sel: string; onSel: (id: string) => void }) {
  const { root, host, fx, surge } = useStageHero('.ecalc__head, .ecalc__row, .ecalc__value, .shc__chart, .shc__stats');
  const p = PAIRS.find((x) => x.id === sel)!;
  const candles = books[sel];
  const last = candles[candles.length - 1].c;
  const ch = pct(last, candles[0].o);
  const dir = useDir(last, sel);
  const name = `${p.base}/${p.quote}`;
  const kind = p.kind === 'Perp' ? 'Perpetual' : 'Spot';

  return (
    <section ref={root} className="card ehero shx" aria-labelledby="markets-title">
      <div className="ehero__info">
        <div className="promo__top">
          <p className="ehero__kicker">Dedicated trading platform</p>
        </div>
        <h2 className="flash__title" id="markets-title">
          Trade crypto with Remittix Markets
        </h2>
        <p className="flash__copy">
          Access spot and perpetual markets through the dedicated Remittix trading platform. Connect your wallet to view live
          markets, manage positions and place trades.
        </p>

        <ul className="gold__ticks">
          <li>
            <Tick />
            <span>Spot and perpetual pairs against USDT</span>
          </li>
          <li>
            <Tick />
            <span>Connect a supported wallet to deposit, trade and withdraw</span>
          </li>
          <li>
            <Tick />
            <span>Positions, orders, trade history and equity in one place</span>
          </li>
        </ul>

        {/* the market: picked here, read off the card and the terminal */}
        <div className="ehero__dock shx__dock">
          <span className="shx__dockLabel" id="mh-market">
            Market
          </span>
          {/* one Tab stop; the arrows move the pick, as a radio group does */}
          <div
            className="shx__pairs"
            role="radiogroup"
            aria-labelledby="mh-market"
            onKeyDown={(e) => {
              const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
              const i = PAIRS.findIndex((x) => x.id === sel);
              const to = e.key === 'Home' ? 0 : e.key === 'End' ? PAIRS.length - 1 : step ? (i + step + PAIRS.length) % PAIRS.length : -1;
              if (to < 0) return;
              e.preventDefault();
              onSel(PAIRS[to].id);
              surge(1.4);
              e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[to]?.focus();
            }}
          >
            {PAIRS.map((x) => (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={x.id === sel}
                tabIndex={x.id === sel ? 0 : -1}
                className="shx__pair"
                onClick={() => {
                  if (x.id === sel) return;
                  onSel(x.id);
                  surge(1.4);
                }}
              >
                <Mark p={x} className="shx__pairMark" />
                <span className="shx__pairName">
                  {x.base}
                  <span className="sr-only">/{x.quote}</span>
                </span>
                {x.kind === 'Perp' && <span className="mtk__kind">Perp</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="flash__code ehero__stub">
          <span className="ehero__stubText">
            <span className="flash__code-label">{name} · Indicative</span>
            <span className="ehero__top">
              <span key={last} className="shx__px" data-dir={dir}>
                {fmt(last, p.decimals)}
              </span>{' '}
              <small>USDT</small>
            </span>
          </span>
          <a className="copy ehero__go" href={MARKETS_URL} target="_blank" rel="noopener">
            Launch Remittix Markets
            <ArrowOut className="icon-16" />
          </a>
        </div>
      </div>

      {/* the picked pair on a stage of its own */}
      <div className="ehero__field" data-phase="charge">
        <span className="ehero__grid" aria-hidden="true" />
        <span className="ehero__halo" aria-hidden="true" />

        <div className="ehero__stage">
          <div className="ehero__anchor">
            <div className="ecalc__pose">
              <div ref={host} className="ecalc shc">
                <canvas ref={fx} className="ecalc__fx" aria-hidden="true" />
                <div className="ecalc__head">
                  <span className="ecalc__pool">
                    <Mark p={p} className="ecalc__mark" />
                    <span>
                      <b>{name}</b>
                      <small>{kind} · Remittix Markets</small>
                    </span>
                  </span>
                  <span className="shc__tag">Indicative</span>
                </div>
                <div className="ecalc__row">
                  <p className="ecalc__label">Last price</p>
                  <span className="shc__chg" data-dir={ch >= 0 ? 'up' : 'down'}>
                    {ch >= 0 ? '+' : ''}
                    {ch.toFixed(2)}%
                  </span>
                </div>
                <p className="ecalc__value">
                  <span key={last} className="shc__px" data-dir={dir}>
                    {fmt(last, p.decimals)}
                  </span>
                  <small className="shc__unit">USDT</small>
                </p>
                <Line closes={candles.map((c) => c.c)} />
                <dl className="shc__stats">
                  <div>
                    <dt>24h high</dt>
                    <dd>{fmt(Math.max(...candles.map((c) => c.h)), p.decimals)}</dd>
                  </div>
                  <div>
                    <dt>24h low</dt>
                    <dd>{fmt(Math.min(...candles.map((c) => c.l)), p.decimals)}</dd>
                  </div>
                  <div>
                    <dt>24h volume</dt>
                    <dd>{vol(p.volume)}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
