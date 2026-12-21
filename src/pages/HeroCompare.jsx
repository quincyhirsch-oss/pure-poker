import PageTransition from '../components/PageTransition'
import LightHero, { LightHeroOld } from '../components/home/LightHero'

// MOCK (2026-12-21): old vs new home hero, one above the other at full width. Remove after Quincy picks.
function Label({ letter, text }) {
  return (
    <div className="wrap relative z-10 pt-24 -mb-20">
      <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white">{letter} · {text}</span>
    </div>
  )
}

export default function HeroCompare() {
  return (
    <PageTransition>
      <Label letter="Old" text="graph in a card on the right" />
      <LightHeroOld />
      <div className="border-t-4 border-dashed border-ink/20" />
      <Label letter="New" text="graph blended into the background" />
      <LightHero />
    </PageTransition>
  )
}
