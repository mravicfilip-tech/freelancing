/**
 * The two moments the Airdrop Pass popup hangs on.
 *
 * `bought()` says a purchase of $RTX has gone through. The buy panel calls it on its Buy button for
 * now, since nothing is charged here yet; when payments are wired, call it once the purchase is
 * confirmed and take it off the button.
 */
export const BOUGHT = 'rtx:bought';
export const bought = () => window.dispatchEvent(new Event(BOUGHT));

/** Brings the RTX Airdrop Pass card to the front of the campaigns and into view. */
export const SHOW_PASS = 'rtx:show-airdrop-pass';
export const showPass = () => window.dispatchEvent(new Event(SHOW_PASS));
