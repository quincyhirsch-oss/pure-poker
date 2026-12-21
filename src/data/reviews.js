// ─────────────────────────────────────────────────────────────────────────────
// HAND REVIEWS — everything you'll edit lives in this one file.
// ─────────────────────────────────────────────────────────────────────────────

// Price per minute of recorded review.
export const PRICE_PER_MIN = 1.5

// Preset packs. Paste a payment link (Stripe, etc.) into `paymentLink` when ready.
// Empty link → the button shows "Payment coming soon" instead of a checkout.
export const PACKS = [
  { minutes: 10, paymentLink: '' },
  { minutes: 20, paymentLink: '' },
  { minutes: 30, paymentLink: '' },
]

// Where the submission form sends hands (opens the customer's email app,
// pre-filled). Leave empty until you pick the address — the form then shows
// "Submissions open soon".
export const REVIEW_EMAIL = ''

// Sample reviews from past coaching sessions (YouTube, uploaded as Unlisted).
// For each video paste the ID — the part after `v=` in the URL, e.g.
//   https://www.youtube.com/watch?v=dQw4w9WgXcQ  →  youtubeId: 'dQw4w9WgXcQ'
// Entries with an empty youtubeId show as "Sample coming soon".
// Optional `hand` shows the hand under the video as 4-color cards, e.g.
//   hand: { heroLabel: 'Hero (UTG)', hero: ['As', '5s'], board: ['Ad', 'Ks', 'Qs'] }
// Card codes: rank A K Q J T 9 … 2, then suit s h d c.
export const SAMPLES = [
  {
    youtubeId: 'I7etFpc1kXA', // https://youtu.be/I7etFpc1kXA (unlisted)
    title: 'A5s under the gun, multiway on A-K-Q',
    description: 'A student opens A5s UTG at $1/$3 live, bets $55 into three on A♥ K♠ Q♠ and shoves the turn. The full review: multiway sizing, triple-Broadway boards, whether a hand is worth every street, and why A5s is a bluff-catcher here.',
    length: '25:20',
  },
  { youtubeId: '', title: '', description: '', length: '' },
  { youtubeId: '', title: '', description: '', length: '' },
]

export const packPrice = minutes => minutes * PRICE_PER_MIN
export const money = n => `$${n.toFixed(2).replace(/\.00$/, '')}`
