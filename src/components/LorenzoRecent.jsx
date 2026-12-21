import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'
import RollingNumber from './fx/RollingNumber'
import EvChart from './EvChart'
import { lorenzoEv, lorenzoWon } from '../data/lorenzoEv'

// Lorenzo's most recent sample (screenshot from his tracker, sent by Quincy 2026-12-20):
// 85,888 hands, mostly 1/2. Orange line = all-in EV, green line = actual win/loss.
const IMG = '/assets/results/lorenzo-85k-hands.webp'
const ALT = "Lorenzo's tracker graph over 85,888 hands: all-in EV rising to about $40,000 and actual winnings to about $23,000"
const STATS = [
  ['85,888', 'hands played'],
  ['313h', 'at the tables'],
  ['14 bb/100', 'win rate'],
  ['17 bb/100', 'all-in EV'],
]

// Full-screen view of the screenshot; click anywhere or press Esc to close.
function Lightbox({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open, onClose])

  // portal to <body> so parent transforms (scroll reveals) can't trap the fixed overlay
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm md:p-10"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} role="dialog" aria-modal="true" aria-label="Lorenzo's results graph, full size"
        >
          <button onClick={onClose} aria-label="Close"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X size={18} />
          </button>
          <motion.img
            src={IMG} alt={ALT}
            className="max-h-[88vh] w-full max-w-[1800px] rounded-xl object-contain shadow-2xl"
            initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={e => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default function LorenzoRecent({ compact = false }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={compact ? '' : 'mt-8'}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal">Lorenzo · most recent sample · mostly 1/2</p>
        <p className="text-[12px] text-ink-3">From his own tracker</p>
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-rule bg-rule sm:grid-cols-4">
        {STATS.map(([v, l], i) => (
          <motion.div key={l} className="bg-paper-2 px-4 py-3.5"
            initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}>
            <p className="text-[22px] font-semibold tracking-[-0.02em] text-ink"><RollingNumber value={v} /></p>
            <p className="text-[12px] text-ink-3">{l}</p>
          </motion.div>
        ))}
      </div>

      {/* crisp chart traced from his screenshot (the shrunk screenshot looked blurry) */}
      <div className="mt-3">
        <EvChart ev={lorenzoEv} won={lorenzoWon} xLabel={x => `Session ${Math.round(x)}`} xTicks={[200, 400, 600, 800, 1000, 1200]} />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-ink-3">
        <span>Redrawn from his tracker's EV graph (values approximate).</span>
        <button type="button" onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3 py-1.5 font-medium text-ink hover:border-ink-3">
          <Maximize2 size={13} /> See his original screenshot
        </button>
      </div>
      <Lightbox open={open} onClose={() => setOpen(false)} />
    </div>
  )
}
