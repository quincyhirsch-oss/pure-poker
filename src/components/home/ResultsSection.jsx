import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../Reveal'
import ResultsGraph from '../ResultsGraph'
import { quincyGraphData, quincyDateLabel } from '../../data/graphData'

// Home-page copy of Quincy's lifetime results graph (draws itself on scroll). Same data as About.
export default function ResultsSection() {
  return (
    <section className="border-t border-rule/60 py-24 md:py-28">
      <div className="wrap">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow-muted mb-4">My results</p>
          <h2 className="h-section">Four years of tracked results.</h2>
          <p className="lede mt-4">From $0.10/$0.25 to $50/$100, every session logged.</p>
        </Reveal>
        <Reveal>
          <ResultsGraph
            data={quincyGraphData}
            formatX={quincyDateLabel}
            graphId="home-quincy"
            sublabel="Verified Results · Oct 2022 – Present"
            label="$234,000+ lifetime profit — Oct 2022 to present"
            yStep={50000}
            xTicks={[
              { value: 3, label: "Jan '23" },
              { value: 15, label: "Jan '24" },
              { value: 27, label: "Jan '25" },
              { value: 39, label: "Jan '26" },
            ]}
          />
        </Reveal>
        <p className="mt-4 text-[13px] text-ink-3">My personal results. They show what I've done, not what any student will earn.</p>
        <Reveal delay={0.1} className="mt-8">
          <Link to="/about" className="btn-ghost">More about me <ArrowRight size={15} /></Link>
        </Reveal>
      </div>
    </section>
  )
}
