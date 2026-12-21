import { testimonials } from '../data/curriculum'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
import { TestimonialCard } from '../components/Testimonials'
import { lorenzographData, lorenzoXLabel } from '../data/graphData'
import ChipStat from '../components/fx/ChipStat'
import LorenzoRecent from '../components/LorenzoRecent'
import RollingNumber from '../components/fx/RollingNumber'

// Summary numbers worked out from Lorenzo's "Games to Profit" graph data.
const lorenzoLast = lorenzographData[lorenzographData.length - 1]
const LORENZO_STATS = [
  [lorenzoLast[0].toLocaleString('en-US'), 'games tracked'],
  ['$' + Math.round(lorenzoLast[1] / 100) / 10 + 'K', 'profit on this graph'],
  ['$' + Math.round(lorenzoLast[1] / lorenzoLast[0]), 'average per game'],
]

function LorenzoOriginal() {
  return (
    <div className="mt-8">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-teal">Lorenzo · cumulative winnings</p>
        <p className="text-[12px] text-ink-3">Hover the line to see any game</p>
      </div>
      <div className="mb-3 grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-rule bg-rule">
        {LORENZO_STATS.map(([v, l]) => (
          <div key={l} className="bg-paper-2 px-4 py-3.5">
            <p className="text-[22px] font-semibold tracking-[-0.02em] text-ink"><RollingNumber value={v} /></p>
            <p className="text-[12px] text-ink-3">{l}</p>
          </div>
        ))}
      </div>
      <ResultsGraph
        data={lorenzographData}
        formatX={lorenzoXLabel}
        milestones={[25000, 50000, 75000]}
        graphId="lorenzo"
        sublabel="Student results · cumulative winnings"
        label="Lorenzo Peters — from his tracker"
        yStep={25000}
        xTicks={[
          { value: 500, label: 'Game 500' },
          { value: 1000, label: 'Game 1,000' },
          { value: 1500, label: 'Game 1,500' },
        ]}
      />
    </div>
  )
}

export default function TestimonialsPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-24">
        <PageHeader
          eyebrow="Results"
          title={<>Real players.<br /><span className="text-ink-3">Real results.</span></>}
          lede="Real students, in their own words — and the graphs behind them."
        />

        {/* same `wrap` as the header, so everything shares one left edge */}
        <div className="wrap">
          <div className="mb-8 grid gap-3 sm:grid-cols-2">
            {testimonials.map(t => (
              <ChipStat key={t.name} value={t.result.split(' ')[0]} label={`${t.name} · ${t.result.split(' ').slice(1).join(' ')}`} chips={6} delay={0.3} />
            ))}
          </div>

          <RevealGroup className="flex flex-col gap-6">
            {testimonials.map(t => (
              <RevealItem key={t.name || t.quote.slice(0, 20)}>
                <TestimonialCard t={t}>
                  {t.name === 'Lorenzo Peters' && lorenzographData.length > 0 && <LorenzoOriginal />}
                  {t.name === 'Lorenzo Peters' && <LorenzoRecent />}
                </TestimonialCard>
              </RevealItem>
            ))}

            <RevealItem>
              <p className="text-[13px] text-ink-3">Individual results vary. These are real students’ results, not typical or guaranteed outcomes.</p>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </PageTransition>
  )
}
