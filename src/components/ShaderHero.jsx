import { useEffect, useRef, useState } from 'react'
import { MeshGradient } from '@paper-design/shaders-react'
import { motion, useInView, animate } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { stats } from '../data/curriculum'
import { PRICE_PER_MIN, money } from '../data/reviews'
import { CALENDLY } from './Navbar'

const ease = [0.22, 1, 0.36, 1]

// Counts the numeric part of a stat up from 0 (keeps prefix/suffix, e.g. "$233K+").
function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/)
  const [shown, setShown] = useState(m ? `${m[1]}0${m[3]}` : value)
  useEffect(() => {
    if (!m || !inView) return
    const target = parseFloat(m[2].replace(/,/g, ''))
    const decimals = (m[2].split('.')[1] || '').length
    const ctrl = animate(0, target, {
      duration: 1.6, ease: [0.16, 1, 0.3, 1],
      onUpdate: v => setShown(`${m[1]}${v.toFixed(decimals)}${m[3]}`),
    })
    return () => ctrl.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref}>{shown}</span>
}

export default function ShaderHero() {
  const heroStats = [...stats, { value: money(PRICE_PER_MIN) + '/min', label: 'Async video hand reviews' }]

  return (
    <section className="relative min-h-screen overflow-hidden bg-paper">
      {/* Slow-moving mesh gradient in the brand colors */}
      <div className="absolute inset-0 opacity-70">
        <MeshGradient
          className="h-full w-full"
          colors={['#131415', '#123a36', '#1c2a4a', '#2a2147', '#131415']}
          speed={0.22}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-paper/45" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-paper via-paper/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper" />

      <div className="wrap relative z-10 flex min-h-screen flex-col justify-end pb-14 pt-32">
        <motion.span
          className="chip mb-8 self-start backdrop-blur-sm"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15, ease }}
        >
          <span className="dot bg-teal" /> Pure Poker Coaching
        </motion.span>

        <h1 className="h-display max-w-4xl">
          {['Stop guessing.', 'Start winning.'].map((line, i) => (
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
          {heroStats.map(({ value, label }) => (
            <div key={label} className="bg-paper-2/85 px-5 py-5 backdrop-blur-sm">
              <div className="text-[28px] font-bold leading-none tracking-[-0.03em] text-ink"><CountUp value={value} /></div>
              <div className="mt-2 text-[13px] text-ink-3">{label}</div>
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#reviews"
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
