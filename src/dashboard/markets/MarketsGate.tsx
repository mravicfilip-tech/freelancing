import { useEffect, useState } from 'react';
import { Sidebar } from '../Sidebar';
import { MobileNav } from '../MobileNav';
import { Topbar } from '../Topbar';
import { theme } from '../theme';
import { PositionsGlyph, SpotGlyph, WalletGlyph } from '../products/art';
import { MarketsHero } from './MarketsHero';
import { Terminal } from './Terminal';
import { PairList } from './PairList';
import { PAIRS } from './feed';
import { useFeed } from './useFeed';
import '../../components/FigmaHero/FigmaHero.css';
import '../dashboard.css';
import '../products/products.css';

const FEATURES = [
  { Glyph: SpotGlyph, title: 'Spot and perpetual markets', body: 'Choose the market and trading product that fits your strategy.' },
  { Glyph: WalletGlyph, title: 'Wallet-connected access', body: 'Connect a supported wallet to deposit, trade and withdraw.' },
  { Glyph: PositionsGlyph, title: 'Manage every position', body: 'Review open positions, orders, trade history and account equity.' },
];

/**
 * Markets is a gateway: the trading product lives on its own domain. The
 * hero picks a pair and shows it live, the terminal under it follows the
 * pick, and every pair is a way in. If the prices don't load, one card says
 * so with a Retry in place of the terminal and the table.
 */
export function MarketsGate() {
  const mode = theme.use();
  const [sel, setSel] = useState(PAIRS[0].id);
  const feed = useFeed(sel);
  useEffect(() => {
    document.documentElement.dataset.dashTheme = mode;
    return () => {
      delete document.documentElement.dataset.dashTheme;
    };
  }, [mode]);

  return (
    <div className="dash pd pd-markets" data-theme={mode}>
      <Sidebar active="markets" />
      <main className="dash__main">
        <Topbar title="Markets" />
        <MarketsHero feed={feed} sel={sel} onSel={setSel} />

        {feed.status === 'error' ? (
          <section className="card tm-off" role="alert">
            <div>
              <h2 className="card__title">Live prices didn&rsquo;t load</h2>
              <p className="pnote">Check your connection and try again. The markets are still open on Remittix Markets.</p>
            </div>
            <button type="button" className="fh__btn fh__btn--ghost" onClick={feed.retry}>
              Retry
            </button>
          </section>
        ) : (
          <>
            <Terminal feed={feed} sel={sel} />
            <PairList feed={feed} />
          </>
        )}

        <section className="pfeat" aria-label="What Remittix Markets offers">
          {FEATURES.map(({ Glyph, title, body }) => (
            <article className="card pfeat__item" key={title}>
              <span className="pfeat__glyph"><Glyph /></span>
              <h3 className="pfeat__title">{title}</h3>
              <p className="pfeat__body">{body}</p>
            </article>
          ))}
        </section>
      </main>
      <MobileNav active="markets" />
    </div>
  );
}
