import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowRight, Play, Calendar, Check, Video } from 'lucide-react'
import Reveal from '../Reveal'
import { CALENDLY } from '../Navbar'
import { PACKS, PRICE_PER_MIN, packPrice, money } from '../../data/reviews'

const ease = [0.22, 1, 0.36, 1]

// Cycles 0..n-1 every `ms` while the element is on screen.
function useStep(n, ms) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t = setInterval(() => setStep(s => (s + 1) % n), ms)
    return () => clearInterval(t)
  }, [inView, n, ms])
  return [ref, step, inView]
}

function FeatureRow({ id, eyebrow, title, body, bullets, cta, mock, flip }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule/60 py-24 md:py-32">
      <div className="wrap grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
        <Reveal className={flip ? 'lg:order-2' : ''}>
          <p className="eyebrow-muted mb-4">{eyebrow}</p>
          <h2 className="h-section">{title}</h2>
          <p className="lede mt-5">{body}</p>
          <ul className="mt-7 space-y-3.5">
            {bullets.map(([strong, rest], i) => (
              <motion.li
                key={strong}
                className="flex gap-3 text-[15px] leading-relaxed text-ink-2"
                initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease }}
              >
                <span className="mt-[11px] h-px w-3 shrink-0 bg-teal" />
                <span><strong className="font-semibold text-ink">{strong}</strong> {rest}</span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-9">{cta}</div>
        </Reveal>
        <motion.div
          className={flip ? 'lg:order-1' : ''}
          initial={{ opacity: 0, y: 40, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease }}
        >
          {mock}
        </motion.div>
      </div>
    </section>
  )
}

/* ── Animated "app window" mocks (illustrative example data) ─────────────── */

const BOARD = [['K', '♠'], ['8', '♦'], ['3', '♣'], ['Q', '♥'], ['2', '♠']]
const STREETS = [
  { name: 'Preflop', note: 'Preflop · open size', board: 0, at: '00:00' },
  { name: 'Flop', note: 'Flop · bet or check?', board: 3, at: '07:40' },
  { name: 'Turn', note: 'Turn · barrel decision', board: 4, at: '16:05' },
  { name: 'River', note: 'River · the final call', board: 5, at: '24:30' },
]

function PlayingCard({ rank, suit, show, delay }) {
  const red = suit === '♦' || suit === '♥'
  return (
    <div className="h-[58px] w-[42px] [perspective:600px]">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: show ? 0 : 180, y: show ? 0 : -6 }}
        transition={{ duration: 0.55, delay: show ? delay : 0, ease }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-md bg-ink text-[#0d0e0f] shadow-lg [backface-visibility:hidden]">
          <span className="text-[17px] font-bold leading-none">{rank}</span>
          <span className={`text-[15px] leading-none ${red ? 'text-[#d9534f]' : ''}`}>{suit}</span>
        </div>
        <div className="grad-line absolute inset-0 rounded-md opacity-80 [backface-visibility:hidden] [transform:rotateY(180deg)]" />
      </motion.div>
    </div>
  )
}

