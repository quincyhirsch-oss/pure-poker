import { useId } from 'react'
import { motion, useMotionValue, useMotionTemplate, useAnimationFrame } from 'framer-motion'
import { prefersReducedMotion } from '../lib/motion'

// Slowly drifting grid with a brighter teal reveal under the cursor.
function GridPattern({ id, offsetX, offsetY, stroke }) {
  return (
    <svg className="h-full w-full">
      <defs>
        <motion.pattern id={id} width="44" height="44" patternUnits="userSpaceOnUse" x={offsetX} y={offsetY}>
          <path d="M 44 0 L 0 0 0 44" fill="none" stroke={stroke} strokeWidth="1" />
        </motion.pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

export default function InfiniteGrid() {
  const uid = useId().replace(/:/g, '')
  const mouseX = useMotionValue(-999)
  const mouseY = useMotionValue(-999)
  const ox = useMotionValue(0)
  const oy = useMotionValue(0)

  useAnimationFrame(() => {
    if (prefersReducedMotion()) return   // grid holds still
    ox.set((ox.get() + 0.3) % 44)
    oy.set((oy.get() + 0.3) % 44)
  })

  const mask = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, black, transparent)`

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        mouseX.set(e.clientX - r.left)
        mouseY.set(e.clientY - r.top)
      }}
      onMouseLeave={() => { mouseX.set(-999); mouseY.set(-999) }}
    >
      <div className="absolute inset-0 opacity-[0.07]">
        <GridPattern id={`g-base-${uid}`} offsetX={ox} offsetY={oy} stroke="#141414" />
      </div>
      <motion.div className="absolute inset-0 opacity-60" style={{ maskImage: mask, WebkitMaskImage: mask }}>
        <GridPattern id={`g-glow-${uid}`} offsetX={ox} offsetY={oy} stroke="#1f7a4f" />
      </motion.div>
      {/* fade grid into the page at the bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-paper" />
    </div>
  )
}
