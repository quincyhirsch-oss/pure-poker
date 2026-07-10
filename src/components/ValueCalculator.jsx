import { useRef, useState, useEffect } from 'react'
import { useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

// ─────────────────────────────────────────────────────────────────────────────
// PLACEHOLDER PRICE — one coaching session. Change this one line when finalized.
const SESSION_PRICE = 150
// ─────────────────────────────────────────────────────────────────────────────

const WEEKS = 52

function money(v, { sign = true } = {}) {
  const s = '$' + Math.abs(Math.round(v)).toLocaleString('en-US')
  if (!sign) return s
  return (v < 0 ? '−' : '+') + s
}

function moneyK(v) {
  if (Math.abs(v) < 500) return '$0'
  return (v < 0 ? '−' : '+') + '$' + Math.abs(Math.round(v / 1000)) + 'K'
}

// ─── Diverging "wedge" chart ──────────────────────────────────────────────────
const CW = 820, CH = 300
const PAD = { left: 60, right: 78, top: 22, bottom: 34 }
const PW = CW - PAD.left - PAD.right
const PH = CH - PAD.top - PAD.bottom

function DivergingChart({ lossEnd, winEnd, years }) {
  const ref = useRef(null)
  const raf = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [t, setT] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const dur = 1300
    const tick = now => {
      const p = Math.min((now - start) / dur, 1)
      setT(1 - Math.pow(1 - p, 3))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [inView])

  const yMax = (Math.max(winEnd, 0) || 1) * 1.14
  const yMin = (Math.min(lossEnd, 0) || -1) * 1.14
  const range = yMax - yMin || 1
  const mapY = v => PAD.top + PH - ((v - yMin) / range) * PH

  const x0 = PAD.left
  const x1 = PAD.left + PW
  const xT = x0 + (x1 - x0) * t
  const yZero = mapY(0)
  const winY = mapY(winEnd * t)
  const lossY = mapY(lossEnd * t)

  const ticks = []
  for (let i = 1; i <= years; i++) ticks.push(i)

  return (
    <div ref={ref} className="border border-white/[0.07] bg-white/[0.01] p-4">
      <svg viewBox={`0 0 ${CW} ${CH}`} className="w-full" style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="vc-wedge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#3b82f6" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#ef7864" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* value gap wedge */}
        <polygon points={`${x0},${yZero} ${xT},${winY} ${xT},${lossY}`} fill="url(#vc-wedge)" />

        {/* zero baseline */}
        <line x1={x0} y1={yZero} x2={x1} y2={yZero}
          stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="3 4" />
        <text x={x0 - 8} y={yZero + 4} textAnchor="end"
          fill="rgba(255,255,255,0.28)" fontSize="10" fontFamily="ui-monospace, monospace">$0</text>

        {/* year ticks */}
        {ticks.map(i => {
          const xx = x0 + (PW * i) / years
          return (
            <text key={i} x={xx} y={CH - 8} textAnchor="middle"
              fill="rgba(255,255,255,0.24)" fontSize="11" fontFamily="ui-monospace, monospace">
              Yr {i}
            </text>
          )
        })}

        {/* winning trajectory */}
        <line x1={x0} y1={yZero} x2={xT} y2={winY}
          stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
        {/* losing trajectory */}
        <line x1={x0} y1={yZero} x2={xT} y2={lossY}
          stroke="#ef7864" strokeWidth="2.6" strokeLinecap="round" />

        {/* endpoints + labels */}
        <circle cx={xT} cy={winY} r="4.5" fill="#3b82f6" />
        <circle cx={xT} cy={lossY} r="4.5" fill="#ef7864" />
        <text x={xT + 11} y={winY + 4} fill="#8fb6f9" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace">{moneyK(winEnd)}</text>
        <text x={xT + 11} y={lossY + 4} fill="#f2ab9d" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace">{moneyK(lossEnd)}</text>
      </svg>
    </div>
  )
}

// ─── Slider row ───────────────────────────────────────────────────────────────
function Slider({ label, value, min, max, step, onChange, format, hint }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-gray-400">{label}</span>
        <span className="text-sm font-black text-white tabular-nums">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-blue-500 cursor-pointer"
      />
      {hint && <p className="text-[10px] text-gray-600 mt-1.5">{hint}</p>}
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function ValueCalculator() {
  const [current, setCurrent] = useState(-30) // $/hr today
  const [after, setAfter]     = useState(50)  // $/hr after the course
  const [hours, setHours]     = useState(20)  // hours / week
  const [years, setYears]     = useState(5)

  const totalHours = hours * WEEKS * years
  const lossEnd = current * totalHours
  const winEnd  = after * totalHours
  const swing   = winEnd - lossEnd
  const annual  = after * hours * WEEKS
  const paybackHours = after > 0 ? Math.ceil(SESSION_PRICE / after) : 0

  return (
    <section className="py-28 relative overflow-hidden border-t border-white/[0.04]">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[760px] h-[420px] bg-blue-700/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <Reveal className="mb-12 max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-4">The Math</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95] mb-5">
            Your win-rate is<br /><span className="text-white/50">an asset.</span>
          </h2>
          <p className="text-gray-300 text-base leading-relaxed">
            A losing player and a winning player sit in the same game, the same hours, for the same years.
            One walks away with a fortune; the other funds it. Move the sliders to your reality and watch the gap.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-6 items-start">

          {/* Controls */}
          <Reveal className="border border-white/[0.08] p-6 flex flex-col gap-6 bg-white/[0.012]">
            <Slider
              label="Win-rate today"
              value={current} min={-60} max={10} step={5}
              onChange={setCurrent}
              format={v => `${money(v)} / hr`}
              hint="Where you're at now — most break-even players are quietly losing to rake."
            />
            <Slider
              label="Win-rate after Pure Poker"
              value={after} min={10} max={70} step={5}
              onChange={setAfter}
              format={v => `${money(v)} / hr`}
              hint="Solid 2/5–5/10 winners run +$40–60/hr. Coaching is built to get you here."
            />
            <Slider
              label="Hours at the table / week"
              value={hours} min={5} max={40} step={1}
              onChange={setHours}
              format={v => `${v} hrs`}
            />
            <Slider
              label="Over the next…"
              value={years} min={1} max={10} step={1}
              onChange={setYears}
              format={v => `${v} ${v === 1 ? 'year' : 'years'}`}
            />

            <div className="border-t border-white/[0.07] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-gray-400">That's a recurring</span>
                <span className="text-lg font-black text-blue-400 tabular-nums">{money(annual, { sign: false })}<span className="text-gray-500 text-sm font-bold"> / yr</span></span>
              </div>
              <p className="text-[10px] text-gray-600 mt-1.5">Your annual winnings at the new rate — an income stream you keep for life.</p>
            </div>
          </Reveal>

          {/* Result */}
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <div className="border border-blue-600/25 bg-blue-600/[0.05] p-6">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-400 mb-2">The {years}-year difference</p>
              <p className="text-5xl md:text-6xl font-black tracking-tight text-white tabular-nums leading-none">
                {money(swing, { sign: false })}
              </p>
              <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                <span className="text-[#f2ab9d] font-bold">{money(lossEnd)}</span> if nothing changes
                <span className="text-gray-600"> &nbsp;→&nbsp; </span>
                <span className="text-blue-400 font-bold">{money(winEnd)}</span> with the right coaching
              </p>
            </div>

            <DivergingChart lossEnd={lossEnd} winEnd={winEnd} years={years} />
          </Reveal>
        </div>

        {/* Punchline */}
        <Reveal delay={0.15} className="mt-6 border border-white/[0.08] bg-white/[0.012] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-lg md:text-2xl font-bold text-white leading-snug">
              You're not paying for coaching. You're investing in a{' '}
              <span className="text-blue-400">{money(annual, { sign: false })}/year</span> skill you keep for life.
            </p>
            <p className="text-sm text-gray-400 mt-2.5">
              {paybackHours > 0 && <>A single session pays for itself in about <span className="text-white font-semibold">{paybackHours} hours</span> at the table — everything after that is yours.</>}
            </p>
          </div>
          <a
            href="https://calendly.com/purepoker"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 text-[12px] tracking-widest uppercase transition-colors"
          >
            Book a session <ArrowRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
