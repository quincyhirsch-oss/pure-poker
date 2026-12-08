import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Wraps a button so it drifts toward the cursor when the cursor gets close.
export default function Magnetic({ children, strength = 0.35, radius = 120 }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 })
  function onMove(e) {
    const r = ref.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
    const near = Math.hypot(dx, dy) < radius + Math.max(r.width, r.height) / 2
    x.set(near ? dx * strength : 0)
    y.set(near ? dy * strength : 0)
  }
  function onLeave() { x.set(0); y.set(0) }
  return (
    // the padded wrapper is the "magnetic field" the cursor enters
    <div onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block p-10 -m-10">
      <motion.div ref={ref} style={{ x, y }} className="inline-block">{children}</motion.div>
    </div>
  )
}