function ReviewMock() {
  const [ref, step] = useStep(STREETS.length, 2600)
  const s = STREETS[step]
  return (
    <div ref={ref} className="panel">
      <div className="panel-bar">
        <span className="flex items-center gap-2">
          <motion.span className="h-1.5 w-1.5 rounded-full bg-coral" animate={{ opacity: [1, 0.25, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} />
          Your hand review
        </span>
        <span className="normal-case tracking-normal">30 min · example</span>
      </div>

      {/* "Video" — table with board cards dealt street by street */}
      <div className="relative aspect-video overflow-hidden bg-paper-3">
        <div className="absolute inset-[12%_8%] rounded-[999px] border border-teal/20 bg-[radial-gradient(ellipse_at_center,rgba(95,208,187,0.10),transparent_70%)]" />
        <div className="absolute left-1/2 top-[22%] -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
          Pot <motion.span key={step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-ink">{['$35', '$110', '$290', '$720'][step]}</motion.span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center gap-1.5">
          {BOARD.map(([r, su], i) => (
            <PlayingCard key={i} rank={r} suit={su} show={i < s.board} delay={i < 3 ? i * 0.12 : 0} />
          ))}
        </div>

        {/* Telestrator circle drawn around the newest card(s). Sized in px from the card grid
            (42px cards, 6px gap) so it stays centered on the card at any screen width. */}
        {s.board > 0 && (() => {
          const STEP = 48
          const center = s.board === 3 ? -STEP : (s.board - 1 - 2) * STEP   // flop ring around cards 0-2, else the new card
          const rx = s.board === 3 ? 84 : 32, ry = 42
          return (
            <svg
              key={`ring-${step}`}
              className="pointer-events-none absolute left-1/2 top-1/2"
              width={rx * 2 + 8} height={ry * 2 + 8}
              style={{ transform: `translate(calc(-50% + ${center}px), -50%)` }}
            >
              <motion.ellipse
                cx={rx + 4} cy={ry + 4} rx={rx} ry={ry}
                fill="none" stroke="#5fd0bb" strokeWidth="2" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.9, delay: 0.5, ease }}
              />
            </svg>
          )
        })()}

        <AnimatePresence mode="wait">
          <motion.div
            key={s.note}
            className="absolute right-4 top-4 rounded-full border border-rule bg-paper/85 px-3 py-1.5 text-[12px] text-ink backdrop-blur"
            initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.35, ease }}
          >
            {s.note}
          </motion.div>
        </AnimatePresence>

        <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-[#0d0e0f] shadow-lg">
          <Play size={15} className="ml-0.5" fill="currentColor" />
        </span>
        <span className="absolute bottom-5 right-4 font-mono text-[11px] text-ink-3">{s.at} / 30:00</span>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-rule">
          <motion.div className="grad-line h-full" animate={{ width: `${((step + 1) / STREETS.length) * 100}%` }} transition={{ duration: 2.4, ease: 'linear' }} />
        </div>
      </div>

      <div className="divide-y divide-rule">
        {STREETS.map((c, i) => (
          <div key={c.name} className="relative flex items-center gap-3 px-4 py-2.5 text-sm">
            {i === step && <motion.div layoutId="chapterHL" className="absolute inset-0 bg-teal/[0.06]" transition={{ duration: 0.4, ease }} />}
            <span className={`dot relative transition-colors ${i <= step ? 'bg-teal' : 'bg-rule'}`} />
            <span className={`relative transition-colors ${i === step ? 'text-ink' : 'text-ink-3'}`}>{c.name}</span>
            <span className="relative ml-auto font-mono text-[12px] text-ink-3">{c.at}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const ROADMAP = [['Preflop ranges', 82, 'bg-teal'], ['Flop strategy', 64, 'bg-iris'], ['Turn & river', 48, 'bg-violet'], ['Mental game', 70, 'bg-coral']]

function CoachingMock() {
  const [ref, step, inView] = useStep(3, 2400) // 0 = picking, 1 = confirmed, 2 = roadmap
  const picked = step >= 1
  return (
    <div ref={ref} className="panel">
      <div className="panel-bar"><span>1-on-1 coaching</span><span className="normal-case tracking-normal">example</span></div>
      <div className="p-5">
        {/* Booking */}
        <div className="rounded-xl border border-rule bg-paper-3 p-4">
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
            <Calendar size={13} className="text-teal" /> Pick a time
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {DAYS.map((d, di) => (
              <div key={d} className="space-y-1.5">
                <p className="text-center text-[11px] text-ink-3">{d}</p>
                {[0, 1, 2].map(si => {
                  const isPick = di === 2 && si === 1
                  return (
                    <motion.div
                      key={si}
                      className={`h-7 rounded-md border text-center text-[10px] leading-7 transition-colors ${
                        isPick && picked ? 'border-teal bg-teal/15 text-teal' : (di + si) % 3 === 0 ? 'border-transparent bg-rule/40' : 'border-rule text-ink-3'
                      }`}
                      animate={isPick && step === 0 && inView ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                      transition={{ duration: 0.9, repeat: step === 0 ? Infinity : 0 }}
                    >
                      {(di + si) % 3 === 0 ? '' : ['6p', '7p', '8p'][si]}
                    </motion.div>
                  )
                })}
              </div>
            ))}
          </div>
          <div className="mt-3 flex h-8 items-center">
            <AnimatePresence mode="wait">
              {picked ? (
                <motion.span key="ok" className="flex items-center gap-2 rounded-full border border-teal/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-teal"
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 22 }}>
                  <Check size={12} /> Wed 7pm · confirmed
                </motion.span>
              ) : (
                <motion.span key="wait" className="text-[12px] text-ink-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Booked through Calendly
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Roadmap */}
        <div className="mt-4 rounded-xl border border-rule p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">Your roadmap</span>
            <span className="flex items-center gap-1.5 text-[11px] text-ink-3"><Video size={12} /> Session notes</span>
          </div>
          <div className="space-y-3">
            {ROADMAP.map(([label, pct, color], i) => (
              <div key={label}>
                <div className="mb-1 flex justify-between text-[12px]">
                  <span className="text-ink-2">{label}</span>
                  <span className="font-mono text-ink-3">{step === 2 ? pct : Math.round(pct * 0.45)}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-rule">
                  <motion.div className={`h-full rounded-full ${color}`}
                    animate={{ width: inView ? `${step === 2 ? pct : pct * 0.45}%` : '0%' }}
                    transition={{ duration: 0.9, delay: i * 0.08, ease }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Features() {
  const cheapest = PACKS[0]
  return (
    <>
      <FeatureRow
        id="reviews"
        eyebrow={`Hand reviews · ${money(PRICE_PER_MIN)} / min`}
        title={<>Send your hands.<br />Get a video back.</>}
        body="Submit your hand histories and the questions you have about them. I record a screen-share breakdown on my own time and send you the video — no scheduling, no live call."
        bullets={[
          ['Street by street.', 'Every decision broken down, with the board and the reasoning on screen.'],
          ['Async.', 'Watch the breakdown whenever you want, as many times as you want.'],
          ['Pay by the minute.', `${money(PRICE_PER_MIN)} per minute of review, in preset packs from ${cheapest.minutes} minutes (${money(packPrice(cheapest.minutes))}).`],
        ]}
        cta={
          <div className="flex flex-wrap gap-3">
            <Link to="/reviews" className="btn-primary">See review packs <ArrowRight size={15} /></Link>
            <Link to="/reviews#samples" className="btn-ghost">Watch samples</Link>
          </div>
        }
        mock={<ReviewMock />}
      />

      <FeatureRow
        id="coaching"
        flip
        eyebrow="1-on-1 coaching"
        title={<>Want to move faster?<br />Work directly with me.</>}
        body="Private sessions built around your game, your leaks and your goals. We review hands, build your ranges and develop the mental edge to back it up."
        bullets={[
          ['Hand history review.', 'Deep dives into your sessions — the real leaks, not just the obvious ones.'],
          ['Personalized roadmap.', 'A clear, structured plan from your current stakes to where you want to be.'],
          ['Ongoing accountability.', 'Study assignments and direct access between sessions.'],
        ]}
        cta={
          <div className="flex flex-wrap gap-3">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a session <ArrowRight size={15} /></a>
            <Link to="/coaching" className="btn-ghost">View packages</Link>
          </div>
        }
        mock={<CoachingMock />}
      />
    </>
  )
}
