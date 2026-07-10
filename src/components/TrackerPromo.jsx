import { Link } from 'react-router-dom'
import { ArrowRight, BarChart2, ClipboardList, Clock, Brain } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from './Reveal'

const features = [
  { Icon: ClipboardList, label: 'Session log',   desc: 'Every session — buy-in, cash-out, hours, stakes. Auto-computes $/hr, BB/100, and win rate.' },
  { Icon: BarChart2,     label: 'Live dashboard', desc: 'Cumulative profit graph, live vs online, results by stakes, and your prep-to-performance correlation.' },
  { Icon: Clock,         label: 'Hours ladder',  desc: 'A weekly volume goal that climbs one hour at a time — build the grind without burning out.' },
  { Icon: Brain,         label: 'Mental journal', desc: 'Log tilt and emotion in the moment, trace it to the belief underneath, and reframe it.' },
]

export default function TrackerPromo() {
  return (
    <section className="py-28 relative overflow-hidden border-t border-white/[0.04]">
      <div className="absolute right-1/2 top-10 translate-x-1/2 w-[680px] h-[360px] bg-blue-700/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <Reveal className="mb-12 max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-4">Free Tool</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95] mb-5">
            Track every session.<br /><span className="text-white/50">Free, forever.</span>
          </h2>
          <p className="text-gray-300 text-base leading-relaxed">
            The same results tracker I give my private students — sessions, rakeback, volume goals,
            and a mental-game journal in one place. No sign-up, no spreadsheet. Your data stays in your browser.
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {features.map(({ Icon, label, desc }) => (
            <RevealItem key={label}>
              <div className="flex flex-col border border-white/[0.07] p-5 h-full">
                <div className="w-8 h-8 border border-white/10 flex items-center justify-center mb-4">
                  <Icon size={14} className="text-blue-400" />
                </div>
                <div className="font-bold text-white text-sm mb-1.5">{label}</div>
                <div className="text-sm text-gray-400 leading-relaxed">{desc}</div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <Link
            to="/tracker"
            className="group inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 text-[12px] tracking-widest uppercase transition-colors"
          >
            Open the free tracker
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
