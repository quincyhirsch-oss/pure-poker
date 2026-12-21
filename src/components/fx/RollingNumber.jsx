import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { prefersReducedMotion } from '../../lib/motion'

// Odometer-style number: each digit rolls up into place, other characters
// ($ , + / K hr …) stay put. Works on any string, e.g. "$234,483", "$150+/hr", "14 bb/100".
// - Rolls in the first time it scrolls into view.
// - When `value` changes later (e.g. a slider), each digit rolls to its new number.
//   Digits are matched from the right (ones with ones, tens with tens), so the
//   columns stay put while the number grows or shrinks.
// - duration: seconds for the roll (use a short one for live slider values).
export default function RollingNumber({ value, className = '', delay = 0, duration = 1.1 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const still = prefersReducedMotion()
  const chars = String(value).split('')
  const digitCount = chars.filter(c => /\d/.test(c)).length
  let d = 0

  return (
    // every piece is exactly 1em tall and bottom-aligned, so digits and symbols share a
    // baseline (overflow-hidden boxes otherwise sit on their bottom edge and look raised);
    // whitespace-pre keeps spaces like "4 years".
    <span ref={ref} className={`inline-flex items-end whitespace-pre leading-none tabular-nums align-baseline ${className}`} aria-label={String(value)}>
      {chars.map((c, i) => {
        const key = chars.length - i // keyed from the right
        if (!/\d/.test(c)) return <span key={`c${key}`} aria-hidden style={{ height: '1em', lineHeight: 1 }}>{c}</span>
        const digit = Number(c)
        const order = d++
        // column holds 0–9 twice; land in the second round so the first reveal visibly rolls
        const target = still ? digit : digit + 10
        return (
          <span key={`d${key}`} aria-hidden className="relative inline-block overflow-hidden" style={{ height: '1em', lineHeight: 1 }}>
            <span className="invisible">{c}</span>
            <motion.span
              className="absolute left-0 top-0 flex flex-col"
              initial={{ y: still ? `-${digit * 5}%` : '0%' }}
              animate={inView ? { y: `-${target * 5}%` } : {}}
              transition={{ duration: duration + (order / Math.max(1, digitCount - 1)) * duration * 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
            >
              {[...'01234567890123456789'].map((n, k) => <span key={k} style={{ height: '1em', lineHeight: 1 }}>{n}</span>)}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
