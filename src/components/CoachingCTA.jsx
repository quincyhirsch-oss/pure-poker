import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { CALENDLY } from './Navbar'

// Closing call-to-action at the bottom of the home page.
export default function CoachingCTA() {
  return (
    <section className="border-t border-rule/60 py-20 md:py-24">
      <Reveal className="wrap text-center">
        <p className="eyebrow mb-6">Pure Poker</p>
        <h2 className="h-display mx-auto max-w-3xl">Play the best poker of your life.</h2>
        <p className="lede mx-auto mt-6 max-w-xl">
          Book a live session or send me your hands for a video review — start wherever fits your game.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book coaching <ArrowRight size={15} />
          </a>
          <Link to="/reviews" className="btn-ghost">Get a hand review</Link>
        </div>
      </Reveal>
    </section>
  )
}
