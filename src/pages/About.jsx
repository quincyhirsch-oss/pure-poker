import { TrendingUp, Award, Users, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import InfiniteGrid from '../components/InfiniteGrid'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
import { quincyGraphData } from '../data/graphData'

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-20">

        {/* Page header */}
        <div className="relative pt-32 pb-20 border-b border-white/[0.05] overflow-hidden">
          <InfiniteGrid />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 pointer-events-none" />
          <div className="relative max-w-5xl mx-auto px-6 z-10">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-5">The Coach</p>
              <h1 className="text-7xl md:text-[96px] font-black tracking-[-0.04em] leading-[0.88] text-white">
                Quincy<br />Hirsch
              </h1>
            </Reveal>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-14">

          {/* Stats */}
          <RevealGroup className="grid grid-cols-3 gap-3 mb-16 max-w-xl">
            {[
              { value: '$150+/hr', label: 'Hourly Rate' },
              { value: '$160K+',  label: 'Lifetime Winnings' },
              { value: '3 Years', label: '$0.25/$0.50 → $10/$20' },
            ].map(({ value, label }) => (
              <RevealItem key={label}>
                <div className="border border-white/[0.08] p-5">
                  <div className="text-2xl font-black text-white tracking-tight mb-1">{value}</div>
                  <div className="text-sm text-gray-400">{label}</div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Results graph */}
          <Reveal className="mb-16">
            <ResultsGraph
              data={quincyGraphData}
              graphId="quincy"
              sublabel="Verified Results · Oct 2023 – Present"
              label="$163,000+ cumulative winnings — Oct 2023 to present"
              yStep={50000}
              xTicks={[
                { value: 3,  label: "Jan '24" },
                { value: 6,  label: "Apr '24" },
                { value: 9,  label: "Jul '24" },
                { value: 12, label: "Oct '24" },
                { value: 15, label: "Jan '25" },
                { value: 18, label: "Apr '25" },
              ]}
            />
          </Reveal>

          {/* Intro pull quote */}
          <Reveal className="mb-20">
            <div className="border-l-2 border-blue-600/50 pl-6 max-w-2xl">
              <p className="text-white text-lg leading-relaxed">
                Professional poker player with 3 years of focused, rigorous study and play.
                Started grinding small stakes with friends ($0.10/$0.25) and rapidly climbed
                to the highest online stakes ($5/$10, $10/$20) through disciplined study and
                systematic improvement.
              </p>
            </div>
          </Reveal>

          {/* Journey + Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 border-t border-white/[0.06] pt-16">
            <Reveal>
              <h2 className="text-xl font-black tracking-tight mb-5 text-white">My Journey</h2>
              <div className="flex flex-col gap-4 text-gray-300 text-[15px] leading-relaxed">
                <p>
                  I grew up playing poker casually, but it wasn't until college that I really
                  fell in love with the game. I started out grinding small home games — mostly
                  10¢/25¢ and 25¢/50¢ online — and quickly became obsessed with improving.
                </p>
                <p>
                  Three years later, I've climbed all the way to $10/$20, earning over $160,000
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
              <h2 className="text-xl font-black tracking-tight mb-5 text-white">Teaching Philosophy</h2>
              <div className="flex flex-col gap-4 text-gray-300 text-[15px] leading-relaxed">
                <p>
                  I don't teach theory in a vacuum. Every module in Pure Poker's Blueprint is
                  battle-tested — it's what I've used to climb from friend games to high stakes.
                </p>
                <p>
                  Poker mastery comes from understanding the{' '}
                  <span className="text-white font-semibold italic">why</span> behind every decision.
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
            <h2 className="text-xl font-black tracking-tight text-white">What sets this apart</h2>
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
                  className="flex items-start gap-4 border border-white/[0.07] p-5 transition-colors"
                >
                  <div className="w-8 h-8 border border-white/10 flex items-center justify-center shrink-0">
                    <Icon size={13} className="text-blue-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm mb-1.5">{title}</div>
                    <div className="text-sm text-gray-400 leading-relaxed">{desc}</div>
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
