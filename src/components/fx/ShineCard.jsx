import { useRef } from 'react'
import { prefersReducedMotion } from '../../lib/motion'

// Card that tilts toward the mouse while a foil-like color band slides across it.
// No light circle (Quincy, 2026-12-08: "shine on the hover cards but no lamp").
// className carries the card's own look (border, padding, layout); the sheen sits on top.
export default function ShineCard({ children, className = '', max = 8, disabled = false }) {
  const ref = useRef(null)
  function onMove(e) {
    if (disabled || prefersReducedMotion()) return
    const el = ref.current, r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-3px)`
    el.style.setProperty('--sx', `${px * 100}%`)
    el.style.setProperty('--sy', `${py * 100}%`)
    el.style.setProperty('--so', '1')
  }
  function onLeave() {
    const el = ref.current
    el.style.transform = ''
    el.style.setProperty('--so', '0')
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative overflow-hidden transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{ '--sx': '50%', '--sy': '50%', '--so': '0' }}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
        style={{
          opacity: 'var(--so)',
          backgroundImage:
            'linear-gradient(115deg, transparent 38%, rgba(95,208,187,.16) 46%, rgba(109,143,224,.14) 50%, rgba(155,132,214,.18) 54%, transparent 62%)',
          backgroundSize: '260% 260%',
          backgroundPosition: 'var(--sx) var(--sy)',
        }}
      />
    </div>
  )
}
