# remittix-22, the RTX Airdrop Pass popup in the dashboard

**22 Dec, reopened as a card.** Filip withdrew the popup on 21 Dec ("nevermind this was my mistake
keep it on website"), then on 22 Dec asked "Do same for dashboard as we did before". Built as a card
leading the promo slider, the way every campaign went on the dashboard, on claude/rtx-dash-airdrop off
bf50388. The card reads Get Airdrop Pass, Filip's words on the website, and goes to the buy panel.
The popup plan below is history.

Filip on 21 Dec, during remittix-21 round 3, "This needs to be a popup also on the dasboard, not the
website ok?". Asked back, he chose both: the website front page keeps it, and the dashboard gets the
same popup. Its button reads Leo's "Buy Airdrop Pass" there, not "View in dashboard".

## Where the dashboard stands

- The live dashboard is the freelancing branch claude/rtx-dash-ama-popup at bf50388, its own git
  history, not this studio branch. remittix-dashboard-ivory.vercel.app/dashboard serves it.
- `src/dashboard/Dashboard.tsx` mounts `amaPopup/AmaPopup` and `AmaBanner`. The RTX AMA On X ended
  20 Dec 5pm UTC, so both have stopped by themselves. The Airdrop popup takes that slot, shown on
  each sign-in, closed for the visit in sessionStorage, cleared on sign out (`auth/session.ts`),
  as the AMA popup does.
- Missing from the dashboard and needed by the popup, all in website claude/rtx-airdrop-pass:
  `FigmaHero/electric.ts` (the dashboard has older copies in goldenTicket/ and tokenLaunch/),
  `WIRE_DARK` from WalletSlide.tsx, `launch/LaunchTitle.tsx`, the popup frame in
  `launch/LaunchIntro.css`, the `Gsap` and `Timeline` types in `launch/motion.ts`, `Coin` from
  `xmas/GiftScene.tsx`, the `airdrop/` folder and `public/airdrop/`. gsap is already a dependency.
- No Token delivery card or pass purchase exists in the dashboard, so "Buy Airdrop Pass" has
  nowhere to go yet.

## Open for Filip

1. Where "Buy Airdrop Pass" goes until a Token delivery card exists.
2. A branch for it, claude/rtx-dash-airdrop off bf50388. This session may only push to
   claude/remittix-wallet-earn, and the doctrine starts a new task in a fresh session.

## Plan once answered

Port the popup from website claude/rtx-airdrop-pass at its accepted commit into
`src/dashboard/airdropPopup/`, the shared parts copied beside it so the dashboard's older copies stay
untouched, mounted where AmaPopup is, with the dashboard's sign-in rules. Shots at 1920, 1440 and
390, the dashboard under it unchanged against bf50388, baselint, a preview on remittix-dashboard,
/uireview, then Filip's go live line.
