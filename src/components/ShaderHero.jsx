import { MeshGradient } from '@paper-design/shaders-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { stats } from '../data/curriculum'
import { PRICE_PER_MIN, money } from '../data/reviews'
import { CALENDLY } from './Navbar'
import ChipStat from './fx/ChipStat'
import { prefersReducedMotion } from '../lib/motion'
import { useSpotlight, SpotlightLayers } from './fx/Spotlight'

const ease = [0.22, 1, 0.36, 1]

export default function ShaderHero() {
  const heroStats = [...stats, { value: money(PRICE_PER_MIN) + '/min', label: 'Async video hand reviews' }]
  const lamp = useSpotlight()

  return (
    <section
      ref={lamp.ref} style={lamp.style} onMouseMove={lamp.onMouseMove} onMouseLeave={lamp.onMouseLeave}
      className="relative min-h-screen overflow-hidden bg-paper"
    >
      {/* Slow-moving mesh gradient in the brand colors */}
      <div className="absolute inset-0 opacity-70">
        <MeshGradient
          className="h-full w-full"
          colors={['#131415', '#123a36', '#1c2a4a', '#2a2147', '#131415']}
          speed={prefersReducedMotion() ? 0 : 0.22}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-paper/45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-paper via-paper/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />
      {/* lamp that follows the mouse */}
      <SpotlightLayers size={340} />

      <div className="wrap relative z-10 flex min-h-screen flex-col justify-end pb-14 pt-32">
        <motion.span
          className="chip mb-8 self-start backdrop-blur-sm"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15, ease }}
        >
          <span className="dot bg-teal" /> Pure Poker Coaching
        </motion.span>

        <h1 className="h-display max-w-4xl">
          {['Stop guessing.', 'Start knowing why.'].map((line, i) => (
            <motion.span
              key={line}
              className={`block ${i === 1 ? 'grad-text' : ''}`}
              initial={{ opacity: 0, y: 34, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.25 + i * 0.14, ease }}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="lede mt-6 max-w-xl"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55, ease }}
        >
          Private 1-on-1 coaching and async video hand reviews from a high-stakes pro —
          a clear, structured path to turning poker into real, sustainable income.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.68, ease }}
        >
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary group">
            Book coaching <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <Link to="/reviews" className="btn-ghost backdrop-blur-sm">Get a hand review</Link>
        </motion.div>

        <motion.div
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-rule bg-rule lg:grid-cols-4"
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.82, ease }}
        >
          {heroStats.map(({ value, label }, i) => (
            <div key={label} className="bg-paper-2/85 px-5 py-5 backdrop-blur-sm">
              <ChipStat bare value={value} label={label} chips={6} delay={0.9 + i * 0.12} />
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#coaching"
          aria-label="Scroll down"
          className="mx-auto mt-10 text-ink-3 hover:text-ink"
          initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{ opacity: { delay: 1.2 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
        >
          <ChevronDown size={20} />
        </motion.a>
      </div>
    </section>
  )
}
