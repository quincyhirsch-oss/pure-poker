import PageTransition from '../components/PageTransition'
import LightHero from '../components/home/LightHero'
import Features from '../components/home/Features'
import ValueCalculator from '../components/ValueCalculator'
import SamplesTeaser from '../components/home/SamplesTeaser'
import ResultsSection from '../components/home/ResultsSection'
import Testimonials from '../components/Testimonials'
import CoachingCTA from '../components/CoachingCTA'

export default function Home() {
  return (
    <PageTransition>
      <LightHero />
      <Features />
      <ValueCalculator />
      <SamplesTeaser />
      <ResultsSection />
      <Testimonials />
      <CoachingCTA />
    </PageTransition>
  )
}
