# remittix-9, wallet jumpout animation

Client ask on WhatsApp, 8 Dec, under the Homepage, Wallet and Dashboard links. "Can you also make
that jumpout homepage animation for the wallet please". Filip answered the hardened kickoff with
"yes" on 8 Dec, so every default below stands.

## Kickoff answers

1. Which page and who sees it. /wallet only, on a first visit. At most one opener per browser
   session across the whole site. A visitor who already had the Earn opener, or who arrived from
   the homepage's wallet slide, lands on /wallet with no popup. The page's phone waits hidden while
   the popup is up, and nothing else on /wallet changes.
2. What it shows. The Earn opener's beats (EarnIntro.tsx), the wire tracing the object while the
   count runs to 100%, then the headline and the button, X or Escape to close. The object is the
   wallet phone with its screen dark and only the Remittix mark lit, flying into the page's phone
   on close. The full app screen shows only once the phone is on the page, so nothing in the popup
   is under 12px. The words are /wallet's own title and button text as they stand, placeholders
   until Leo confirms them.
3. Baseline. remittix-website 9e22153, plus the download fix 1812a83 once it ships.
4. Output. A prototype on a new claude/ branch in remittix-website, with a preview link.
5. Done. No open sev 1 in /uireview at 1920, 1440 and 390 in both themes, plus Filip's ship line
   on the preview.

The button closes into the page and never starts a download until the APK is on the site
(`APK.ready` in WalletPage.tsx).

## Read first

- `taste.md` entries 2026-12-07 14:51 (REJECTED, an app screen in the popup) and 15:26 (the
  accepted Earn opener), and 2026-12-08 15:12 (this direction).
- `src/components/FigmaHero/EarnIntro.tsx` and `GoldenIntro.tsx`, the two openers.
- `src/components/FigmaHero/ticketVariant.ts`, where each opener keeps its own session key today.
  The one per session rule needs a shared key or a check of both.
- `src/components/WalletPage/WalletPage.tsx`, `WalletSlide.tsx` with `variant="page"`, `WalletPhone.tsx`.
