import { useRef } from 'react'

// A soft lamp-like light that follows the mouse and reveals a faint felt texture underneath.

// Handlers + ref to attach to any element that should host the lamp.
export function useSpotlight() {
  const ref = useRef(null)
  const set = (k, v) => ref.current && ref.current.style.setProperty(k, v)
  return {
    ref,
    style: { '--x': '50%', '--y': '50%', '--o': '0' },
    onMouseMove(e) {
      const r = ref.current.getBoundingClientRect()
      set('--x', `${e.clientX - r.left}px`)
      set('--y', `${e.clientY - r.top}px`)
      set('--o', '1')
    },
    onMouseLeave() { set('--o', '0') },
  }
}

// The two light layers. Place inside a `relative` host that uses useSpotlight().
export function SpotlightLayers({ size = 260 }) {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: 'var(--o)',
          background: `radial-gradient(circle ${size}px at var(--x) var(--y), rgba(95,208,187,.16), rgba(109,143,224,.08) 45%, transparent 70%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: 'var(--o)',
          backgroundImage: 'radial-gradient(rgba(255,255,255,.09) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
          WebkitMaskImage: `radial-gradient(circle ${Math.round(size * 0.85)}px at var(--x) var(--y), #000, transparent 75%)`,
          maskImage: `radial-gradient(circle ${Math.round(size * 0.85)}px at var(--x) var(--y), #000, transparent 75%)`,
        }}
      />
    </>
  )
}

// Boxed version (used on the /lab page).
export default function Spotlight({ children, className = '' }) {
  const s = useSpotlight()
  return (
    <div
      ref={s.ref} style={s.style} onMouseMove={s.onMouseMove} onMouseLeave={s.onMouseLeave}
      className={`relative overflow-hidden rounded-[14px] border border-rule bg-paper-2 ${className}`}
    >
      <SpotlightLayers />
      <div className="relative">{children}</div>
    </div>
  )
}
