import { prefersReducedMotion } from '../../lib/motion'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import RollingNumber from './RollingNumber'

// A stat whose digits roll into place while a small stack of chips drops in beside it.
const CHIP_COLORS = ['#1f7a4f', '#2e8b5e', '#5a7d6b', '#141414']

function Chip({ i, color, go }) {
  return (
    <motion.div
      className="absolute left-0 w-11 h-[13px] rounded-[50%]"
      style={{
        bottom: i * 6,
        background: `repeating-linear-gradient(90deg, ${color} 0 7px, rgba(0,0,0,.85) 7px 10px)`,
        boxShadow: 'inset 0 -3px 0 rgba(0,0,0,.35), 0 2px 4px rgba(0,0,0,.5)',
      }}
      initial={{ y: -90, opacity: 0 }}
      animate={go ? { y: 0, opacity: 1 } : {}}
      transition={{ type: 'spring', stiffness: 420, damping: 22, delay: 0.08 * i }}
    />
  )
}

function useCount(target, go, ms = 1400) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!go) return
    if (prefersReducedMotion()) { setN(target); return }
    let raf, t0
    const tick = now => {
      t0 ??= now
      const p = Math.min((now - t0) / ms, 1)
      setN(target * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [go, target, ms])
  return n
}

// value: "$233K+" → prefix "$", number 233, suffix "K+"
// bare: no card box (for use inside an existing stat strip). delay: seconds before it starts.
export default function ChipStat({ value, label, chips = 7, bare = false, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [go, setGo] = useState(false)
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => setGo(true), delay * 1000)
    return () => clearTimeout(t)
  }, [inView, delay])
  const m = value.match(/^([^\d]*)([\d.]+)(.*)$/)
  const target = m ? parseFloat(m[2]) : 0
  const dec = m && m[2].includes('.') ? m[2].split('.')[1].length : 0
  const n = useCount(target, go)
  return (
    <div ref={ref} className={`${bare ? '' : 'card p-6'} flex items-end gap-4 ${className}`}>
      <div className="relative w-11 shrink-0" style={{ height: chips * 6 + 14 }}>
        {Array.from({ length: chips }, (_, i) => <Chip key={i} i={i} color={CHIP_COLORS[i % CHIP_COLORS.length]} go={go} />)}
      </div>
      <div className="min-w-0">
        <div className={`${bare ? 'text-[28px]' : 'text-[34px]'} font-bold leading-none tracking-[-0.03em] text-ink tabular-nums whitespace-nowrap`}>
          {go ? <RollingNumber value={value} /> : <span className="invisible">{value}</span>}
        </div>
        <div className="mt-2 text-[13px] text-ink-3 leading-snug">{label}</div>
      </div>
    </div>
  )
}
