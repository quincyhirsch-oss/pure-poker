import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Film, X, Maximize2, ArrowRight } from 'lucide-react'
import HandStrip from './fx/HandStrip'

// Sample review card. Clicking the thumbnail opens the video in a big player on our
// own page (a modal), not on YouTube. The video is still hosted on YouTube (unlisted)
// and plays through the privacy-enhanced embed. Empty youtubeId → "coming soon" card.

// Where the player starts: over the thumbnail that was clicked, at its size.
function fromThumb(r) {
  if (!r) return { x: 0, y: 24, scale: 0.97 }
  const vw = window.innerWidth, vh = window.innerHeight
  const w = Math.min(1200, (vh - 250) * 16 / 9, vw - (vw >= 768 ? 64 : 32))
  return { x: r.left + r.width / 2 - vw / 2, y: r.top + r.height / 2 - vh / 2, scale: Math.max(0.1, r.width / w) }
}

function PlayerModal({ sample, label, origin, onClose }) {
  const start = fromThumb(origin)
  const frameRef = useRef(null)
  const { youtubeId, description, hand, length } = sample

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && !document.fullscreenElement && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  // Our own full-screen button: puts the whole player box into full screen.
  function goFullscreen() {
    const el = frameRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen?.()
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el)
  }

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm md:p-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label={label}
    >
      <motion.div
        className="w-full"
        style={{ maxWidth: 'min(1200px, calc((100vh - 250px) * 16 / 9))' }}
        initial={{ ...start, opacity: 0.4 }} animate={{ x: 0, y: 0, scale: 1, opacity: 1 }} exit={{ ...start, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-3 text-white">
          <div className="min-w-0">
            <p className="truncate text-[17px] font-semibold">{label}</p>
            {length && <p className="text-[12px] text-white/60">{length}</p>}
          </div>
          <div className="flex shrink-0 gap-2">
            <button onClick={goFullscreen} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[13px] hover:bg-white/20">
              <Maximize2 size={14} /> Full screen
            </button>
            <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20">
              <X size={17} />
            </button>
          </div>
        </div>

        <div ref={frameRef} className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share"
            allowFullScreen
          />
        </div>

        {(description || hand) && (
          <div className="mt-4 grid gap-4 rounded-xl bg-white p-5 text-[#141414] md:grid-cols-[1fr_auto] md:items-center">
            <div>
              {description && <p className="text-[14px] leading-relaxed text-[#4f4f4b]">{description}</p>}
              {hand && <div className="mt-4"><HandStrip hand={hand} /></div>}
            </div>
            <Link to="/reviews#packs" onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-5 py-3 text-[14px] font-medium text-white hover:bg-black">
              Get your own review <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body
  )
}

export default function VideoSample({ sample, index }) {
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState(null)
  const { youtubeId, title, description, length, hand } = sample
  const label = title || `Sample review ${index + 1}`

  return (
    <div className="panel flex flex-col h-full">
      <div className="panel-bar">
        <span>Sample {String(index + 1).padStart(2, '0')}</span>
        {length && <span className="normal-case tracking-normal">{length}</span>}
      </div>

      <div className="relative aspect-video bg-paper-3">
        {!youtubeId ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-3">
            <Film size={22} />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Sample coming soon</span>
          </div>
        ) : (
          <button onClick={e => { setOrigin(e.currentTarget.getBoundingClientRect()); setOpen(true) }} className="group absolute inset-0 overflow-hidden" aria-label={`Watch ${label}`}>
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#141414] shadow-xl transition-transform group-hover:scale-110">
                <Play size={22} className="ml-1" fill="currentColor" />
              </span>
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium text-[#141414]">Watch review</span>
          </button>
        )}
      </div>

      <div className="p-5 flex-1">
        <h3 className="h-card">{label}</h3>
        {description && <p className="mt-1.5 text-sm text-ink-2 leading-relaxed">{description}</p>}
        {hand && <div className="mt-5 border-t border-rule pt-4"><HandStrip hand={hand} /></div>}
      </div>

      <AnimatePresence>
        {open && <PlayerModal sample={sample} label={label} origin={origin} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </div>
  )
}
