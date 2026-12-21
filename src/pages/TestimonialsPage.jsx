import { testimonials } from '../data/curriculum'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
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

// Splits a long quote into short paragraphs (every 3 sentences) so it reads easily. Words are unchanged.
function paragraphs(text) {
  const sentences = text.match(/[^.!?…]+[.!?…]+["”]?\s*|[^.!?…]+$/g) || [text]
  const out = []
  for (let i = 0; i < sentences.length; i += 3) out.push(sentences.slice(i, i + 3).join('').trim())
  return out
}

// One student = one clearly bordered block: who + result up top, their headline line, then the full story.
function StudentStory({ t, children }) {
  const initials = t.name.split(' ').map(n => n[0]).join('')
  return (
    <article className="overflow-hidden rounded-[18px] border border-ink/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_60px_-34px_rgba(0,0,0,.28)]">
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-rule bg-paper/60 px-7 py-5 md:px-10">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">{initials}</span>
          <div>
            <p className="text-[17px] font-semibold text-ink">{t.name}</p>
            <p className="mt-0.5 text-[15px] font-semibold text-teal">{t.stakes}</p>
          </div>
        </div>
        <div className="rounded-full border border-teal/25 bg-teal/[0.07] px-4 py-2 text-right">
          <p className="text-[15px] font-semibold text-teal">{t.result}</p>
        </div>
      </header>

      <div className="px-7 py-8 md:px-10 md:py-10">
        <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        {t.highlight && (
          <p className="max-w-3xl text-[clamp(24px,2.6vw,32px)] font-semibold leading-[1.2] tracking-[-0.025em] text-ink">“{t.highlight}”</p>
        )}
        <div className="max-w-3xl space-y-4 border-l-2 border-teal/40 pl-5 text-[16.5px] leading-[1.75] text-ink-2">
          {paragraphs(t.quote).map((para, i) => <p key={i}>{i === 0 ? '“' : ''}{para}{i === paragraphs(t.quote).length - 1 ? '”' : ''}</p>)}
        </div>
        </div>
        {t.resultSub && <p className="mt-5 text-[13px] text-ink-3">{t.result} · {t.resultSub}</p>}
        {children}
      </div>
    </article>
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

          <RevealGroup className="flex flex-col gap-10">
            {testimonials.map(t => (
              <RevealItem key={t.name || t.quote.slice(0, 20)}>
                <StudentStory t={t}>
                  {t.name === 'Lorenzo Peters' && lorenzographData.length > 0 && <LorenzoOriginal />}
                  {t.name === 'Lorenzo Peters' && <LorenzoRecent />}
                </StudentStory>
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
