import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CardFace, CardBack } from './PlayingCard'

// The hand a sample review covers: hero's cards + the board, dealt in and flipped
// face-up when the strip scrolls into view. 4-color deck.
// hand = { hero: ['As', '5s'], board: ['Ad', 'Ks', 'Qs'], heroLabel: 'Hero (UTG)' }
function Flip({ card, size, delay, go }) {
  return (
    <motion.div
      className="relative"
      style={{ width: size, height: Math.round(size * 1.4), perspective: 600 }}
      initial={{ y: -14, opacity: 0 }}
      animate={go ? { y: 0, opacity: 1 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
        initial={{ rotateY: 180 }}
        animate={go ? { rotateY: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: delay + 0.2 }}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}><CardFace card={card} size={size} /></div>
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}><CardBack size={size} /></div>
      </motion.div>
    </motion.div>
  )
}

export default function HandStrip({ hand, size = 40 }) {
  const ref = useRef(null)
  const go = useInView(ref, { once: true, amount: 0.6 })
  if (!hand) return null
  const { hero = [], board = [], heroLabel = 'Hero' } = hand
  return (
    <div ref={ref} className="flex items-end gap-6">
      {hero.length > 0 && (
        <div>
          <p className="field-label !mb-2">{heroLabel}</p>
          <div className="flex gap-1">{hero.map((c, i) => <Flip key={c} card={c} size={size} go={go} delay={i * 0.08} />)}</div>
        </div>
      )}
      {board.length > 0 && (
        <div>
          <p className="field-label !mb-2">Board</p>
          <div className="flex gap-1">
            {board.map((c, i) => <Flip key={c} card={c} size={size} go={go} delay={0.25 + i * 0.08 + (i >= 3 ? 0.12 : 0)} />)}
          </div>
        </div>
      )}
    </div>
  )
}
