import { TrendingUp, Award, Users, BookOpen, Sprout, Mountain, Compass, Swords, Lightbulb, Target } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
import { quincyGraphData, quincyDateLabel } from '../data/graphData'
import ChipStat from '../components/fx/ChipStat'
import ShineCard from '../components/fx/ShineCard'

// Copy below is Quincy's own About text, split into bubbles for readability (2026-12-20).
const JOURNEY = [
  {
    icon: Sprout, step: '01', title: 'Where it started',
    body: "I grew up playing poker casually, but it wasn't until college that I really fell in love with the game. I started out grinding small home games — mostly 10¢/25¢ and 25¢/50¢ online — and quickly became obsessed with improving.",
  },
  {
    icon: Mountain, step: '02', title: 'The climb',
    body: "Four years later, I've climbed all the way to $50/$100, earning over $230,000 and averaging around $150 an hour — all from poker.",
  },
  {
    icon: Compass, step: '03', title: 'How I coach',
    body: 'My coaching approach blends strong theoretical fundamentals with practical, exploitative strategy — real-time decision-making, reading opponents, staying emotionally grounded.',
  },
]

const PHILOSOPHY = [
  {
    icon: Swords, title: 'Battle-tested, not theory in a vacuum',
    body: "I don't teach theory in a vacuum. Every module in Pure Poker's Blueprint is battle-tested — it's what I've used to climb from friend games to high stakes.",
  },
  {
    icon: Lightbulb, title: 'Know the why',
    body: 'GTO fundamentals combined with practical, exploitative adjustments based on real opponents.',
  },
  {
    icon: Target, title: 'Built around you',
    body: "This isn't one-size-fits-all — it's a system designed to help you become the player you want to be.",
  },
]

const APART = [
  { icon: BookOpen, title: 'Theory Meets Practice', desc: 'Every concept grounded in GTO theory, immediately applied to real hands and real opponents.' },
  { icon: TrendingUp, title: 'Proven at High Stakes', desc: "This isn't recycled content. It's the exact system used to climb from micro to mid-high stakes." },
  { icon: Award, title: 'Solver-Informed', desc: 'Board textures and ranges built from solver outputs — not guesswork or old-school heuristics.' },
  { icon: Users, title: 'Personalized Coaching', desc: 'Private sessions tailored to your specific leaks, stakes, and goals.' },
]

function SectionTitle({ eyebrow, title }) {
  return (
    <Reveal className="mb-8">
      <p className="eyebrow-muted mb-3">{eyebrow}</p>
      <h2 className="h-section">{title}</h2>
    </Reveal>
  )
}

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-24">
        <PageHeader eyebrow="The coach" title={<>Quincy<br />Hirsch</>} />

        <div className="wrap">
          {/* Intro bubble + stats */}
          <div className="mb-14 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="card flex items-center p-7 md:p-9">
              <p className="text-[19px] leading-[1.65] text-ink md:text-[21px]">
                Professional poker player with 4 years of focused, rigorous study and play. Started grinding small
                stakes with friends <span className="whitespace-nowrap">($0.10/$0.25)</span> and rapidly climbed to the highest
                stakes <span className="whitespace-nowrap">($5/$10 up to $50/$100)</span> through disciplined study and systematic improvement.
              </p>
            </Reveal>
            <RevealGroup className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { value: '$150+/hr', label: 'Win rate incl. rakeback' },
                { value: '$234K+', label: 'Lifetime Profit' },
                { value: '4 Years', label: '$0.25/$0.50 → $50/$100' },
              ].map(({ value, label }) => (
                <RevealItem key={label}>
                  <ChipStat value={value} label={label} chips={6} className="h-full !p-5" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          {/* Results graph */}
          <Reveal className="mb-24">
            <ResultsGraph
              data={quincyGraphData}
              formatX={quincyDateLabel}
              graphId="quincy"
              sublabel="Verified results · Oct 2022 – present"
              label="$234,000+ lifetime profit — hover the line to see any day"
              yStep={50000}
              xTicks={[
                { value: 3, label: "Jan '23" },
                { value: 15, label: "Jan '24" },
                { value: 27, label: "Jan '25" },
                { value: 39, label: "Jan '26" },
              ]}
            />
          </Reveal>

          {/* My journey: three steps */}
          <section className="mb-24">
            <SectionTitle eyebrow="My journey" title={<>From home games<br /><span className="text-ink-3">to $50/$100.</span></>} />
            <RevealGroup className="relative grid gap-4 md:grid-cols-3">
              {/* connecting line between the steps (desktop) */}
              <div aria-hidden className="absolute left-[16%] right-[16%] top-[38px] hidden h-px bg-gradient-to-r from-teal/10 via-teal/40 to-teal/10 md:block" />
              {JOURNEY.map(({ icon: Icon, step, title, body }) => (
                <RevealItem key={step}>
                  <ShineCard max={5} className="card relative h-full p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-teal text-white shadow-[0_10px_24px_-10px_rgba(31,122,79,.7)]">
                        <Icon size={20} />
                      </span>
                      <span className="font-mono text-[12px] text-ink-3">{step}</span>
                    </div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-ink-2">{body}</p>
                  </ShineCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* Teaching philosophy: pull quote + three cards */}
          <section className="mb-24">
            <SectionTitle eyebrow="Teaching philosophy" title={<>How I teach.</>} />
            <Reveal className="mb-4 overflow-hidden rounded-[20px] bg-[#141414] p-8 text-white md:p-12">
              <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.14em] text-white/50">The core idea</p>
              <p className="max-w-3xl text-[clamp(26px,3.4vw,40px)] font-semibold leading-[1.15] tracking-[-0.03em]">
                “Poker mastery comes from understanding the <span className="text-[#6fd39f]">why</span> behind every decision.”
              </p>
            </Reveal>
            <RevealGroup className="grid gap-4 md:grid-cols-3">
              {PHILOSOPHY.map(({ icon: Icon, title, body }) => (
                <RevealItem key={title}>
                  <ShineCard max={5} className="card h-full p-7">
                    <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-teal/10 text-teal"><Icon size={19} /></span>
                    <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-ink-2">{body}</p>
                  </ShineCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* What sets this apart */}
          <section>
            <SectionTitle eyebrow="Why work with me" title="What sets this apart." />
            <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {APART.map(({ icon: Icon, title, desc }) => (
                <RevealItem key={title}>
                  <ShineCard max={6} className="card flex h-full items-start gap-4 p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal"><Icon size={19} /></span>
                    <div>
                      <div className="mb-1.5 text-[17px] font-semibold text-ink">{title}</div>
                      <div className="text-[15.5px] leading-[1.65] text-ink-2">{desc}</div>
                    </div>
                  </ShineCard>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>
        </div>
      </div>
    </PageTransition>
  )
}
