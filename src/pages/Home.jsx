import PageTransition from '../components/PageTransition'
import ShaderHero from '../components/ShaderHero'
import TrackerPromo from '../components/TrackerPromo'
import ValueCalculator from '../components/ValueCalculator'
import Testimonials from '../components/Testimonials'
import CoachingCTA from '../components/CoachingCTA'

export default function Home() {
  return (
    <PageTransition>
      <ShaderHero />
      <TrackerPromo />
      <ValueCalculator />
      <Testimonials />
      <CoachingCTA />
    </PageTransition>
  )
}
