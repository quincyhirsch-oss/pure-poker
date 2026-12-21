import { prefersReducedMotion } from '../lib/motion'
import { useRef, useEffect, useState } from 'react'
import { useInView, useMotionValue, useSpring, useMotionValueEvent } from 'framer-motion'

/*
  Results graph (rebuilt 2026-12-20).
  - The line is drawn point-to-point (no curve smoothing), so daily data looks clean
    and exactly matches the numbers — smoothing curves overshoot on dense data and
    made the old line jagged.
  - Hover/scrub: a spring glides the readout along the line; the dot sits exactly on
    the drawn line; the readout box stays at the top of the chart (it never flips).
  - All text uses the site font.

  Props: data [[x, y]], graphId, label, sublabel, xTicks [{value,label}], yStep,
         formatX (x) => hover label, milestones [amounts] to mark first crossings.
*/

const W = 1000
const H = 330
const PAD = { left: 56, right: 14, top: 22, bottom: 34 }
const PW = W - PAD.left - PAD.right
const PH = H - PAD.top - PAD.bottom
const GREEN = '#1f7a4f'

function getExtents(data, yStep) {
  const ys = data.map(d => d[1])
  const xs = data.map(d => d[0])
  const minY = Math.min(0, Math.min(...ys))
  const maxY = Math.ceil(Math.max(...ys) / yStep) * yStep
  return { minX: Math.min(0, ...xs), maxX: Math.max(...xs), minY: minY - yStep * 0.06, maxY: maxY + yStep * 0.04 }
}

const money = v => (v < 0 ? '−$' : '$') + Math.abs(Math.round(v)).toLocaleString('en-US')
const axisMoney = v => (v === 0 ? '$0' : `$${v / 1000}K`)

