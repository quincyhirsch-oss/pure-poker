import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { CONSULT } from './Navbar'
import { CardFace } from './fx/PlayingCard'

// Four cards (a PLO hand) dealt into a fan once the section scrolls into view (picked 2026-12-23).
function DealtHand() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  return (
    <div ref={ref} className="mb-12 flex h-[150px] items-end justify-center" aria-hidden>
      {['As', 'Ah', 'Ks', 'Kh'].map((c, i) => {
        const o = i - 1.5
        return (
          <motion.div key={c} className="-mx-3"
            initial={{ x: 520, y: -160, rotate: 70, opacity: 0 }}
            animate={inView ? { x: 0, y: Math.abs(o) * 7, rotate: o * 8, opacity: 1 } : undefined}
            transition={{ duration: 0.55, delay: 0.1 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}>
            <CardFace card={c} size={92} />
          </motion.div>
        )
      })}
    </div>
  )
}

// Closing call-to-action at the bottom of the home page.
export default function CoachingCTA() {
  return (
    <section className="overflow-x-clip border-t border-rule/60 py-20 md:py-24">
      <div className="wrap"><DealtHand /></div>
      <Reveal className="wrap text-center">
        <p className="eyebrow mb-6">Pure Poker</p>
        <h2 className="h-display mx-auto max-w-3xl">Play the best poker of your life.</h2>
        <p className="lede mx-auto mt-6 max-w-xl [text-wrap:balance]">
          Start with a free 20–30 minute consult, or send me your hands for a video review.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={CONSULT} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book a free consult <ArrowRight size={15} />
          </a>
          <Link to="/reviews" className="btn-ghost">Get a hand review</Link>
        </div>
      </Reveal>
    </section>
  )
}
