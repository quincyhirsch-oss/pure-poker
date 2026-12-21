import { memo, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowRight, Play, Calendar, Check, Video } from 'lucide-react'
import Reveal from '../Reveal'
import { CALENDLY } from '../Navbar'
import { PACKS, PRICE_PER_MIN, packPrice, money } from '../../data/reviews'
import { CardFace, CardBack } from '../fx/PlayingCard'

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

// Like useStep, but each step has its own length (ms). Starts at step 0 the moment it's on screen.
function useTimedSteps(durations) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t = setTimeout(() => setStep(s => (s + 1) % durations.length), durations[step])
    return () => clearTimeout(t)
  }, [inView, step, durations])
  return [ref, step, inView]
}

function FeatureRow({ id, eyebrow, title, body, quote, bullets, cta, mock, flip }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule/60 py-16 md:py-20">
      <div className="wrap grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
        <Reveal className={flip ? 'lg:order-2' : ''}>
          <p className="eyebrow-muted mb-4">{eyebrow}</p>
          <h2 className="h-section">{title}</h2>
          <p className="lede mt-5">{body}</p>
          {quote && (
            <figure className="mt-7 border-l-2 border-teal/50 pl-5">
              <p className="eyebrow mb-2">{quote.label}</p>
              <blockquote className="text-[16px] leading-relaxed text-ink">{quote.text}</blockquote>
            </figure>
          )}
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

// Example hand for the review mock: 2/5, Hero (BTN) opens, SB and BB call; SB folds the flop. $500 stacks.
// Labels on screen: Hero (BTN), Player (SB), Villain (BB).
const BOARD = ['Ks', '8d', '3c', 'Qh', '2s']
const HERO_CARDS = ['As', 'Kd']
const VILLAIN_CARDS = ['Qc', 'Jc']
const SB_CARDS = ['7h', '6h']   // never shown
// Each street: the actions in order, pot after the street, and the note shown on screen.
const STREETS = [
  // amounts are what goes in on that action (SB posts $2 then adds $13 to call $15); `t` = seconds into the street
  { name: 'Preflop', board: 0, pot: 45, note: 'Blinds $2/$5 · Hero opens $15 · SB and BB call',
    events: [{ who: 'sb', act: 'Post', amt: 2, t: 0.05 }, { who: 'villain', act: 'Post', amt: 5, t: 0.35 },
      { who: 'hero', act: 'Raise', amt: 15, t: 1.4 }, { who: 'sb', act: 'Call', amt: 13, t: 2.6 }, { who: 'villain', act: 'Call', amt: 10, t: 3.8 }] },
  { name: 'Flop', board: 3, pot: 105, note: 'Hero bets $30 (67% pot) · SB folds, BB calls',
    events: [{ who: 'sb', act: 'Check', amt: 0 }, { who: 'villain', act: 'Check', amt: 0 }, { who: 'hero', act: 'Bet', amt: 30 }, { who: 'sb', act: 'Fold', amt: 0 }, { who: 'villain', act: 'Call', amt: 30 }] },
  { name: 'Turn', board: 4, pot: 245, note: 'Hero bets $70 (67% pot)',
    events: [{ who: 'villain', act: 'Check', amt: 0 }, { who: 'hero', act: 'Bet', amt: 70 }, { who: 'villain', act: 'Call', amt: 70 }] },
  { name: 'River', board: 5, pot: 575, note: 'Hero bets $165 (67% pot) · BB calls', showdown: true,
    events: [{ who: 'villain', act: 'Check', amt: 0 }, { who: 'hero', act: 'Bet', amt: 165 }, { who: 'villain', act: 'Call', amt: 165 }] },
]
const START_STACK = 500
const potBefore = i => (i === 0 ? 0 : STREETS[i - 1].pot)   // blinds go out as chips in front of SB/BB
const stackBefore = (i, who) => START_STACK - STREETS.slice(0, i).reduce((t, st) => t + st.events.filter(e => e.who === who).reduce((x, e) => x + e.amt, 0), 0)
// seconds into the street when action k happens (preflop starts right away, no lead-in)
const EVENT_AT = (k, step) => STREETS[step].events[k].t ?? 0.35 + k * 0.85
const HOLD = 1.1          // seconds the bets stay out after the last action, before they're swept in
const PREFLOP_HOLD = 1.8   // preflop lingers a bit longer on the open + call
const STEP_MS = [6500, 6200, 4500, 5000]   // flop has the most action (5); river holds the showdown

const CARD = 30        // board card width (px)
const GAP = 4

// 4-color card that flips face-up when `show` turns on.
function FlipCard({ card, show, delay = 0, size = CARD }) {
  return (
    <div style={{ width: size, height: Math.round(size * 1.4), perspective: 600 }}>
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: show ? 0 : 180, y: show ? 0 : -4 }}
        transition={{ duration: 0.55, delay: show ? delay : 0, ease }}
      >
        <div className="absolute inset-0 [backface-visibility:hidden]"><CardFace card={card} size={size} /></div>
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"><CardBack size={size} /></div>
      </motion.div>
    </div>
  )
}

