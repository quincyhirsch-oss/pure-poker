import PageTransition from '../components/PageTransition'
import LightHero from '../components/home/LightHero'
import Features from '../components/home/Features'
import ValueCalculator from '../components/ValueCalculator'
import SamplesTeaser from '../components/home/SamplesTeaser'
import Testimonials from '../components/Testimonials'
import CoachingCTA from '../components/CoachingCTA'

// Order (2026-12-21): hook → main offer → proof → why it's worth it → second offer + its
// samples → final ask. Quincy's results graph lives in the hero only (no second copy).
// Background: soft glow (every page) + section bands (home only), picked 2026-12-21.
export default function Home() {
  return (
    <PageTransition bands>
      <LightHero />
      <Features only="coaching" />
      <Testimonials />
      <ValueCalculator />
      <Features only="reviews" />
      <SamplesTeaser attached />
      <CoachingCTA />
    </PageTransition>
  )
}
