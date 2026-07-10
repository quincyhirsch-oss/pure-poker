import { useRef } from 'react'
import { MeshGradient } from '@paper-design/shaders-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { stats } from '../data/curriculum'

export default function ShaderHero() {
  const containerRef = useRef(null)

  return (
    <div ref={containerRef} className="min-h-screen bg-black relative overflow-hidden">

      {/* Mesh gradient — very dark, almost black. Just a subtle movement */}
      <div className="absolute inset-0 opacity-60">
        <MeshGradient
          className="w-full h-full"
          colors={['#000000', '#0a1628', '#0f2040', '#000510', '#000000']}
          speed={0.2}
          backgroundColor="#000000"
        />
      </div>

      {/* Strong dark overlay — makes everything readable */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />

      {/* Extra darkness concentrated bottom-left where text lives */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/30 to-transparent pointer-events-none" />

      {/* Faint blue glow — top right, stays out of the way */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-700/10 blur-[120px] pointer-events-none" />

      {/* Content */}
      <main className="absolute bottom-10 left-10 z-20 max-w-2xl">

        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-white/[0.04] backdrop-blur-sm mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="w-1.5 h-1.5 bg-blue-400" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">
            Pure Poker Consulting
          </span>
        </motion.div>

        {/* Headline — solid white, no gradient fighting the bg */}
        <motion.h1
          className="text-[clamp(44px,7vw,96px)] font-black tracking-[-0.03em] leading-[0.9] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-white">Stop Guessing.</span>
          <br />
          <span className="text-white">Start Winning.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-gray-300 text-[17px] leading-relaxed max-w-lg mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          Private 1-on-1 coaching that separates crushers from casual players —
          a clear, structured path to turning poker into real, sustainable income.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex items-center gap-4 mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="https://calendly.com/purepoker"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 text-[12px] tracking-widest uppercase transition-colors"
          >
            Book Coaching
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <Link
            to="/tracker"
            className="border border-white/20 hover:border-white/30 text-white font-bold px-7 py-3.5 text-[12px] tracking-widest uppercase transition-all hover:bg-white/[0.04]"
          >
            Free Results Tracker
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex items-center gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {stats.map(({ value, label }) => (
            <div key={value}>
              <div className="text-xl font-black text-white">{value}</div>
              <div className="text-[11px] text-gray-400 font-medium mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </main>

    </div>
  )
}
