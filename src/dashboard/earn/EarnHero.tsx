import { useEffect, useRef, useState } from 'react';
import { PayMark, RtxMark } from '../icons';
import { electric, fromPolyline, type Electric } from '../tokenLaunch/electric';
import { rounded } from '../tokenLaunch/OnAir';
import { useTheme, wireLook } from '../tokenLaunch/wireLook';
import './earnHero.css';

/** Remittix Earn itself, where deposits are made. */
export const EARN_URL = 'https://remittixearn.io';

/**
 * The Remittix pool's USDT market on Ethereum, as remittix-earn has it (src/earn/pools.ts): its
 * four terms, the APY for each, and the $RTX boost at its top tier (100,000 $RTX and over).
 * The headline's 22% is Leo's figure; this pool's best is 17.4 + 4 = 21.4.
 */
const POOL = {
  terms: [30, 90, 180, 365],
  rates: [5.2, 8.8, 13.6, 17.4],
  boost: 4,
  boostFrom: '100,000',
};
const HEADLINE_APY = 22;

/* the deposit runs from $100 to $100,000 on a log scale, in round steps */
const MIN = 100;
const MAX = 100_000;
const STEPS = 1000;
const toAmount = (pos: number) => {
  const raw = MIN * Math.pow(MAX / MIN, pos / STEPS);
  const step = raw < 1_000 ? 10 : raw < 10_000 ? 100 : 1_000;
  return Math.min(MAX, Math.round(raw / step) * step);
};
const toPos = (amount: number) => Math.round((STEPS * Math.log(amount / MIN)) / Math.log(MAX / MIN));

