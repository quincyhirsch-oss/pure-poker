// ─────────────────────────────────────────────────────────────────────────────
// HAND REVIEWS — everything you'll edit lives in this one file.
// ─────────────────────────────────────────────────────────────────────────────

// Price per minute of recorded review.
export const PRICE_PER_MIN = 1.5

// Preset packs. Paste a payment link (Stripe, etc.) into `paymentLink` when ready.
// Empty link → the button shows "Payment coming soon" instead of a checkout.
export const PACKS = [
  { minutes: 15, paymentLink: '' },
  { minutes: 30, paymentLink: '' },
  { minutes: 60, paymentLink: '' },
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
  { youtubeId: '', title: '', description: '', length: '' },
  { youtubeId: '', title: '', description: '', length: '' },
  { youtubeId: '', title: '', description: '', length: '' },
]

export const packPrice = minutes => minutes * PRICE_PER_MIN
export const money = n => `$${n.toFixed(2).replace(/\.00$/, '')}`