// A bet: chip + amount slides out in front of the seat, then gets swept into the pot when `sweep` turns on.
// (State-driven rather than one long keyframe timeline: WAAPI-accelerated opacity ignored the keyframe times.)
// where each seat's bet starts (at the seat) and rests (right in front of it), as % of the table
// so it scales with the card size
const BET_POS = {
  hero:    { from: { left: '50%', top: '80%' }, to: { left: '50%', top: '71%' } },
  villain: { from: { left: '50%', top: '20%' }, to: { left: '50%', top: '29%' } },
  sb:      { from: { left: '14%', top: '50%' }, to: { left: '22%', top: '50%' } },
}
const Bet = memo(function Bet({ amt, from, sweep }) {
  const pos = BET_POS[from]
  return (
    <motion.div
      className="absolute flex items-center gap-1.5 rounded-full border border-rule bg-paper/90 py-0.5 pl-0.5 pr-2 font-mono text-[11px] text-ink backdrop-blur"
      initial={{ opacity: 0, x: '-50%', y: '-50%', scale: 0.7, ...pos.from }}
      animate={sweep
        ? { opacity: 0, left: '81%', top: '50%', scale: 0.6 }            // into the pot, right of the board
        : { opacity: 1, scale: 1, ...pos.to }}
      transition={{ duration: sweep ? 0.45 : 0.3, ease }}
    >
      <span className="h-4 w-4 rounded-full" style={{ background: 'repeating-conic-gradient(#1f7a4f 0 30deg, #141414 30deg 45deg)', boxShadow: 'inset 0 0 0 3px #1f7a4f' }} />
      ${amt}
    </motion.div>
  )
})

