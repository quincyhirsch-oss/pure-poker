import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Each word starts dim and lights up in the brand gradient as the line scrolls through the screen.
function Word({ children, progress, range }) {
  const o = useTransform(progress, range, [0.16, 1])
  const y = useTransform(progress, range, [6, 0])
  return (
    <span className="relative inline-block mr-[0.24em]">
      <motion.span className="grad-text" style={{ opacity: o, y, display: 'inline-block' }}>{children}</motion.span>
    </span>
  )
}

export default function ScrollLitText({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'start 30%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((w, i) => {
        const a = i / words.length
        return <Word key={i} progress={scrollYProgress} range={[a, a + 1 / words.length]}>{w}</Word>
      })}
    </p>
  )
}
