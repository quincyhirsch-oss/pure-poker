import { motion } from 'framer-motion'
import { testimonials } from '../data/curriculum'
import PageTransition from '../components/PageTransition'
import InfiniteGrid from '../components/InfiniteGrid'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import ResultsGraph from '../components/ResultsGraph'
import { lorenzographData } from '../data/graphData'

export default function TestimonialsPage() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-20">

        {/* Page header */}
        <div className="relative pt-32 pb-20 border-b border-white/[0.05] overflow-hidden">
          <InfiniteGrid />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-6 z-10">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-4">Results</p>
              <h1 className="text-5xl md:text-7xl font-black tracking-[-0.03em] leading-[0.9] mb-5 text-white">
                Real players.<br />
                <span className="text-white/50">Real results.</span>
              </h1>
              <p className="text-gray-300 text-lg max-w-lg">
                These aren't cherry-picked success stories — they're the typical outcome
                of the system, applied consistently.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 pt-12">
          <RevealGroup className="flex flex-col gap-4">
            {testimonials.map(t => (
              <RevealItem key={t.name}>
                <motion.div
                  whileHover={{ borderColor: 'rgba(255,255,255,0.1)' }}
                  className="border border-white/[0.07] p-8 transition-colors"
                >
                  <div className="text-4xl text-blue-600/20 font-serif mb-6 leading-none">"</div>
                  <blockquote className="text-gray-200 text-base leading-relaxed mb-8">
                    {t.quote}
                  </blockquote>
                  {t.name === 'Lorenzo Peters' && lorenzographData.length > 0 && (
                    <div className="mb-6">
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

                  <div className="flex items-center justify-between pt-6 border-t border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-600/10 border border-blue-600/15 flex items-center justify-center font-bold text-xs text-blue-400">
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-white text-sm">{t.name}</div>
                        <div className="text-xs text-gray-400">{t.stakes}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-black text-white">{t.result}</div>
                      <div className="text-xs text-gray-400">after coaching</div>
                    </div>
                  </div>
                </motion.div>
              </RevealItem>
            ))}

            <RevealItem>
              <div className="border border-dashed border-white/[0.05] p-12 flex flex-col items-center justify-center text-center gap-2">
                <p className="text-gray-500 text-sm">More testimonials coming soon.</p>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </PageTransition>
  )
}
