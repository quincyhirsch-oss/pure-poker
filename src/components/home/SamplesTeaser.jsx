import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal, { RevealGroup, RevealItem } from '../Reveal'
import VideoSample from '../VideoSample'
import { SAMPLES } from '../../data/reviews'

// attached: sits directly under the hand-reviews section (no divider, less space above).
export default function SamplesTeaser({ attached = false }) {
  return (
    <section id="samples" className={`scroll-mt-24 ${attached ? 'pt-2 pb-16 md:pb-20' : 'border-t border-rule/60 py-16 md:py-20'}`}>
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow-muted mb-4">Sample reviews</p>
            <h2 className="h-section">See how I break down a hand.</h2>
            <p className="lede mt-5">Real excerpts from past coaching sessions — exactly what you get back when you send me your hands.</p>
          </div>
          <Link to="/reviews#samples" className="btn-ghost">All samples <ArrowRight size={15} /></Link>
        </Reveal>
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {SAMPLES.slice(0, 3).map((s, i) => (
            <RevealItem key={i}><VideoSample sample={s} index={i} /></RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
