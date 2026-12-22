/**
 * The RTX Airdrop Pass (Leo, 21 Dec): an optional paid delivery of a buyer's RTX to their wallet
 * before launch. The words are Leo's, from his dashboard mock (its Token delivery card, its Manual
 * claim row and its Review your purchase dialog); the button's are Filip's, as on the website.
 */
export const AIRDROP = {
  badge: 'Optional',
  title: 'RTX Airdrop Pass',
  copy: 'Get your RTX tokens delivered to your wallet before launch.',
  points: ['The fee covers delivery only', 'Your RTX allocation stays the same', 'Prefer to claim your RTX yourself? No pass is required'],
  fee: 'Delivery fee',
  price: '$29.99',
  cta: 'Get Airdrop Pass',
  /* The dashboard sells no pass yet, so this goes to the buy panel, as the slider's other cards do,
     until the pass has a checkout of its own. */
  href: '#buy',
};
