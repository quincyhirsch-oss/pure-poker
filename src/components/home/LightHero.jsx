import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { quincyGraphData } from '../../data/graphData'
import { CALENDLY, CONSULT } from '../Navbar'
import RollingNumber from '../fx/RollingNumber'
import Grain from '../fx/Grain'

// Home hero, "style A · light" (picked 2026-12-20): off-white, green accent,
// text column and graph card the same width and height, real student quotes.

const ease = [0.22, 1, 0.36, 1]
const GREEN = '#1f7a4f'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// graph x = months since Oct 2022
const monthLabel = x => { const m = 9 + Math.floor(x); return `${MONTHS[m % 12]} '${String(22 + Math.floor(m / 12)).padStart(2, '0')}` }

// Real testimonials (verbatim lines from src/data/curriculum.js).
const QUOTES = [
  // `more` = the next lines of their own testimonial, word for word (… marks skipped text).
  { initial: 'S', quote: 'One session with him changed my game overnight.', more: 'He gave me a foundation to use that allowed me free my mind up and focus on more of what was going on at the table around me. … I went from my best sessions being between +1.5-2.5K, to having sessions at +5K-9.7K.', who: 'Scott · 2/5, Encore Boston Harbor', result: '$17K best month' },
  { initial: 'LP', quote: 'Working with Quincy completely changed how I approach poker.', more: 'When I first reached out, I was basically breakeven at 10NL and 20NL — grinding every day but stuck in the same spot. … Within a few months, I was playing 1/2 and winning around 15bb/100.', who: 'Lorenzo Peters · 10NL → 500NL', result: '$50K+ in one year' },
]

// Curve in 0..100 × 0..100 space so the graph can stretch to any card size.
function curve() {
  const xs = quincyGraphData.map(p => p[0]), ys = quincyGraphData.map(p => p[1])
  const maxX = Math.max(...xs), minY = Math.min(0, ...ys), maxY = Math.max(...ys)
  const px = x => 1 + (x / maxX) * 98
  const py = y => 97 - ((y - minY) / (maxY - minY)) * 92
  const d = quincyGraphData.map(([x, y], i) => `${i ? 'L' : 'M'}${px(x).toFixed(2)},${py(y).toFixed(2)}`).join(' ')
  const marks = [100000, 200000].map(t => {
    const p = quincyGraphData.find(([, y]) => y >= t)
    return p && { t, x: px(p[0]), y: py(p[1]), when: monthLabel(p[0]) }
  }).filter(Boolean)
  return { d, marks }
}

const fmt = n => '$' + Math.round(n).toLocaleString('en-US')

