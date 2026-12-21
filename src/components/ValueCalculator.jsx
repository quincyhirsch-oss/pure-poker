import { prefersReducedMotion } from '../lib/motion'
import { useRef, useState, useEffect } from 'react'
import { useInView, useSpring, useMotionValueEvent } from 'framer-motion'
import RollingNumber from './fx/RollingNumber'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { CALENDLY } from './Navbar'

// ─────────────────────────────────────────────────────────────────────────────
// PLACEHOLDER PRICE — one coaching session. Change this one line when finalized.
const SESSION_PRICE = 150
// ─────────────────────────────────────────────────────────────────────────────

const WEEKS = 52
const TEAL = '#1f7a4f'
const CORAL = '#c4453a'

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

function DivergingChart({ lossEnd: lossTarget, winEnd: winTarget, years }) {
  // the wedge eases between values instead of snapping when a slider moves
  const lossEnd = useGlide(lossTarget)
  const winEnd = useGlide(winTarget)
  const ref = useRef(null)
  const raf = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [t, setT] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) { setT(1); return }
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
    <div ref={ref} className="panel">
      <div className="panel-bar"><span>{years}-year trajectory</span><span className="normal-case tracking-normal">same game · same hours</span></div>
      <div className="p-4">
        <svg viewBox={`0 0 ${CW} ${CH}`} className="w-full" style={{ display: 'block', overflow: 'visible' }}>
          <defs>
            <linearGradient id="vc-wedge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={TEAL} stopOpacity="0.18" />
              <stop offset="52%" stopColor={TEAL} stopOpacity="0.03" />
              <stop offset="100%" stopColor={CORAL} stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <polygon points={`${x0},${yZero} ${xT},${winY} ${xT},${lossY}`} fill="url(#vc-wedge)" />
          <line x1={x0} y1={yZero} x2={x1} y2={yZero} stroke="rgba(0,0,0,0.16)" strokeWidth="1" strokeDasharray="3 4" />
          <text x={x0 - 8} y={yZero + 4} textAnchor="end" fill="#74746e" fontSize="11" fontFamily="inherit">$0</text>
          {ticks.map(i => (
            <text key={i} x={x0 + (PW * i) / years} y={CH - 8} textAnchor="middle" fill="#74746e" fontSize="11" fontFamily="inherit">
              Yr {i}
            </text>
          ))}
          <line x1={x0} y1={yZero} x2={xT} y2={winY} stroke={TEAL} strokeWidth="2.6" strokeLinecap="round" />
          <line x1={x0} y1={yZero} x2={xT} y2={lossY} stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx={xT} cy={winY} r="4.5" fill={TEAL} />
          <circle cx={xT} cy={lossY} r="4.5" fill={CORAL} />
          <text x={xT + 11} y={winY + 4} fill={TEAL} fontSize="13" fontWeight="600" fontFamily="inherit">{moneyK(winEnd)}</text>
          <text x={xT + 11} y={lossY + 4} fill={CORAL} fontSize="13" fontWeight="600" fontFamily="inherit">{moneyK(lossEnd)}</text>
        </svg>
      </div>
    </div>
  )
}

// Custom slider: filled green track up to the thumb, big soft thumb, value rolls as you drag.
function Slider({ label, value, min, max, step, onChange, format, hint }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-ink-3">{label}</span>
        <span className="text-[15px] font-semibold text-ink"><RollingNumber value={format(value)} duration={0.35} /></span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="pp-range w-full"
        style={{ '--p': `${pct}%` }}
        aria-label={label}
      />
      {hint && <p className="text-[12px] text-ink-3 mt-2 leading-snug">{hint}</p>}
    </div>
  )
}

// Glide a number toward its target (used so the chart eases between slider values).
function useGlide(target) {
  const mv = useSpring(target, { stiffness: 140, damping: 22, mass: 0.6 })
  const [v, setV] = useState(target)
  useEffect(() => { mv.set(target) }, [target, mv])
  useMotionValueEvent(mv, 'change', setV)
  return v
}

export default function ValueCalculator() {
  const [current, setCurrent] = useState(-30)
  const [after, setAfter]     = useState(50)
  const [hours, setHours]     = useState(20)
  const [years, setYears]     = useState(5)

  const totalHours = hours * WEEKS * years
  const lossEnd = current * totalHours
  const winEnd  = after * totalHours
  const swing   = winEnd - lossEnd
  const annual  = after * hours * WEEKS
  const paybackHours = after > 0 ? Math.ceil(SESSION_PRICE / after) : 0

  return (
    <section id="math" className="scroll-mt-24 border-t border-rule/60 py-16 md:py-20">
      <div className="wrap">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow-muted mb-4">The math</p>
          <h2 className="h-section">Your win-rate is<br /><span className="text-ink-3">an asset.</span></h2>
          <p className="lede mt-5">
            A losing player and a winning player sit in the same game, the same hours, for the same years.
            One walks away with a fortune; the other funds it. Move the sliders to your reality and watch the gap.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-5 items-start">
          <Reveal className="card p-6 flex flex-col gap-6">
            <Slider label="Win-rate today" value={current} min={-60} max={10} step={1} onChange={setCurrent}
              format={v => `${money(v)} / hr`} hint="Where you're at now — most break-even players are quietly losing to rake." />
            <Slider label="Win-rate you're aiming for" value={after} min={10} max={70} step={1} onChange={setAfter}
              format={v => `${money(v)} / hr`} hint="Your target, your number. Not a promise of what coaching will do." />
            <Slider label="Hours at the table / week" value={hours} min={5} max={40} step={1} onChange={setHours}
              format={v => `${v} hrs`} />
            <Slider label="Over the next…" value={years} min={1} max={10} step={1} onChange={setYears}
              format={v => `${v} ${v === 1 ? 'year' : 'years'}`} />
            <div className="border-t border-rule pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-ink-3">That's a recurring</span>
                <span className="text-lg font-semibold text-teal"><RollingNumber value={money(annual, { sign: false })} duration={0.45} /><span className="text-ink-3 text-sm"> / yr</span></span>
              </div>
              <p className="text-[12px] text-ink-3 mt-1.5">Your yearly winnings if you hit that rate.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <div className="card p-6">
              <p className="eyebrow mb-3">The {years}-year difference</p>
              <p className="text-teal text-[clamp(44px,6vw,68px)] font-bold tracking-[-0.04em] leading-none">
                <RollingNumber value={money(swing, { sign: false })} duration={0.5} />
              </p>
              <p className="text-sm text-ink-2 mt-4 leading-relaxed">
                <span className="text-coral font-semibold"><RollingNumber value={money(lossEnd)} duration={0.45} /></span> if nothing changes
                <span className="text-ink-3"> &nbsp;→&nbsp; </span>
                <span className="text-teal font-semibold"><RollingNumber value={money(winEnd)} duration={0.45} /></span> at your target rate
              </p>
            </div>
            <DivergingChart lossEnd={lossEnd} winEnd={winEnd} years={years} />
            <p className="text-[12px] leading-relaxed text-ink-3">
              Illustration only, using the numbers you enter. It isn't a prediction or a guarantee: results depend on you, your games and variance.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-5 card p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-lg md:text-2xl font-semibold text-ink leading-snug tracking-[-0.02em]">
              You're not paying for coaching.{' '}
              <span className="text-teal">You're investing in your win-rate.</span>
            </p>
            {paybackHours > 0 && (
              <p className="text-sm text-ink-3 mt-2.5">
                At your target rate, a session would be covered by about <span className="text-ink font-medium">{paybackHours} hours</span> at the table.
              </p>
            )}
          </div>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0">
            Book a session <ArrowRight size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
