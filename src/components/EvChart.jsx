import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, useSpring, useMotionValueEvent } from 'framer-motion'
import { prefersReducedMotion } from '../lib/motion'

// Crisp two-line results chart (all-in EV vs actual winnings), same feel as ResultsGraph:
// clean point-to-point lines, draws in on view, smooth hover readout showing both values.
const W = 1000, H = 330
const PAD = { left: 56, right: 14, top: 26, bottom: 34 }
const PW = W - PAD.left - PAD.right
const PH = H - PAD.top - PAD.bottom
const EV = '#c98a3a'     // orange, like his tracker
const WON = '#1f7a4f'    // site green

const money = v => (v < 0 ? '−$' : '$') + Math.abs(Math.round(v)).toLocaleString('en-US')
const axisMoney = v => (v === 0 ? '$0' : `${v < 0 ? '−' : ''}$${Math.abs(v) / 1000}K`)

export default function EvChart({ ev, won, yStep = 10000, xLabel = x => `Session ${Math.round(x)}`, xTicks = [] }) {
  const boxRef = useRef(null)
  const svgRef = useRef(null)
  const inView = useInView(boxRef, { once: true, margin: '-60px' })
  const [clipW, setClipW] = useState(0)
  const [hover, setHover] = useState(null)

  const all = [...ev, ...won]
  const maxX = Math.max(...all.map(p => p[0]))
  const minY = Math.min(0, ...all.map(p => p[1])) - yStep * 0.15
  const maxY = Math.ceil(Math.max(...all.map(p => p[1])) / yStep) * yStep
  const sx = x => PAD.left + (x / maxX) * PW
  const sy = y => PAD.top + PH - ((y - minY) / (maxY - minY)) * PH
  const path = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')

  const grid = []
  for (let v = 0; v <= maxY; v += yStep) grid.push(v)

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) { setClipW(PW); return }
    let raf; const t0 = performance.now()
    const tick = now => {
      const t = Math.min((now - t0) / 2200, 1)
      setClipW((1 - Math.pow(1 - t, 3)) * PW)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  // value of a line at session x (linear between traced points)
  const at = (pts, x) => {
    if (x <= pts[0][0]) return pts[0][1]
    let lo = 0, hi = pts.length - 1
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m][0] <= x) lo = m; else hi = m }
    const [ax, ay] = pts[lo], [bx, by] = pts[hi]
    return ay + (by - ay) * (bx === ax ? 0 : (x - ax) / (bx - ax))
  }

  const target = useMotionValue(0)
  const glide = useSpring(target, { stiffness: 420, damping: 42, mass: 0.6 })
  const on = useRef(false)
  const read = svgX => {
    const x = Math.min(Math.max(((svgX - PAD.left) / PW) * maxX, 0), maxX)
    return { x, e: at(ev, x), w: at(won, x) }
  }
  useMotionValueEvent(glide, 'change', v => { if (on.current) setHover(read(v)) })
  function onMove(e) {
    const r = svgRef.current.getBoundingClientRect()
    const v = ((e.clientX - r.left) / r.width) * W
    if (!on.current) { on.current = true; glide.jump(v); setHover(read(v)) }
    target.set(v)
  }

  const pct = (v, of) => `${(v / of) * 100}%`

  return (
    <div ref={boxRef} className="rounded-[8px] border border-rule bg-paper-2 p-5">
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px]">
        <span className="flex items-center gap-2 text-ink-2"><span className="h-[3px] w-5 rounded-full" style={{ background: EV }} /> All-in EV</span>
        <span className="flex items-center gap-2 text-ink-2"><span className="h-[3px] w-5 rounded-full" style={{ background: WON }} /> Actual winnings</span>
        <span className="ml-auto text-[12px] text-ink-3">Hover the lines to see any session</span>
      </div>
      <div className="relative">
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="block w-full cursor-crosshair select-none"
          style={{ touchAction: 'pan-y', fontFamily: 'inherit' }}
          onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => { on.current = false; setHover(null) }}>
          <defs>
            <clipPath id="ev-clip"><rect x={PAD.left - 2} y="0" width={Math.max(0, clipW + 4)} height={H} /></clipPath>
            <linearGradient id="ev-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={WON} stopOpacity=".12" /><stop offset="1" stopColor={WON} stopOpacity="0" /></linearGradient>
          </defs>
          {grid.map(v => (
            <g key={v}>
              <line x1={PAD.left} x2={PAD.left + PW} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0.06)'} />
              <text x={PAD.left - 10} y={sy(v) + 4} textAnchor="end" fill="#8a8a84" fontSize="12">{axisMoney(v)}</text>
            </g>
          ))}
          {xTicks.map(t => <text key={t} x={sx(t)} y={H - 8} textAnchor="middle" fill="#8a8a84" fontSize="12">{t}</text>)}
          <text x={PAD.left + PW} y={H - 8} textAnchor="end" fill="#8a8a84" fontSize="12">sessions</text>
          <g clipPath="url(#ev-clip)">
            <path d={`${path(won)}L${sx(won[won.length - 1][0])},${sy(0)}L${sx(0)},${sy(0)}Z`} fill="url(#ev-fill)" />
            <path d={path(ev)} fill="none" stroke={EV} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            <path d={path(won)} fill="none" stroke={WON} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
          </g>
        </svg>

        {hover && (() => {
          const hx = sx(hover.x)
          return (
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute w-px bg-black/15" style={{ left: pct(hx, W), top: pct(PAD.top, H), height: pct(PH, H) }} />
              {[[hover.e, EV], [hover.w, WON]].map(([v, c]) => (
                <div key={c} className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] bg-white shadow"
                  style={{ left: pct(hx, W), top: pct(sy(v), H), borderColor: c }} />
              ))}
              <div className="absolute -translate-x-1/2 rounded-lg bg-[#141414] px-3 py-1.5 text-white shadow-lg"
                style={{ left: `clamp(90px, ${pct(hx, W)}, calc(100% - 90px))`, top: -10 }}>
                <p className="text-[11.5px] leading-tight text-white/60">{xLabel(hover.x)}</p>
                <p className="text-[13px] font-semibold leading-tight"><span style={{ color: '#e0a65a' }}>EV</span> {money(hover.e)} · <span style={{ color: '#6fd39f' }}>Won</span> {money(hover.w)}</p>
              </div>
            </div>
          )
        })()}
      </div>
    </div>
  )
}
