import { prefersReducedMotion } from '../lib/motion'
import { useRef, useEffect, useState } from 'react'
import { useInView } from 'framer-motion'

const W = 820
const H = 290
const PAD = { left: 58, right: 18, top: 14, bottom: 38 }
const PW = W - PAD.left - PAD.right
const PH = H - PAD.top - PAD.bottom

function getExtents(data, yStep) {
  const ys  = data.map(d => d[1])
  const xs  = data.map(d => d[0])
  const minY = Math.min(0, Math.min(...ys)) - yStep * 0.08
  const maxY = Math.ceil(Math.max(...ys) / yStep) * yStep * 1.06
  return {
    minX: 0,
    maxX: Math.max(...xs) * 1.015,
    minY,
    maxY,
  }
}

function toSVG(data, ext) {
  const xRange = ext.maxX - ext.minX
  const yRange = ext.maxY - ext.minY
  return data.map(([x, y]) => [
    PAD.left + ((x - ext.minX) / xRange) * PW,
    PAD.top + PH - ((y - ext.minY) / yRange) * PH,
  ])
}

function smoothPath(pts) {
  if (pts.length < 2) return ''
  const d = [`M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`]
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6
    d.push(
      `C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
    )
  }
  return d.join(' ')
}

function linearRegression(data) {
  const n     = data.length
  const sumX  = data.reduce((a, [x])    => a + x,   0)
  const sumY  = data.reduce((a, [, y])  => a + y,   0)
  const sumXY = data.reduce((a, [x, y]) => a + x*y, 0)
  const sumXX = data.reduce((a, [x])    => a + x*x, 0)
  const slope     = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n
  return { slope, intercept }
}

function formatY(value, yStep) {
  if (value === 0) return '$0'
  if (yStep >= 50000) return `$${value / 1000}K`
  return `$${value / 1000}K`
}

// xTicks: [{ value: number, label: string }]
// yStep:  number  (grid line interval — e.g. 10000 or 50000)
export default function ResultsGraph({ data, graphId, label, sublabel, xTicks, yStep = 10000 }) {
  const containerRef = useRef(null)
  const animRef      = useRef(null)
  const inView = useInView(containerRef, { once: true, margin: '-60px' })
  const [clipW, setClipW] = useState(0)

  const ext      = getExtents(data, yStep)
  const svgPts   = toSVG(data, ext)
  const linePath = smoothPath(svgPts)

  // Trendline
  const { slope, intercept } = linearRegression(data)
  const trendRaw = [[ext.minX, intercept + slope * ext.minX], [ext.maxX, intercept + slope * ext.maxX]]
  const trendPts = toSVG(trendRaw, ext)

  // Y grid lines
  const yGrid = []
  for (let y = 0; y <= ext.maxY + yStep * 0.01; y += yStep) {
    const svgY = PAD.top + PH - ((y - ext.minY) / (ext.maxY - ext.minY)) * PH
    if (svgY >= PAD.top - 2 && svgY <= PAD.top + PH + 2) {
      yGrid.push({ value: y, svgY })
    }
  }

  // X tick marks — auto-generate if not provided
  const resolvedXTicks = xTicks || [200, 400, 600, 800]
    .filter(x => x < ext.maxX * 0.99)
    .map(x => ({ value: x, label: String(x) }))

  // Area fill path
  const last     = svgPts[svgPts.length - 1]
  const first    = svgPts[0]
  const baseY    = PAD.top + PH
  const areaPath = `${linePath} L ${last[0].toFixed(1)} ${baseY} L ${first[0].toFixed(1)} ${baseY} Z`

  const gradId = `grad-${graphId}`
  const clipId = `clip-${graphId}`

  // Animate on scroll into view
  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) { setClipW(PW); return }
    const start    = performance.now()
    const duration = 2600

    function tick(now) {
      const t      = Math.min((now - start) / duration, 1)
      const eased  = 1 - Math.pow(1 - t, 3)
      setClipW(eased * PW)
      if (t < 1) animRef.current = requestAnimationFrame(tick)
    }

    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [inView])

  return (
    <div ref={containerRef} className="rounded-xl border border-rule p-5">
      {(label || sublabel) && (
        <div className="mb-4">
          {sublabel && (
            <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-teal/70 mb-1">
              {sublabel}
            </p>
          )}
          {label && <p className="text-sm font-bold text-ink">{label}</p>}
        </div>
      )}

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#5fd0bb" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#5fd0bb" stopOpacity="0"    />
          </linearGradient>
          <clipPath id={clipId}>
            <rect
              x={PAD.left - 1}
              y={PAD.top - 4}
              width={Math.max(0, clipW + 2)}
              height={PH + 8}
            />
          </clipPath>
        </defs>

        {/* Y grid + labels */}
        {yGrid.map(({ value, svgY }) => (
          <g key={value}>
            <line
              x1={PAD.left}       y1={svgY}
              x2={PAD.left + PW}  y2={svgY}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <text
              x={PAD.left - 8}
              y={svgY + 4}
              textAnchor="end"
              fill="rgba(255,255,255,0.22)"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {formatY(value, yStep)}
            </text>
          </g>
        ))}

        {/* Bottom axis */}
        <line
          x1={PAD.left}      y1={PAD.top + PH}
          x2={PAD.left + PW} y2={PAD.top + PH}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* X tick labels */}
        {resolvedXTicks.map(({ value, label: tickLabel }) => {
          const svgX = PAD.left + ((value - ext.minX) / (ext.maxX - ext.minX)) * PW
          return (
            <text
              key={value}
              x={svgX}
              y={H - 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.2)"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {tickLabel}
            </text>
          )
        })}

        {/* Trendline */}
        <line
          x1={trendPts[0][0].toFixed(1)} y1={trendPts[0][1].toFixed(1)}
          x2={trendPts[1][0].toFixed(1)} y2={trendPts[1][1].toFixed(1)}
          stroke="rgba(239,120,100,0.22)"
          strokeWidth="1.2"
          clipPath={`url(#${clipId})`}
        />

        {/* Area fill */}
        <path
          d={areaPath}
          fill={`url(#${gradId})`}
          clipPath={`url(#${clipId})`}
        />

        {/* Main line */}
        <path
          d={linePath}
          fill="none"
          stroke="#5fd0bb"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </div>
  )
}
