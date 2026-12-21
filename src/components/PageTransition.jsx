import { motion } from 'framer-motion'
import { pageVariants } from '../lib/motion'
import Backdrop from './fx/Backdrop'

// Every page fades in, over the shared soft-glow backdrop. `bands` = home-page section bands.
export default function PageTransition({ children, bands = false }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ willChange: 'opacity, transform' }}
      className={`relative ${bands ? 'bg-bands' : ''}`}
    >
      <Backdrop bands={bands} />
      <div className="relative">{children}</div>
    </motion.div>
  )
}
