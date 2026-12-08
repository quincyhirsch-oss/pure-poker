import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { CardFace, CardBack } from './PlayingCard'

// Cards slide in from the deck, flip face-up, and the whole hand tilts toward the mouse.
function FlipCard({ card, i, size, fanned, total }) {
  const mid = (total - 1) / 2
  const rot = fanned ? (i - mid) * 7 : 0
  const lift = fanned ? Math.abs(i - mid) * 6 : 0
  return (
    <motion.div
      className="relative"
      style={{ width: size, height: Math.round(size * 1.4), perspective: 900, marginLeft: i ? (fanned ? -size * 0.28 : 12) : 0 }}
      initial={{ x: 260, y: -160, rotate: 25, opacity: 0 }}
      animate={{ x: 0, y: lift, rotate: rot, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.25 + i * 0.14 }}
      whileHover={{ y: lift - 14, transition: { type: 'spring', stiffness: 300, damping: 18 } }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        initial={{ rotateY: 180 }}
        animate={{ rotateY: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.75 + i * 0.14 }}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}><CardFace card={card} size={size} /></div>
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}><CardBack size={size} /></div>
      </motion.div>
    </motion.div>
  )
}

export default function DealtHand({ cards, size = 92, fanned = false, replayKey }) {
  const ref = useRef(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [12, -12]), { stiffness: 140, damping: 18 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-16, 16]), { stiffness: 140, damping: 18 })

  function onMove(e) {
    const r = ref.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  function onLeave() { mx.set(0); my.set(0) }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="py-10 px-6" style={{ perspective: 1100 }}>
      <motion.div key={replayKey} className="flex items-end justify-center" style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
        {cards.map((c, i) => <FlipCard key={c + i} card={c} i={i} size={size} fanned={fanned} total={cards.length} />)}
      </motion.div>
    </div>
  )
}