export default function ResultsGraph({ data, graphId, label, sublabel, xTicks, yStep = 10000, formatX, milestones = [] }) {
  const containerRef = useRef(null)
  const svgRef = useRef(null)
  const animRef = useRef(null)
  const inView = useInView(containerRef, { once: true, margin: '-60px' })
  const [clipW, setClipW] = useState(0)
  const [hover, setHover] = useState(null)

  const ext = getExtents(data, yStep)
  const sx = x => PAD.left + ((x - ext.minX) / (ext.maxX - ext.minX)) * PW
  const sy = y => PAD.top + PH - ((y - ext.minY) / (ext.maxY - ext.minY)) * PH
  const pts = data.map(([x, y]) => [sx(x), sy(y)])
  const linePath = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join('')
  const baseY = sy(Math.max(0, ext.minY))
  const areaPath = `${linePath}L${pts[pts.length - 1][0].toFixed(1)},${baseY}L${pts[0][0].toFixed(1)},${baseY}Z`

  const yGrid = []
  for (let v = 0; v <= ext.maxY; v += yStep) yGrid.push(v)
  for (let v = -yStep; v >= ext.minY; v -= yStep) yGrid.push(v)

  const ticks = xTicks || [200, 400, 600, 800].filter(x => x < ext.maxX).map(x => ({ value: x, label: String(x) }))
  const gradId = `grad-${graphId}`
  const clipId = `clip-${graphId}`

  // Draw-in on first view.
  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) { setClipW(PW); return }
    const start = performance.now()
    const tick = now => {
      const t = Math.min((now - start) / 2400, 1)
      setClipW((1 - Math.pow(1 - t, 3)) * PW)
      if (t < 1) animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [inView])

  // ── Hover: pointer sets a target x; a spring glides toward it; we read the line there.
  const targetX = useMotionValue(PAD.left)
  const glideX = useSpring(targetX, { stiffness: 420, damping: 42, mass: 0.6 })
  const hovering = useRef(false)

  function readAt(px) {
    const x = Math.min(Math.max(px, pts[0][0]), pts[pts.length - 1][0])
    // binary search for the segment containing x
    let lo = 0, hi = pts.length - 1
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (pts[mid][0] <= x) lo = mid; else hi = mid }
    const [ax, ay] = pts[lo], [bx, by] = pts[hi]
    const t = bx === ax ? 0 : (x - ax) / (bx - ax)
    return {
      x, y: ay + (by - ay) * t,
      value: data[lo][1] + (data[hi][1] - data[lo][1]) * t,
      xVal: data[lo][0] + (data[hi][0] - data[lo][0]) * t,
    }
  }
  useMotionValueEvent(glideX, 'change', v => { if (hovering.current) setHover(readAt(v)) })

  function onMove(e) {
    const r = svgRef.current.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * W
    if (!hovering.current) { hovering.current = true; glideX.jump(px); setHover(readAt(px)) }
    targetX.set(px)
  }
  function onLeave() { hovering.current = false; setHover(null) }

  const pctX = v => `${(v / W) * 100}%`
  const pctY = v => `${(v / H) * 100}%`

  return (
    <div ref={containerRef} className="rounded-xl border border-rule bg-paper-2 p-5">
      {(label || sublabel) && (
        <div className="mb-3">
          {sublabel && <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-teal/80">{sublabel}</p>}
          {label && <p className="text-[15px] font-semibold text-ink">{label}</p>}
        </div>
      )}

      <div className="relative">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full cursor-crosshair select-none"
          style={{ touchAction: 'pan-y', fontFamily: 'inherit' }}
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={onLeave}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GREEN} stopOpacity="0.16" />
              <stop offset="100%" stopColor={GREEN} stopOpacity="0" />
            </linearGradient>
            <clipPath id={clipId}>
              <rect x={PAD.left - 2} y={0} width={Math.max(0, clipW + 4)} height={H} />
            </clipPath>
          </defs>

          {yGrid.map(v => (
            <g key={v}>
              <line x1={PAD.left} x2={PAD.left + PW} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? 'rgba(0,0,0,0.14)' : 'rgba(0,0,0,0.06)'} strokeWidth="1" />
              <text x={PAD.left - 10} y={sy(v) + 4} textAnchor="end" fill="#8a8a84" fontSize="12">{axisMoney(v)}</text>
            </g>
          ))}
          {ticks.map(({ value, label: tl }) => (
            <text key={value} x={sx(value)} y={H - 8} textAnchor="middle" fill="#8a8a84" fontSize="12">{tl}</text>
          ))}

          <path d={areaPath} fill={`url(#${gradId})`} clipPath={`url(#${clipId})`} />
          <path d={linePath} fill="none" stroke={GREEN} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#${clipId})`} />

          {milestones.map(t => {
            const i = data.findIndex(([, y]) => y >= t)
            if (i < 0 || pts[i][0] > PAD.left + clipW) return null
            const [mx, my] = pts[i]
            return (
              <g key={t} pointerEvents="none">
                <circle cx={mx} cy={my} r="5" fill="#fff" stroke={GREEN} strokeWidth="2.5" />
                <text x={mx - 10} y={my - 20} textAnchor="end" fill="#141414" fontSize="14" fontWeight="600">{axisMoney(t)}</text>
                <text x={mx - 10} y={my - 5} textAnchor="end" fill="#8a8a84" fontSize="12">{formatX ? formatX(data[i][0]) : data[i][0]}</text>
              </g>
            )
          })}
        </svg>

        {/* Hover overlay (HTML, so it uses the site font and never distorts) */}
        {hover && (
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute w-px bg-black/15" style={{ left: pctX(hover.x), top: pctY(PAD.top), height: pctY(PH) }} />
            <div className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] bg-white shadow"
              style={{ left: pctX(hover.x), top: pctY(hover.y), borderColor: GREEN }} />
            <div
              className="absolute -translate-x-1/2 rounded-lg bg-[#141414] px-3 py-1.5 text-center text-white shadow-lg"
              style={{ left: `clamp(70px, ${pctX(hover.x)}, calc(100% - 70px))`, top: -8 }}
            >
              <p className="text-[15px] font-semibold leading-tight tracking-[-0.01em]">{money(hover.value)}</p>
              <p className="text-[11.5px] leading-tight text-white/65">{formatX ? formatX(hover.xVal) : Math.round(hover.xVal)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
