import { motion } from 'framer-motion'
import { testimonials } from '../data/curriculum'
import Reveal from './Reveal'

export default function Testimonials() {
  return (
    <section className="py-32 relative border-t border-white/[0.04]">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-700/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-16">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-4">Results</p>
          <h2 className="text-5xl md:text-6xl font-black tracking-[-0.03em] leading-[0.92]">
            The system works.<br />
            <span className="text-gray-600">Here's the proof.</span>
          </h2>
        </Reveal>

        <div className="max-w-3xl">
          {testimonials.map((t) => (
            <Reveal key={t.name} delay={0.1}>
              <motion.div
                whileHover={{ borderColor: 'rgba(255,255,255,0.1)' }}
                className="border border-white/[0.06] p-8 bg-white/[0.008] transition-colors"
              >
                <div className="text-3xl text-blue-600/20 font-serif mb-6 leading-none">"</div>
                <blockquote className="text-gray-200 text-[15px] leading-relaxed mb-8">
                  {t.quote}
                </blockquote>
                <div className="flex items-center justify-between pt-6 border-t border-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-600/10 border border-blue-600/15 flex items-center justify-center font-bold text-xs text-blue-400">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-white text-sm">{t.name}</div>
                      <div className="text-[11px] text-gray-600">{t.stakes}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-black text-white">{t.result}</div>
                    <div className="text-[11px] text-gray-600">after coaching</div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
