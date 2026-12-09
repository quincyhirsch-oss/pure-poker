import { testimonials } from '../data/curriculum'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
import { TestimonialCard } from '../components/Testimonials'
import { lorenzographData } from '../data/graphData'
import ChipStat from '../components/fx/ChipStat'

export default function TestimonialsPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-20">
        <PageHeader
          eyebrow="Results"
          title={<>Real players.<br /><span className="text-ink-3">Real results.</span></>}
          lede="Real students, in their own words."
        />

        <div className="wrap max-w-4xl">
          {/* headline student results (from the testimonials data) */}
          <div className="grid gap-3 sm:grid-cols-2 mb-6">
            {testimonials.map(t => (
              <ChipStat key={t.name} value={t.result.split(' ')[0]} label={`${t.name} · ${t.result.split(' ').slice(1).join(' ')}`} chips={6} delay={0.3} />
            ))}
          </div>
          <RevealGroup className="flex flex-col gap-4">
            {testimonials.map(t => (
              <RevealItem key={t.name || t.quote.slice(0, 20)}>
                <TestimonialCard t={t}>
                  {t.name === 'Lorenzo Peters' && lorenzographData.length > 0 && (
                    <div className="mt-8">
                      <ResultsGraph
                        data={lorenzographData}
                        graphId="lorenzo"
                        sublabel="Student Results · Games to Profit"
                        label="Lorenzo Peters — verified tracker data"
                        yStep={10000}
                        xTicks={[
                          { value: 200, label: '200' },
                          { value: 400, label: '400' },
                          { value: 600, label: '600' },
                          { value: 800, label: '800' },
                        ]}
                      />
                    </div>
                  )}
                </TestimonialCard>
              </RevealItem>
            ))}

            <RevealItem>
              <p className="text-[13px] text-ink-3">Individual results vary. These are real students’ results, not typical or guaranteed outcomes.</p>
            </RevealItem>

            <RevealItem>
              <div className="rounded-[14px] border border-dashed border-rule p-12 text-center">
                <p className="text-ink-3 text-sm">More testimonials coming soon.</p>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </PageTransition>
  )
}
