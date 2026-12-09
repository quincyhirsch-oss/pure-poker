import { motion } from 'framer-motion'
import InfiniteGrid from './InfiniteGrid'
import { useSpotlight, SpotlightLayers } from './fx/Spotlight'

const ease = [0.22, 1, 0.36, 1]

// Inner-page header: drifting grid background (mouse reveals it) + staggered title.
export default function PageHeader({ eyebrow, title, lede, children }) {
  const lamp = useSpotlight()
  return (
    <section
      ref={lamp.ref} style={lamp.style} onMouseMove={lamp.onMouseMove} onMouseLeave={lamp.onMouseLeave}
      className="relative overflow-hidden border-b border-rule/60 pt-40 md:pt-44 pb-16 md:pb-20"
    >
      <InfiniteGrid />
      {/* lamp that follows the mouse (same as the home hero) */}
      <SpotlightLayers size={320} />
      <div className="wrap relative pointer-events-none [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        {eyebrow && (
          <motion.p className="eyebrow mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1, ease }}>
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 className="h-display max-w-4xl" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18, ease }}>
          {title}
        </motion.h1>
        {lede && (
          <motion.p className="lede mt-6 max-w-2xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32, ease }}>
            {lede}
          </motion.p>
        )}
        {children && (
          <motion.div className="mt-8" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.44, ease }}>
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
