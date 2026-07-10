import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { fadeUp, defaultTransition } from '../lib/motion'

export default function Reveal({ children, delay = 0, className = '', y = 28 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      variants={{ ...fadeUp, initial: { opacity: 0, y } }}
      initial="initial"
      animate={inView ? 'animate' : 'initial'}
      transition={{ ...defaultTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function RevealGroup({ children, className = '', staggerDelay = 0.08 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial="initial"
      animate={inView ? 'animate' : 'initial'}
      variants={{ animate: { transition: { staggerChildren: staggerDelay } } }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className = '', y = 24 }) {
  return (
    <motion.div
      variants={{ initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 } }}
      transition={defaultTransition}
      className={className}
    >
      {children}
    </motion.div>
  )
}
