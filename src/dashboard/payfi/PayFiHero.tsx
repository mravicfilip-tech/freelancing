import { useState } from 'react';
import { TokenSelect } from '../TokenSelect';
import type { TokenId } from '../data';
import { refreshRates, useRates } from '../prices';
import { ArrowUp, ChevronRight, PayMark } from '../icons';
import { RequestForm, type Copy } from '../products/RequestForm';
import { Tick, useCount, useStageHero } from '../products/useStageHero';
import { CorridorSelect } from './CorridorSelect';
import { CORRIDORS } from './corridors';
import '../earn/earnHero.css';
import '../products/stageHero.css';

const money = (v: number, d = 2) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

/**
 * PayFi's hero, in Earn's shape: what it is, three ticked reasons, the transfer set up and what the
 * bank receives with the way in on the left; on the right the transfer on a glass card in the
 * indigo wire, what arrives and the three legs it takes. Rates and fees are illustrative.
 *
 * Sending is the beta request: Request beta access swaps the transfer for the email step in place,
 * and Back to the transfer brings it back.
 */
export function PayFiHero({ copy }: { copy: Copy }) {
  const { root, host, fx, live, surge } = useStageHero('.ecalc__head, .ecalc__row, .ecalc__value, .ecalc__back, .shc__leg');
  const [token, setToken] = useState<TokenId>('ETH');
  const [amount, setAmount] = useState('0.5');
  const [iso, setIso] = useState('GB');
  const [asking, setAsking] = useState(false);

  const c = CORRIDORS.find((x) => x.iso === iso)!;
  const rates = useRates();
  /* The coin's live dollar price, as on Markets; until it lands the figures it drives are
     skeletons, and if it never does the card says so. The corridors' FX and fees stay illustrative. */
  const usd = rates.usd[token];
  const known = usd !== undefined;
  const failed = !known && rates.status === 'error';
  const n = Number.parseFloat(amount) || 0;
  const gross = known ? n * usd : 0;
  const net = Math.max(0, gross - c.fee);
  const gets = net * c.perUsd;
  const shown = useCount(live && known ? gets : 0);
  const wait = (text: string) => (failed ? null : <span className="skel is-text">{text}</span>);
  const eta = c.eta.toLowerCase();

  return (
    <section ref={root} className="card ehero shx" aria-labelledby="payfi-title">
      <div className="ehero__info">
        <div className="promo__top">
          <p className="ehero__kicker">Private beta · Access by approval</p>
        </div>
        <h2 className="flash__title" id="payfi-title">
          Crypto in. Fiat out.
        </h2>
        <p className="flash__copy">
          Convert supported crypto into fiat and send funds directly to bank accounts through Remittix PayFi. Built for faster,
          simpler cross-border payments from one dashboard.
        </p>

        <ul className="gold__ticks">
          <li>
            <Tick />
            <span>Send supported crypto, the bank receives fiat</span>
          </li>
          <li>
            <Tick />
            <span>Flat fee, nothing on FX</span>
          </li>
          <li>
            <Tick />
            <span>Follow every payment from your dashboard</span>
          </li>
        </ul>

        {asking ? (
          <div className="shx__ask">
            <p className="pc__ask-lead">
              <ArrowUp className="icon-16" />
              Sending needs beta access.
            </p>
            <RequestForm storageKey="rtx-payfi-beta" copy={copy} id="payfi-email" autoFocus />
            <button type="button" className="link-quiet pc__back" onClick={() => setAsking(false)}>
              <ChevronRight className="icon-14 pc__back-chev" />
              Back to the transfer
            </button>
          </div>
        ) : (
          <>
            {/* the transfer: set here, read off the card */}
            <div className="ehero__dock shx__dock shx__dock--send">
              <div className="pc__field">
                <label className="field__label" htmlFor="pf-amount">
                  You send
                </label>
                <div className="field__control pc__send">
                  <input
                    id="pf-amount"
                    className="field__input"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value.replace(/[^\d.]/g, ''));
                      surge(0.5);
                    }}
                    placeholder="0"
                  />
                  <span className="set-sep" aria-hidden="true" />
                  <TokenSelect
                    value={token}
                    onChange={(t) => {
                      setToken(t);
                      surge(1.4);
                    }}
                  />
                </div>
              </div>
              <div className="pc__field">
                <label className="field__label" htmlFor="pf-to">
                  Recipient&rsquo;s bank is in
                </label>
                <div className="field__control">
                  <CorridorSelect
                    id="pf-to"
                    value={iso}
                    onChange={(v) => {
                      setIso(v);
                      surge(1.4);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="flash__code ehero__stub">
              <span className="ehero__stubText">
                <span className="flash__code-label">Recipient gets</span>
                <span className="ehero__top shx__fig">
                  {known ? money(gets) : failed ? <span className="shx__na">Unavailable</span> : wait('0,000.00')} {!failed && <small>{c.ccy}</small>}
                </span>
              </span>
              <button type="button" className="copy ehero__go" onClick={() => setAsking(true)}>
                Request beta access
              </button>
            </div>
          </>
        )}
      </div>

      {/* the transfer on a stage of its own */}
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
                    <PayMark id={token} className="ecalc__mark" />
                    <span>
                      <b>PayFi transfer</b>
                      <small>
                        {token} to {c.ccy} · {c.rail}
                      </small>
                    </span>
                  </span>
                  <span className="shc__tag">Illustrative</span>
                </div>
                <div className="ecalc__row">
                  <p className="ecalc__label">Recipient gets</p>
                  <span className="ecalc__apy">{c.eta}</span>
                </div>
                {failed ? (
                  <p className="shc__off" role="status">
                    The live {token} price didn&rsquo;t load.{' '}
                    <button type="button" className="link-quiet" onClick={() => void refreshRates()}>
                      Retry
                    </button>
                  </p>
                ) : (
                  <p className="ecalc__value" aria-live="polite">
                    {known ? money(shown) : wait('0,000.00')}
                    <small className="shc__unit">{c.ccy}</small>
                  </p>
                )}
                <p className="ecalc__back">
                  to {/^[AEIO]/.test(c.country) ? 'an' : 'a'} {c.country} bank account
                </p>

                <ol className="shc__legs" aria-label="How it moves">
                  <li className="shc__leg">
                    <span className="shc__legText">
                      <span className="shc__legK">Leaves your wallet</span>
                      <span className="shc__legSub">{known ? `≈ $${money(gross)}` : wait('≈ $0,000.00')}</span>
                    </span>
                    <b>
                      {n ? money(n, 4) : '0'} {token}
                    </b>
                  </li>
                  <li className="shc__leg">
                    <span className="shc__legText">
                      <span className="shc__legK">After the flat fee</span>
                      <span className="shc__legSub">{money(c.fee)} USDT, nothing on FX</span>
                    </span>
                    <b>{known ? `$${money(net)}` : wait('$0,000.00')}</b>
                  </li>
                  <li className="shc__leg">
                    <span className="shc__legText">
                      <span className="shc__legK">Lands at the bank</span>
                      <span className="shc__legSub">
                        {c.rail}, {eta}
                      </span>
                    </span>
                    {/* the amount is the card's figure already, so this leg gives the rate it lands at */}
                    <b>
                      1 USD = {money(c.perUsd, c.perUsd >= 10 ? 1 : 3)} {c.ccy}
                    </b>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
