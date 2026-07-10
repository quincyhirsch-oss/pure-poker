import { Check, Calendar, MessageSquare, Video, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import InfiniteGrid from '../components/InfiniteGrid'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'

const packages = [
  {
    id: 'hourly',
    name: 'Hourly Session',
    price: 'TBD',
    per: 'per hour',
    description: 'Single session for targeted review of hands, spots, or concepts.',
    features: ['Hand history review', 'Spot-specific analysis', 'Q&A on any topic', 'Session recording'],
    cta: 'Book a Session',
    href: 'https://calendly.com/purepoker',
    featured: false,
  },
  {
    id: 'bundle',
    name: 'Coaching Bundle',
    price: 'TBD',
    per: 'package',
    description: 'Structured multi-session engagement with a full roadmap and accountability.',
    features: ['Everything in Hourly', 'Personalized improvement roadmap', 'Study assignments between sessions', 'Direct message access', 'Progress tracking'],
    cta: 'Apply for Bundle',
    href: 'https://calendly.com/purepoker',
    featured: true,
  },
  {
    id: 'bootcamp',
    name: 'Bootcamp',
    price: 'Coming Soon',
    per: '/month',
    description: 'Premium subscription — group webinars, 1-on-1 session, and Discord community.',
    features: ['Monthly group coaching webinar', '1 private session per month', 'Discord community access', 'Hand history channel', 'Co-coached with a high-stakes pro'],
    cta: 'Join Waitlist',
    featured: false,
    comingSoon: true,
  },
]

export default function Coaching() {
  return (
    <PageTransition>
      <div className="min-h-screen pb-20">

        {/* Page header */}
        <div className="relative pt-32 pb-20 border-b border-white/[0.05] overflow-hidden">
          <InfiniteGrid />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 pointer-events-none" />
          <div className="relative max-w-5xl mx-auto px-6 z-10">
            <Reveal>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-4">Coaching</p>
              <h1 className="text-5xl md:text-7xl font-black tracking-[-0.03em] leading-[0.9] mb-5 text-white">
                Work directly<br />
                <span className="text-white/50">with Quincy.</span>
              </h1>
              <p className="text-gray-300 text-lg max-w-lg">
                Private sessions tailored to your game, your leaks, and your goals.
                No templates. No recycled advice.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 pt-12">

          {/* Packages */}
          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-20">
            {packages.map((pkg) => (
              <RevealItem key={pkg.id}>
                <PackageCard pkg={pkg} />
              </RevealItem>
            ))}
          </RevealGroup>

          {/* How it works */}
          <Reveal className="mb-8">
            <h2 className="text-xl font-black tracking-tight text-white">How it works</h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { step: '01', icon: MessageSquare, label: 'Apply',    desc: 'Short form about your game and goals.' },
              { step: '02', icon: Calendar,      label: 'Schedule', desc: 'Book your first session at a time that works.' },
              { step: '03', icon: Video,         label: 'Session',  desc: 'Review hands, build your roadmap, get to work.' },
              { step: '04', icon: TrendingUp,    label: 'Improve',  desc: 'Apply the plan, track results, move up stakes.' },
            ].map(({ step, icon: Icon, label, desc }) => (
              <RevealItem key={step}>
                <div className="flex flex-col border border-white/[0.07] p-5">
                  <span className="text-[10px] font-black text-gray-600 mb-4">{step}</span>
                  <div className="w-8 h-8 border border-white/10 flex items-center justify-center mb-4">
                    <Icon size={13} className="text-blue-400" />
                  </div>
                  <div className="font-bold text-white text-sm mb-1.5">{label}</div>
                  <div className="text-sm text-gray-400 leading-relaxed">{desc}</div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </PageTransition>
  )
}

function PackageCard({ pkg }) {
  return (
    <motion.div
      whileHover={!pkg.comingSoon ? { borderColor: 'rgba(255,255,255,0.14)' } : {}}
      className={`relative flex flex-col border p-6 transition-colors h-full ${
        pkg.featured ? 'border-blue-600/35 bg-blue-600/[0.04]' : 'border-white/[0.07]'
      } ${pkg.comingSoon ? 'opacity-60' : ''}`}
    >
      {pkg.featured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
      )}
      {pkg.featured && (
        <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-blue-400 mb-4">Most Popular</span>
      )}

      <div className="mb-5">
        <h3 className="font-bold text-white mb-1.5">{pkg.name}</h3>
        <p className="text-sm text-gray-400 leading-relaxed">{pkg.description}</p>
      </div>

      <div className="mb-5">
        <span className="text-2xl font-black text-white">{pkg.price}</span>
        <span className="text-gray-500 text-sm ml-1">{pkg.per}</span>
      </div>

      <ul className="flex flex-col gap-2.5 mb-7 flex-1">
        {pkg.features.map(f => (
          <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
            <Check size={12} className="text-blue-500 shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>

      {pkg.href ? (
        <a
          href={pkg.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full font-bold py-3 text-[11px] tracking-widest uppercase transition-colors text-center block ${
            pkg.featured
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : 'border border-white/12 hover:border-white/20 text-white hover:bg-white/[0.02]'
          }`}
        >
          {pkg.cta}
        </a>
      ) : (
        <button
          disabled={pkg.comingSoon}
          className={`w-full font-bold py-3 text-[11px] tracking-widest uppercase transition-colors ${
            pkg.featured
              ? 'bg-blue-600 hover:bg-blue-500 text-white'
              : 'border border-white/12 hover:border-white/20 text-white hover:bg-white/[0.02]'
          }`}
        >
          {pkg.cta}
        </button>
      )}
    </motion.div>
  )
}
