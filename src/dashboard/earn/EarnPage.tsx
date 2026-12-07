import { useEffect } from 'react';
import { Sidebar } from '../Sidebar';
import { MobileNav } from '../MobileNav';
import { Topbar } from '../Topbar';
import { theme } from '../theme';
import { CheckIcon, PayMark, RtxMark } from '../icons';
import { EarnHero } from './EarnHero';
import '../../components/FigmaHero/FigmaHero.css';
import '../dashboard.css';
import '../settings/settings.css';
import '../products/products.css';

const PRODUCTS = [
  {
    title: 'Flexible Savings',
    body: 'Earn a variable rate while retaining access to your supported assets, subject to product terms.',
    points: ['Variable reward rate', 'Flexible access to funds', 'Rewards tracked in your dashboard'],
  },
  {
    title: 'Fixed Term Savings',
    body: 'Lock supported assets for a selected period and earn the stated fixed rate for that term.',
    points: ['Fixed rate for the selected term', 'Clear maturity date', 'Simple reward tracking'],
  },
];

type Asset = 'USDC' | 'USDT' | 'ETH' | 'USDS' | 'wBTC';

/**
 * The pools on Remittix Earn's shelf, as remittix-earn lists them (src/earn/pools.ts): each pool's
 * assets, its networks and the best APY it pays. Remittix is the fixed-term pool with the $RTX
 * boost; the rest are flexible, at a live APY the protocol sets.
 */
const POOLS: { id: string; name: string; fixed: boolean; assets: Asset[]; networks: string[]; best: number }[] = [
  { id: 'remittix', name: 'Remittix', fixed: true, assets: ['USDC', 'USDT', 'ETH'], networks: ['Ethereum', 'Base', 'Solana', 'Tron', 'Arbitrum', 'Polygon', 'Optimism', 'BSC', 'Avalanche', 'Algorand'], best: 17.4 },
  { id: 'maple', name: 'Maple', fixed: false, assets: ['USDC', 'USDT'], networks: ['Ethereum', 'Polygon'], best: 5.9 },
  { id: 'fluid', name: 'Fluid', fixed: false, assets: ['USDC', 'USDT'], networks: ['Ethereum', 'Base', 'Arbitrum'], best: 4.8 },
  { id: 'morpho', name: 'Morpho', fixed: false, assets: ['USDC', 'USDT', 'ETH'], networks: ['Ethereum', 'Base'], best: 4.5 },
  { id: 'aave', name: 'Aave v3', fixed: false, assets: ['USDC', 'USDT', 'wBTC'], networks: ['Ethereum', 'Base', 'Arbitrum', 'Polygon'], best: 3.9 },
  { id: 'spark', name: 'Spark', fixed: false, assets: ['USDC', 'USDT', 'USDS'], networks: ['Ethereum', 'Base'], best: 3.6 },
];
const BOOST = 4;

/** an asset's mark: the dashboard's own where it has one, else the Earn app's */
function AssetMark({ id }: { id: Asset }) {
  if (id === 'USDS' || id === 'wBTC') return <img className="icon-20" src={`/marks/${id.toLowerCase()}.svg`} alt="" width={20} height={20} />;
  return <PayMark id={id} className="icon-20" />;
}

/** a list of networks, the first two named and the rest counted when there are more than three */
const networks = (n: string[]) => (n.length > 3 ? `${n.slice(0, 2).join(', ')} and ${n.length - 2} more` : n.join(', '));

/**
 * Earn, live for all users: the hero says so in the campaign slider's card,
 * with an earnings card that works on the real pool rates, and its one action
 * opens Remittix Earn, where deposits are made. Under it, every pool on the
 * shelf, then the two kinds of plan.
 */
export function EarnPage() {
  const mode = theme.use();
  useEffect(() => {
    document.documentElement.dataset.dashTheme = mode;
    return () => {
      delete document.documentElement.dataset.dashTheme;
    };
  }, [mode]);

  return (
    <div className="dash pd pd-earn" data-theme={mode}>
      <Sidebar active="earn" />
      <main className="dash__main">
        <Topbar title="Earn" />
        <EarnHero />

        <section className="card orders" aria-labelledby="ea-title">
          <header className="card__head">
            <div>
              <h2 className="card__title" id="ea-title">Pools on Remittix Earn</h2>
              <p className="orders__sub">Every pool you can deposit into, with the best APY it pays today. Deposits are made on Remittix Earn.</p>
            </div>
          </header>
          <div className="orders__scroll">
            <table className="orders__table ea">
              <thead>
                <tr>
                  <th scope="col">Pool</th>
                  <th scope="col">Plan</th>
                  <th scope="col">Assets</th>
                  <th scope="col" className="ea__net">Networks</th>
                  <th scope="col" className="is-right">APY</th>
                </tr>
              </thead>
              <tbody>
                {POOLS.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="orders__method">
                        {p.id === 'remittix' ? <RtxMark className="icon-22" /> : <img className="icon-22" src={`/marks/${p.id}.svg`} alt="" width={22} height={22} />}
                        <b>{p.name}</b>
                      </span>
                    </td>
                    <td className="is-a">{p.fixed ? `Fixed term, +${BOOST}% with $RTX` : 'Flexible'}</td>
                    <td className="is-b">
                      <span className="ea__assets">
                        <span className="ea__marks" aria-hidden="true">
                          {p.assets.map((a) => (
                            <AssetMark key={a} id={a} />
                          ))}
                        </span>
                        {p.assets.join(', ')}
                      </span>
                    </td>
                    <td className="ea__net is-c">{networks(p.networks)}</td>
                    <td className="is-right is-key">
                      <span className="ea__apy">
                        {p.fixed ? 'Up to' : 'Live, up to'} <b>{p.best.toFixed(1)}%</b>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="pduo">
          {PRODUCTS.map((p) => (
            <section className="card pduo__card" key={p.title} aria-labelledby={`earn-${p.title.split(' ')[0].toLowerCase()}`}>
              <header className="card__head">
                <div>
                  <h2 className="card__title" id={`earn-${p.title.split(' ')[0].toLowerCase()}`}>{p.title}</h2>
                  <p className="orders__sub">{p.body}</p>
                </div>
              </header>
              <ul className="plist">
                {p.points.map((pt) => (
                  <li key={pt}>
                    <span className="plist__tick" aria-hidden="true"><CheckIcon className="icon-16" /></span>
                    {pt}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

      </main>
      <MobileNav active="earn" />
    </div>
  );
}
