import { TrendingUp, Award, Users, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
import { quincyGraphData } from '../data/graphData'

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-20">

        <PageHeader eyebrow="The coach" title={<>Quincy<br />Hirsch</>} />

        <div className="wrap">

          {/* Stats */}
          <RevealGroup className="grid grid-cols-3 gap-3 mb-16 max-w-xl">
            {[
              { value: '$150+/hr', label: 'Hourly Rate' },
              { value: '$233K+',  label: 'Lifetime Profit' },
              { value: '4 Years', label: '$0.25/$0.50 → $15/$30' },
            ].map(({ value, label }) => (
              <RevealItem key={label}>
                <div className="rounded-xl border border-rule p-5">
                  <div className="text-2xl font-bold text-ink tracking-tight mb-1">{value}</div>
                  <div className="text-sm text-ink-2">{label}</div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Results graph */}
          <Reveal className="mb-16">
            <ResultsGraph
              data={quincyGraphData}
              graphId="quincy"
              sublabel="Verified Results · Oct 2022 – Present"
              label="$233,000+ lifetime profit — Oct 2022 to present"
              yStep={50000}
              xTicks={[
                { value: 3,  label: "Jan '23" },
                { value: 15, label: "Jan '24" },
                { value: 27, label: "Jan '25" },
                { value: 39, label: "Jan '26" },
              ]}
            />
          </Reveal>

          {/* Intro pull quote */}
          <Reveal className="mb-20">
            <div className="border-l-2 border-teal/50 pl-6 max-w-2xl">
              <p className="text-ink text-lg leading-relaxed">
                Professional poker player with 4 years of focused, rigorous study and play.
                Started grinding small stakes with friends ($0.10/$0.25) and rapidly climbed
                to the highest online stakes ($5/$10 up to $15/$30) through disciplined study and
                systematic improvement.
              </p>
            </div>
          </Reveal>

          {/* Journey + Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 border-t border-rule pt-16">
            <Reveal>
              <h2 className="text-xl font-bold tracking-tight mb-5 text-ink">My Journey</h2>
              <div className="flex flex-col gap-4 text-ink-2 text-[15px] leading-relaxed">
                <p>
                  I grew up playing poker casually, but it wasn't until college that I really
                  fell in love with the game. I started out grinding small home games — mostly
                  10¢/25¢ and 25¢/50¢ online — and quickly became obsessed with improving.
                </p>
                <p>
                  Four years later, I've climbed all the way to $15/$30, earning over $230,000
                  and averaging around $150 an hour — all from poker.
                </p>
                <p>
                  My coaching approach blends strong theoretical fundamentals with practical,
                  exploitative strategy — real-time decision-making, reading opponents, staying
                  emotionally grounded.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-xl font-bold tracking-tight mb-5 text-ink">Teaching Philosophy</h2>
              <div className="flex flex-col gap-4 text-ink-2 text-[15px] leading-relaxed">
                <p>
                  I don't teach theory in a vacuum. Every module in Pure Poker's Blueprint is
                  battle-tested — it's what I've used to climb from friend games to high stakes.
                </p>
                <p>
                  Poker mastery comes from understanding the{' '}
                  <span className="text-ink font-semibold italic">why</span> behind every decision.
                  GTO fundamentals combined with practical, exploitative adjustments based on
                  real opponents.
                </p>
                <p>
                  This isn't one-size-fits-all — it's a system designed to help you become
                  the player you want to be.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Differentiators */}
          <Reveal className="mb-6">
            <h2 className="text-xl font-bold tracking-tight text-ink">What sets this apart</h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: BookOpen,   title: 'Theory Meets Practice',  desc: 'Every concept grounded in GTO theory, immediately applied to real hands and real opponents.' },
              { icon: TrendingUp, title: 'Proven at High Stakes',   desc: "This isn't recycled content. It's the exact system used to climb from micro to mid-high stakes." },
              { icon: Award,      title: 'Solver-Informed',         desc: 'Board textures and ranges built from solver outputs — not guesswork or old-school heuristics.' },
              { icon: Users,      title: 'Personalized Coaching',   desc: 'Private sessions tailored to your specific leaks, stakes, and goals.' },
            ].map(({ icon: Icon, title, desc }) => (
              <RevealItem key={title}>
                <motion.div
                  whileHover={{ borderColor: 'rgba(255,255,255,0.12)' }}
                  className="flex items-start gap-4 rounded-xl border border-rule p-5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg border border-rule flex items-center justify-center shrink-0">
                    <Icon size={13} className="text-teal" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink text-sm mb-1.5">{title}</div>
                    <div className="text-sm text-ink-2 leading-relaxed">{desc}</div>
                  </div>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </PageTransition>
  )
}
