import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { testimonials } from '../data/curriculum'
import Reveal from './Reveal'
import LorenzoRecent from './LorenzoRecent'

export function TestimonialCard({ t, children }) {
  const name = t.name || 'Coaching student'
  const initials = t.name ? t.name.split(' ').map(n => n[0]).join('') : 'CS'
  return (
    <div className="card flex h-full flex-col p-7 md:p-9">
      <p className="mb-5 self-start rounded-full border border-teal/25 bg-teal/[0.07] px-3.5 py-1.5 text-[15px] font-semibold text-teal">{t.stakes}</p>
      <blockquote className="text-[17px] leading-[1.7] text-ink-2">“{t.quote}”</blockquote>
      {children}
      <div className="mt-auto pt-8" />
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        <div className="flex items-center gap-3">
          <span className="grad-line flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white">
            {initials}
          </span>
          <span className="text-sm font-semibold text-ink">{name}</span>
        </div>
        <div className="text-right">
          <div className="grad-text text-xl font-bold tracking-[-0.02em]">{t.result}</div>
          <div className="text-xs text-ink-3">{t.resultSub || 'after coaching'}</div>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="results" className="scroll-mt-24 border-t border-rule/60 py-16 md:py-20">
      <div className="wrap">
        <Reveal className="mb-12 max-w-2xl">
          <p className="eyebrow-muted mb-4">Results</p>
          <h2 className="h-section">The system works.<br /><span className="text-ink-3">Here's the proof.</span></h2>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2 items-stretch">
          {testimonials.map((t, i) => (
            <Reveal key={t.name || t.quote.slice(0, 20)} delay={i * 0.1} className="h-full"><TestimonialCard t={t} /></Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="card mt-6 p-6 md:p-8">
          <LorenzoRecent compact />
        </Reveal>
        <p className="mt-6 text-[13px] text-ink-3">Individual results vary. These are real students’ results, not typical or guaranteed outcomes.</p>
        <Reveal delay={0.15} className="mt-8">
          <Link to="/testimonials" className="btn-ghost">See student graphs <ArrowRight size={15} /></Link>
        </Reveal>
      </div>
    </section>
  )
}