/** what a deposit earns over `days` at an APY: the year's rate compounded down to the term */
const reward = (amount: number, apy: number, days: number) => amount * (Math.pow(1 + apy / 100, days / 365) - 1);

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const whole = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const short = (n: number) => (n < 10_000 ? whole(n) : `$${(n / 1000).toFixed(1)}k`);
const day = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** a figure that runs to its new value after the reader's own change, and lands at once when still */
function useCount(target: number, ms = 650) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    if (still()) {
      cur.current = target;
      setV(target);
      return;
    }
    const from = cur.current;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      cur.current = from + (target - from) * (1 - Math.pow(1 - k, 3));
      setV(cur.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

/** a tick on the dashboard's confirming green, as on the slider's cards */
function Tick() {
  return (
    <svg className="gold__tick" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.8 10.3 8.6 13 14.2 7.2" />
    </svg>
  );
}

/**
 * Earn's hero, in the shape of the dashboard's campaign slider: what it is, three ticked reasons,
 * the deposit and the top rate with the way in on the left; on the right an earnings card on a
 * stage of its own, in the indigo wire, that works. The deposit slider sets the amount, the term
 * columns are the term picker, and the $RTX chip adds the boost; the reward counts to each new
 * figure and the wire surges as it does.
 *
 * When the card comes into view it charges in the dark while the wire traces its edge, then its
 * figures come up, the columns grow and the chip arrives. With reduced motion it is simply there.
 */
export function EarnHero() {
  const root = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const wire = useRef<Electric | null>(null);
  const drawn = useRef(false);
  const theme = useTheme();

  const [term, setTerm] = useState(3);
  const [pos, setPos] = useState(toPos(10_000));
  const [boost, setBoost] = useState(false);
  const [live, setLive] = useState(false);

  const amount = toAmount(pos);
  const days = POOL.terms[term];
  const apy = POOL.rates[term] + (boost ? POOL.boost : 0);
  const earned = reward(amount, apy, days);
  const shown = useCount(live ? earned : 0);
  /* the columns are scaled to the best the pool pays, so the boost visibly tops each one up */
  const top = reward(amount, POOL.rates[3] + POOL.boost, 365);

  const surge = (k: number) => wire.current?.surge(k);

  // the wire round the card, in the theme's colours
  useEffect(() => {
    if (!host.current || !fx.current) return;
    const e = electric(fx.current, host.current, {
      ...wireLook(host.current, theme, 0.6),
      pad: 0.12,
      shape: (w, h) => fromPolyline(rounded(w, h, (w * 22) / 400)),
      unit: (w) => w / 420,
      amp: 0.3,
      surgeAmp: 0.3,
      halo: 0.55,
      sparks: false,
      draw: drawn.current ? 1 : 0,
      tip: 'comet',
    });
    wire.current = e;
    return () => {
      e.stop();
      wire.current = null;
    };
  }, [theme]);

  // it only runs while it is on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => wire.current?.setRunning(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the entrance, the first time it is seen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const field = el.querySelector<HTMLElement>('.ehero__field')!;
    const unhold = () => void delete field.dataset.phase;
    const done = () => {
      drawn.current = true;
      wire.current?.setDraw(1);
      unhold();
      setLive(true);
    };
    if (still()) {
      done();
      return;
    }
    let cancelled = false;
    let ctx: gsap.Context | undefined;

    const play = () =>
      import('gsap').then(
        ({ gsap }) => {
          if (cancelled) return;
          ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.from('.ehero__halo', { scale: 0.7, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0);
            tl.from('.ehero__info > :not(.gold__ticks)', { y: 12, opacity: 0, duration: 0.6, stagger: 0.07, clearProps: 'transform,opacity' }, 0);
            // the card rises in the dark while the wire traces its edge
            tl.from('.ecalc', { y: 24, rotationY: -18, opacity: 0, transformPerspective: 1200, duration: 0.9, clearProps: 'transform,opacity' }, 0.1);
            const trace = { p: 0 };
            tl.to(trace, { p: 1, duration: 1.1, ease: 'power1.inOut', onUpdate: () => wire.current?.setDraw(trace.p) }, 0.2);
            tl.add(() => {
              drawn.current = true;
              setLive(true);
              surge(2);
            }, 1.15);
            // then it lights: the figures, the columns, the chip and the deposit
            tl.from('.ecalc__head, .ecalc__row, .ecalc__value, .ecalc__back', { y: 8, opacity: 0, duration: 0.5, stagger: 0.06 }, 1.15);
            tl.from('.ecalc__grow', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.08, clearProps: 'transform' }, 1.3);
            tl.from('.ecalc__amt, .ecalc__meta', { opacity: 0, duration: 0.4, stagger: 0.05 }, 1.5);
            tl.from('.ehero__chip', { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(2.2)', clearProps: 'transform,opacity' }, 1.6);
            tl.from('.gold__ticks li', { x: -10, opacity: 0, duration: 0.5, stagger: 0.12 }, 1.2);
            tl.from('.gold__tick', { scale: 0.4, duration: 0.5, ease: 'back.out(2.4)', stagger: 0.12, transformOrigin: '50% 50%' }, 1.2);
            // the tweens above now hold their own start, so the stage can stop holding it
            unhold();
            // after that the wire surges now and then
            gsap.timeline({ repeat: -1, repeatDelay: 4.6, delay: 4 }).add(() => surge(1.2));
          }, el);
        },
        done,
      );

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        play();
      },
      { threshold: 0.35 },
    );
    io.observe(field);
    return () => {
      cancelled = true;
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="card ehero" aria-labelledby="earn-title">
      <div className="ehero__info">
        <div className="promo__top">
          <p className="ehero__kicker">
            <i aria-hidden="true" />
            Live now · Open to every wallet
          </p>
        </div>
        <h2 className="flash__title" id="earn-title">
          RTX Earn is live for all users
        </h2>
        <p className="flash__copy">
          Earn up to {HEADLINE_APY}% APY on your crypto. Lock USDT for a fixed term, hold $RTX for a higher rate, and track every
          reward as it accrues.
        </p>

        <ul className="gold__ticks">
          <li>
            <Tick />
            <span>Fixed terms of 30, 90, 180 or 365 days</span>
          </li>
          <li>
            <Tick />
            <span>Up to 4% more APY for holding $RTX</span>
          </li>
          <li>
            <Tick />
            <span>Flexible pools you can withdraw from any time</span>
          </li>
        </ul>

        {/* the deposit: set here, read off the card */}
        <div className="ehero__dock">
          <span className="ehero__dockHead">
            <label htmlFor="ehero-amount">Deposit</label>
            <output htmlFor="ehero-amount" className="ehero__dockValue">
              {whole(amount)} <small>USDT</small>
            </output>
          </span>
          <span className="ehero__dockTrack">
            <input
              id="ehero-amount"
              className="ehero__range"
              type="range"
              min={0}
              max={STEPS}
              step={1}
              value={pos}
              aria-valuetext={`${whole(amount)} USDT`}
              style={{ '--p': pos / STEPS } as React.CSSProperties}
              onChange={(e) => {
                setPos(Number(e.target.value));
                surge(0.5);
              }}
            />
            <span className="ehero__dockEnds" aria-hidden="true">
              <span>$100</span>
              <span>Estimate at today&rsquo;s rates</span>
              <span>$100k</span>
            </span>
          </span>
        </div>
        <div className="flash__code ehero__stub">
          <span className="ehero__stubText">
            <span className="flash__code-label">Earn up to</span>
            <span className="ehero__top">
              {HEADLINE_APY}% <small>APY</small>
            </span>
          </span>
          <a className="copy ehero__go" href={EARN_URL} target="_blank" rel="noopener">
            Start earning
            <svg viewBox="0 0 16 16" className="icon-16" aria-hidden="true">
              <path d="M3 8h9M8.5 4 12.5 8 8.5 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* the earnings card's own stage */}
      <div className="ehero__field" data-phase="charge">
        <span className="ehero__grid" aria-hidden="true" />
        <span className="ehero__halo" aria-hidden="true" />

        <div className="ehero__stage">
          <div className="ehero__anchor">
            <div className="ecalc__pose">
              <div ref={host} className="ecalc">
                <canvas ref={fx} className="ecalc__fx" aria-hidden="true" />
                <div className="ecalc__head">
                  <span className="ecalc__pool">
                    <PayMark id="USDT" className="ecalc__mark" />
                    <span>
                      <b>Remittix pool</b>
                      <small>USDT · Ethereum · Fixed term</small>
                    </span>
                  </span>
                </div>
                <div className="ecalc__row">
                  <p className="ecalc__label">You earn in {days} days</p>
                  <span className="ecalc__apy" aria-live="polite">
                    <b>{apy.toFixed(1)}%</b> APY
                  </span>
                </div>
                <p className="ecalc__value" aria-live="polite">
                  <span className="ecalc__plus">+</span>
                  {money(shown)}
                </p>
                <p className="ecalc__back">
                  Back {money(amount + earned)} on {day(days)}
                </p>

                <div className="ecalc__bars" role="radiogroup" aria-label="Term">
                  {POOL.terms.map((t, i) => {
                    const base = reward(amount, POOL.rates[i], t);
                    const full = reward(amount, POOL.rates[i] + POOL.boost, t);
                    const value = boost ? full : base;
                    return (
                      <button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={term === i}
                        aria-label={`${t} days at ${(POOL.rates[i] + (boost ? POOL.boost : 0)).toFixed(1)}% APY, earns ${whole(value)}`}
                        className="ecalc__bar"
                        style={{ '--k': base / top, '--kb': value / top } as React.CSSProperties}
                        onClick={() => {
                          setTerm(i);
                          surge(1.4);
                        }}
                      >
                        <span className="ecalc__col">
                          <span className="ecalc__grow">
                            <i className="ecalc__boostFill" />
                            <i className="ecalc__fill" />
                          </span>
                          <span className="ecalc__amt">{short(value)}</span>
                        </span>
                        <span className="ecalc__meta">
                          <span className="ecalc__term">{t} days</span>
                          <span className="ecalc__rate">{(POOL.rates[i] + (boost ? POOL.boost : 0)).toFixed(1)}%</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* the boost, a chip set on the card's corner */}
            <button
              type="button"
              role="switch"
              aria-checked={boost}
              className="ehero__chip"
              onClick={() => {
                setBoost((b) => !b);
                surge(2.2);
              }}
            >
              <RtxMark className="ehero__chipMark" />
              <span className="ehero__chipText">
                <b>$RTX boost +{POOL.boost}%</b>
                <small>Hold {POOL.boostFrom} $RTX</small>
              </span>
              <i className="ehero__switch" aria-hidden="true" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