// Seat: name, position, stack, cards, and the action it just took.
function Seat({ who, label, stack, cards, faceUp, action, top, side, folded }) {
  const place = side ? 'left-3 top-1/2 -translate-y-1/2 flex-col items-start gap-1.5'
    : `left-1/2 -translate-x-1/2 items-center gap-2.5 ${top ? 'top-3' : 'bottom-4'}`
  return (
    <div className={`absolute flex ${place}`}>
      {/* folded cards slide toward the middle and fade (mucked) */}
      <motion.div className="flex gap-0.5" animate={folded ? { opacity: 0, x: 24, scale: 0.85 } : { opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.45, ease }}>
        {cards.map((c, i) => <FlipCard key={c} card={c} show={faceUp} delay={i * 0.08} size={26} />)}
      </motion.div>
      <div className={`relative rounded-lg border border-rule bg-paper/85 px-2.5 py-1 backdrop-blur transition-opacity duration-500 ${folded ? 'opacity-50' : ''}`}>
        <div className={`text-[11px] font-semibold leading-tight ${who === 'hero' ? 'text-teal' : 'text-ink'}`}>{label}</div>
        <div className="font-mono text-[10px] leading-tight text-ink-3">${stack}</div>
        {/* action pill hangs off the box (right side, or below for the side seat) so the seat never shifts */}
        <div className={side ? 'absolute left-0 top-full mt-1.5' : 'absolute left-full top-1/2 ml-2 -translate-y-1/2'}>
      <AnimatePresence mode="wait">
        {action && (
          <motion.span
            key={action}
            className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${action === 'Check' || action === 'Fold' ? 'bg-rule text-ink-2' : who === 'hero' ? 'bg-teal/15 text-teal' : 'bg-violet/15 text-violet'}`}
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {action}
          </motion.span>
        )}
      </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function ReviewMock() {
  const [ref, step, inView] = useTimedSteps(STEP_MS)
  const s = STREETS[step]
  const collect = EVENT_AT(s.events.length - 1, step) + (step === 0 ? PREFLOP_HOLD : HOLD)   // chips swept into the pot
  // phase = how many actions have happened so far this street (+1 once the chips are collected)
  const [phase, setPhase] = useState(0)
  const [sweep, setSweep] = useState(false)
  useEffect(() => {
    setPhase(0); setSweep(false)
    if (!inView) return   // don't play the hand until it's on screen
    const ts = s.events.map((_, k) => setTimeout(() => setPhase(k + 1), EVENT_AT(k, step) * 1000))
    ts.push(setTimeout(() => setSweep(true), collect * 1000))
    ts.push(setTimeout(() => setPhase(s.events.length + 1), (collect + 0.45) * 1000))   // pot updates as the chips land
    return () => ts.forEach(clearTimeout)
  }, [step, inView]) // eslint-disable-line react-hooks/exhaustive-deps
  const done = s.events.slice(0, phase)
  const lastAct = who => [...done].reverse().find(e => e.who === who && e.act !== 'Post')?.act || null   // posting a blind shows no tag
  const stackOf = who => stackBefore(step, who) - done.filter(e => e.who === who).reduce((t, e) => t + e.amt, 0)
  const collected = phase > s.events.length
  const sbFolded = STREETS.slice(0, step).some(st => st.events.some(e => e.who === 'sb' && e.act === 'Fold'))
    || done.some(e => e.who === 'sb' && e.act === 'Fold')
  const potShown = collected ? s.pot : potBefore(step)

  // telestrator ring around the newest board card(s), sized from the card grid so it stays centered
  const STEP = CARD + GAP
  const ringCenter = s.board === 3 ? -STEP : (s.board - 1 - 2) * STEP
  const rx = s.board === 3 ? STEP * 1.5 + 8 : CARD / 2 + 9, ry = CARD * 0.7 + 9

  return (
    <div ref={ref} className="panel" role="img" aria-label="Example hand review: an animated table plays a 2/5 hand street by street, with each player's bets going into the pot.">
      <div className="panel-bar">
        <span className="flex items-center gap-2">
          <motion.span className="h-1.5 w-1.5 rounded-full bg-coral" animate={{ opacity: [1, 0.25, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} />
          Your hand review
        </span>
        <span className="normal-case tracking-normal">2/5 · example hand</span>
      </div>

      {/* "Video" — mini table: villain on top, SB on the left, hero at the bottom; bets slide into the pot */}
      <div className="relative aspect-video overflow-hidden bg-paper-3">
        <div className="absolute inset-[10%_6%] rounded-[999px] border border-teal/20 bg-[radial-gradient(ellipse_at_center,rgba(95,208,187,0.10),transparent_70%)]" />

        <Seat who="villain" label="Villain · BB" stack={stackOf('villain')} cards={VILLAIN_CARDS} faceUp={!!s.showdown && collected}
          action={collected ? null : lastAct('villain')} top />
        <Seat who="hero" label="Hero · BTN" stack={stackOf('hero')} cards={HERO_CARDS} faceUp
          action={collected ? null : lastAct('hero')} />
        <Seat who="sb" label="Player · SB" stack={stackOf('sb')} cards={SB_CARDS} faceUp={false} side
          folded={sbFolded} action={collected || (sbFolded && !done.some(e => e.who === 'sb' && e.act === 'Fold')) ? null : lastAct('sb')} />

        {/* pot + board */}
        {/* pot sits right of the board so no seat's bet ever covers it */}
        <div className="absolute left-[81%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
          Pot
          <motion.div key={potShown} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-[13px] font-semibold text-ink">${potShown}</motion.div>
        </div>
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2" style={{ gap: GAP }}>
          {BOARD.map((c, i) => <FlipCard key={c} card={c} show={i < s.board} delay={i < 3 ? i * 0.1 : 0} />)}
        </div>

        {/* bets for this street: appear in front of the seat, then slide into the pot */}
        <div key={`bets-${step}-${inView}`}>
          {['hero', 'sb', 'villain'].map(who => {
            const inFront = done.filter(e => e.who === who).reduce((t, e) => t + e.amt, 0)
            return inFront > 0 && <Bet key={who} amt={inFront} from={who} sweep={sweep} />
          })}
        </div>

        {s.board > 0 && (
          <svg key={`ring-${step}`} className="pointer-events-none absolute left-1/2 top-1/2"
            width={rx * 2 + 8} height={ry * 2 + 8}
            style={{ transform: `translate(calc(-50% + ${ringCenter}px), -50%)` }}>
            <motion.ellipse cx={rx + 4} cy={ry + 4} rx={rx} ry={ry} fill="none" stroke="#1f7a4f" strokeWidth="2" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ duration: 0.9, delay: 0.4, ease }} />
          </svg>
        )}

        <span className="absolute bottom-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white shadow-lg">
          <Play size={14} className="ml-0.5" fill="currentColor" />
        </span>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-rule">
          <motion.div className="grad-line h-full" animate={{ width: `${((step + 1) / STREETS.length) * 100}%` }} transition={{ duration: STEP_MS[step] / 1000 - 0.2, ease: 'linear' }} />
        </div>
      </div>

      {/* what's happening this street, like a caption under the video */}
      <div className="flex h-9 items-center border-b border-rule px-4">
        <AnimatePresence mode="wait">
          <motion.p key={s.note} className="font-mono text-[12px] text-ink-2"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
            <span className="text-teal">{s.name}</span> · {s.note}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="divide-y divide-rule">
        {STREETS.map((c, i) => (
          <div key={c.name} className="relative flex items-center gap-3 px-4 py-2.5 text-sm">
            {i === step && <motion.div layoutId="chapterHL" className="absolute inset-0 bg-teal/[0.06]" transition={{ duration: 0.4, ease }} />}
            <span className={`dot relative transition-colors ${i <= step ? 'bg-teal' : 'bg-rule'}`} />
            <span className={`relative transition-colors ${i === step ? 'text-ink' : 'text-ink-3'}`}>{c.name}</span>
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
    <div ref={ref} className="panel" role="img" aria-label="Example coaching booking: picking a session time, then a personal study roadmap.">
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

// only: 'coaching' | 'reviews' to render just one row (the home page places them apart).
export default function Features({ only }) {
  const cheapest = PACKS[0]
  return (
    <>
      {only !== 'reviews' && <FeatureRow
        id="coaching"
        eyebrow="1-on-1 coaching"
        title={<>Want to move faster?<br />Work directly with me.</>}
        body="Private sessions built around your game, your leaks and your goals. We start with a fundamental baseline strategy, so you understand the most common spots you'll face. Then we get more specific: diving into your live play sessions and more."
        quote={{
          label: 'My philosophy',
          // Quincy's own words, from the About page
          text: 'Poker mastery comes from understanding the why behind every decision. GTO fundamentals, combined with practical, exploitative adjustments based on real opponents.',
        }}
        bullets={[
          ['Hand history review.', 'Deep dives into your sessions — the real leaks, not just the obvious ones.'],
          ['Study and prepared materials.', 'Materials I prepare for you, plus study materials to work through between sessions.'],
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
      />}

      {only !== 'coaching' && <FeatureRow
        id="reviews"
        flip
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
      />}
    </>
  )
}