function GraphCard() {
  const { d, marks } = curve()
  const total = quincyGraphData[quincyGraphData.length - 1][1]
  return (
    <div className="flex h-full flex-col rounded-[20px] border border-[#e4e2db] bg-white p-6 sm:p-7 shadow-[0_40px_80px_-40px_rgba(0,0,0,.25)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[13px] text-[#7a7a74]">My lifetime profit · Oct '22 – now</p>
          <p className="mt-1 text-[40px] sm:text-[52px] font-semibold leading-none tracking-[-0.045em] text-[#141414]"><RollingNumber value={fmt(total)} delay={0.3} /></p>
        </div>
        <span className="rounded-full px-3 py-1 text-[12px] font-medium" style={{ color: GREEN, background: `${GREEN}14` }}>Every session logged</span>
      </div>

      {/* graph fills the card, so the card matches the text column's height; labels are HTML so they never squash */}
      <div className="relative mt-6 min-h-[220px] w-full flex-1">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          {[25, 50, 75].map(y => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#efede7" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />)}
        </svg>
        {/* The line is revealed left→right with a clip (no dash tricks, so it never has gaps). */}
        <motion.div className="absolute inset-0"
          initial={{ clipPath: 'inset(-10% 100% -10% 0)' }} animate={{ clipPath: 'inset(-10% 0% -10% 0)' }}
          transition={{ duration: 2.2, delay: 0.4, ease }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible"
            role="img" aria-label={`Lifetime profit graph, rising to ${fmt(total)}`}>
            <defs>
              <linearGradient id="lightHeroFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={GREEN} stopOpacity=".16" /><stop offset="1" stopColor={GREEN} stopOpacity="0" /></linearGradient>
            </defs>
            <path d={`${d} L99,100 L1,100 Z`} fill="url(#lightHeroFill)" />
            <path d={d} fill="none" stroke={GREEN} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </motion.div>
        {marks.map((m, i) => (
          <motion.div key={m.t} className="absolute" style={{ left: `${m.x}%`, top: `${m.y}%` }}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 + i * 0.45, duration: 0.5 }}>
            <span className="absolute -left-[6px] -top-[6px] h-3 w-3 rounded-full border-[2.5px] bg-white" style={{ borderColor: GREEN }} />
            <span className="absolute right-3 -top-8 whitespace-nowrap text-right leading-tight">
              <span className="block text-[15px] font-semibold text-[#141414]">${m.t / 1000}K</span>
              <span className="block text-[12px] text-[#9a9a94]">{m.when}</span>
            </span>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 border-t border-[#efede7] pt-5">
        {[['$150+/hr', 'win rate incl. rakeback'], ['4 years', 'of logged play'], ['$50/$100', 'top stakes']].map(([v, l]) => (
          <div key={l}>
            <p className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#141414]"><RollingNumber value={v} delay={0.6} /></p>
            <p className="text-[12px] text-[#9a9a94]">{l}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// 2026-12-21: Quincy's graph as a soft BACKGROUND behind the whole hero (v2: blended in —
// faint line, no markers, fades out toward the top and the left). No floating cards over it;
// the numbers sit in a plain row under the buttons, the quotes in the right column.
// (GraphCard above is the earlier card version, kept so it's easy to switch back.)
function BackgroundGraph() {
  const { d } = curve()
  const fade = 'linear-gradient(90deg, rgb(0 0 0 / .15) 0%, rgb(0 0 0 / .5) 45%, black 80%)'
  const fadeUp = 'linear-gradient(0deg, black 30%, rgb(0 0 0 / .4) 75%, transparent 100%)'
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-[10%]"
      style={{ WebkitMaskImage: fadeUp, maskImage: fadeUp }}>
      <div className="absolute inset-0 opacity-[0.55]" style={{ WebkitMaskImage: fade, maskImage: fade }}>
        <motion.div className="absolute inset-0"
          initial={{ clipPath: 'inset(-10% 100% -10% 0)' }} animate={{ clipPath: 'inset(-10% 0% -10% 0)' }}
          transition={{ duration: 3, delay: 0.2, ease }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <linearGradient id="heroBgFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={GREEN} stopOpacity=".2" /><stop offset="1" stopColor={GREEN} stopOpacity="0" /></linearGradient>
            </defs>
            <path d={`${d} L99,100 L1,100 Z`} fill="url(#heroBgFill)" />
            <path d={d} fill="none" stroke={GREEN} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </motion.div>
      </div>
    </div>
  )
}

// Lifetime profit + stats as one plain row (no cards).
function StatRow() {
  const total = quincyGraphData[quincyGraphData.length - 1][1]
  const items = [[fmt(total), "lifetime profit · Oct '22 – now"], ['$150+/hr', 'win rate incl. rakeback'], ['4 years', 'of logged play'], ['$50/$100', 'top stakes']]
  return (
    <motion.div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 border-t border-[#141414]/10 pt-6"
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.32, ease }}>
      {items.map(([v, l], i) => (
        <div key={l}>
          <p className={`font-semibold tracking-[-0.03em] text-[#141414] ${i === 0 ? 'text-[30px] sm:text-[34px]' : 'text-[20px] sm:text-[22px] pt-2 sm:pt-2.5'}`}>
            <RollingNumber value={v} delay={0.4 + i * 0.08} />
          </p>
          <p className="text-[12px] text-[#7a7a74]">{l}</p>
        </div>
      ))}
    </motion.div>
  )
}

function Quote({ q, i }) {
  return (
    <motion.div
      className="flex items-start gap-3 rounded-2xl border border-[#e4e2db] bg-white/90 p-5 shadow-[0_18px_40px_-28px_rgba(0,0,0,.25)] backdrop-blur-sm"
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.16 + i * 0.07, ease }}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#141414] text-[11px] font-semibold text-white">{q.initial}</span>
      <div className="min-w-0">
        <p className="text-[15px] leading-snug">
          <span className="font-medium">“{q.quote}</span>
          {q.more ? <span className="text-[#5c5c57]"> {q.more}”</span> : '”'}
        </p>
        <p className="mt-1.5 text-[12px] text-[#8a8a84]">
          {q.who} · <span className="font-semibold" style={{ color: GREEN }}><RollingNumber value={q.result} delay={0.5 + i * 0.12} /></span>
        </p>
      </div>
    </motion.div>
  )
}

// Blended-background hero (tried 2026-12-21; Quincy went back to the card version). Not used.
export function LightHeroBlended() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 text-[#141414]">
      <BackgroundGraph />
      <div className="wrap relative grid w-full items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <motion.h1
            className="text-[clamp(44px,5.2vw,78px)] font-semibold leading-[0.96] tracking-[-0.05em]"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
          >
            Stop guessing.<br /><span style={{ color: GREEN }}>Start knowing why.</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-lg text-[18px] leading-relaxed text-[#5b5b57]"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease }}
          >
            1-on-1 coaching and video hand reviews from a pro who went from $0.10/$0.25 to $50/$100 — and logged every session along the way.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.22, ease }}
          >
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-[15px] font-medium text-white transition-transform hover:-translate-y-0.5">
              Book coaching <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link to="/reviews#samples"
              className="inline-flex items-center gap-2 rounded-full border border-[#d8d6cf] bg-white px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-[#141414]/40">
              <Play size={13} fill="currentColor" /> Watch a hand review
            </Link>
          </motion.div>
          <StatRow />
        </div>

        <div>
          <div className="grid gap-3">
            {QUOTES.map((q, i) => <Quote key={q.initial} q={q} i={i} />)}
          </div>
          <p className="mt-3 text-[11px] text-[#8a8a84]">
            Real students. Individual results vary. <Link to="/testimonials" className="underline underline-offset-2 hover:text-[#141414]">See their graphs</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

// Home hero — graph in a card on the right, quotes under the buttons (Quincy re-picked this 2026-12-21).
// Grainy green background picked 2026-12-24; it fades out toward the next section.
const fadeOut = 'linear-gradient(180deg, black 72%, transparent 100%)'
const fadeOutPhone = 'linear-gradient(180deg, black 93%, transparent 100%)'

export default function LightHero() {
  return (
    <section className="relative flex min-h-[100svh] items-center pb-16 pt-28 text-[#141414]">
      <Grain gradient="glow" amount={0.45} className="hidden lg:block" style={{ WebkitMaskImage: fadeOut, maskImage: fadeOut }} />
      <Grain gradient="glowPhone" amount={0.45} className="lg:hidden" style={{ WebkitMaskImage: fadeOutPhone, maskImage: fadeOutPhone }} />
      <div className="wrap relative grid w-full items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <motion.h1
            className="text-[clamp(44px,5.2vw,88px)] font-semibold leading-[0.96] tracking-[-0.05em]"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}
          >
            Stop guessing.<br /><span style={{ color: GREEN }}>Start knowing why.</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-lg text-[18px] min-[1600px]:max-w-[600px] min-[1600px]:text-[20px] leading-relaxed text-[#5b5b57]"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05, ease }}
          >
            1-on-1 coaching and video hand reviews from a pro who went from $0.10/$0.25 to $50/$100 — and logged every session along the way.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1, ease }}
          >
            <a href={CONSULT} target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-[15px] font-medium text-white press hover:bg-black">
              Book a free consult <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link to="/reviews#samples"
              className="inline-flex items-center gap-2 rounded-full border border-[#d8d6cf] bg-white px-6 py-3.5 text-[15px] font-medium press hover:border-[#141414]/40">
              <Play size={13} fill="currentColor" /> Watch a hand review
            </Link>
          </motion.div>
          <p className="mt-3.5 text-[13px] text-[#4f4f4b]">Free 20–30 minute call about your game. No commitment.</p>
          <div className="mt-8 grid gap-3">
            {QUOTES.map((q, i) => <Quote key={q.initial} q={q} i={i} />)}
          </div>
          <p className="mt-3 text-[12px] text-[#4f4f4b]">
            Real students. Individual results vary. <Link to="/testimonials" className="underline underline-offset-2 hover:text-[#141414]">See their graphs</Link>
          </p>
        </div>
        <motion.div className="flex flex-col" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08, ease }}>
          <GraphCard />
        </motion.div>
      </div>
    </section>
  )
}
