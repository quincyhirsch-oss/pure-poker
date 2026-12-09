import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import DealtHand from '../components/fx/DealtHand'
import ChipStat from '../components/fx/ChipStat'
import Spotlight from '../components/fx/Spotlight'
import ScrollLitText from '../components/fx/ScrollLitText'
import ShineCard from '../components/fx/ShineCard'
import Magnetic from '../components/fx/Magnetic'
import ResultsGraph from '../components/ResultsGraph'
import VideoSample from '../components/VideoSample'
import { stats, testimonials } from '../data/curriculum'
import { quincyGraphData } from '../data/graphData'

// Effects lab: every candidate effect on real site content, so Quincy can pick what goes on the site.
// Not linked from the nav. Remove this page (and its route) once the picks are made.
function Demo({ n, title, how, children }) {
  return (
    <section className="py-16 border-b border-rule/60">
      <div className="flex items-baseline gap-4 mb-2">
        <span className="font-mono text-[13px] text-teal">{String(n).padStart(2, '0')}</span>
        <h2 className="text-[26px] font-bold tracking-[-0.03em]">{title}</h2>
      </div>
      <p className="text-ink-3 text-[15px] mb-8 ml-[38px]">{how}</p>
      {children}
    </section>
  )
}

export default function Lab() {
  const [deal, setDeal] = useState(0)
  return (
    <div className="wrap pt-36 pb-24">
      <p className="eyebrow mb-4">Effects lab</p>
      <h1 className="h-section max-w-3xl">Pick the effects you like.</h1>
      <p className="lede mt-4 max-w-2xl">Seven effects on your real content. Move your mouse, hover and scroll. Tell me the numbers you want and where.</p>

      <Demo n={1} title="Dealt hero hand" how="Cards fly in from the deck, flip face-up, and the hand tilts toward your mouse. Hover a card to lift it.">
        <div className="card relative">
          <DealtHand cards={['As', 'Kh', 'Qd', 'Jc', 'Ts']} fanned replayKey={deal} />
          <button onClick={() => setDeal(d => d + 1)} className="chip absolute right-4 top-4 !py-1.5 !px-3 text-xs">
            <RotateCcw size={13} /> Deal again
          </button>
        </div>
      </Demo>

      <Demo n={2} title="Chip-stack stats" how="Numbers count up while a chip stack drops in. Starts when the row scrolls into view.">
        <div className="grid md:grid-cols-3 gap-4">
          {stats.map(s => <ChipStat key={s.label} value={s.value} label={s.label} />)}
        </div>
      </Demo>

      <Demo n={3} title="Spotlight cursor" how="A soft lamp follows your mouse and shows a faint felt texture underneath. Move your mouse over the box.">
        <Spotlight className="px-8 md:px-14 py-20">
          <h3 className="h-display">Stop guessing.<br /><span className="grad-text">Start knowing why.</span></h3>
          <p className="lede mt-6 max-w-xl">Private 1-on-1 coaching and async video hand reviews.</p>
        </Spotlight>
      </Demo>

      <Demo n={4} title="Scroll-lit headline" how="Each word lights up in your gradient as you scroll past it. Scroll slowly through this section.">
        <div className="py-10">
          <ScrollLitText
            className="text-[clamp(30px,4vw,48px)] font-bold leading-[1.15] tracking-[-0.035em] max-w-4xl"
            text="Private 1-on-1 coaching and async video hand reviews from a high-stakes pro — a clear, structured path to turning poker into real, sustainable income."
          />
        </div>
      </Demo>

      <Demo n={5} title="Hover cards with shine" how="Cards tilt toward your mouse with a foil-like light sweep. Shown on your testimonials.">
        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map(t => (
            <ShineCard key={t.name} className="card p-7">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-ink-3">{t.stakes}</p>
              <p className="mt-3 text-[28px] font-bold tracking-[-0.03em] grad-text">{t.result}</p>
              {t.resultSub && <p className="text-ink-3 text-sm mt-1">{t.resultSub}</p>}
              <p className="mt-5 text-ink-2 text-[15px] line-clamp-3">“{t.quote}”</p>
              <p className="mt-4 text-sm font-semibold">{t.name}</p>
            </ShineCard>
          ))}
        </div>
      </Demo>

      <Demo n={6} title="Magnetic buttons" how="Buttons pull toward your cursor as it gets close. Move your mouse near them without clicking.">
        <div className="card py-16 flex flex-wrap items-center justify-center gap-10">
          <Magnetic>
            <a href="https://calendly.com/purepoker" target="_blank" rel="noreferrer" className="btn-primary !px-7 !py-3.5 text-[15px]">
              Book coaching <ArrowRight size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="/reviews" className="btn-ghost !px-7 !py-3.5 text-[15px]">Get a hand review</a>
          </Magnetic>
        </div>
      </Demo>

      <Demo n={8} title="Hand on each review sample" how="Each sample video shows the hand it covers, dealt in as 4-color cards. Example suits below, not the real hand.">
        <div className="max-w-md">
          <VideoSample index={0} sample={{
            title: 'A5s UTG on an A-K-Q flop', description: '1/3 · 3-way · $55 into $50 (110% pot)', length: '1:47',
            hand: { heroLabel: 'Hero (UTG)', hero: ['Ah', '5h'], board: ['Ad', 'Ks', 'Qs'] },
          }} />
        </div>
      </Demo>

      <Demo n={7} title="Live results graph" how="Your real winnings graph draws itself when it scrolls into view. It's on About today and could move to the home page.">
        <ResultsGraph
          data={quincyGraphData}
          graphId="lab-quincy"
          sublabel="Verified Results · Oct 2022 – Present"
          label="$233,000+ lifetime profit — Oct 2022 to present"
          yStep={50000}
          xTicks={[
            { value: 3, label: "Jan '23" },
            { value: 15, label: "Jan '24" },
            { value: 27, label: "Jan '25" },
            { value: 39, label: "Jan '26" },
          ]}
        />
      </Demo>
    </div>
  )
}
