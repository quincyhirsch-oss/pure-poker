import { ArrowRight, Check, Calendar, MessageSquare, Video, TrendingUp, Plus } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import { CONSULT } from '../components/Navbar'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import ShineCard from '../components/fx/ShineCard'

const packages = [
  {
    id: 'hourly',
    name: 'Hourly Session',
    price: '$150',
    per: 'per hour, billed by the minute',
    description: 'Targeted review of hands, spots, or concepts. Sessions run as long as you need.',
    features: ['Flexible session length', 'Hand history review', 'Spot-specific analysis', 'Q&A on any topic', 'Recording, transcript + notes after every session'],
    cta: 'Book a Session',
    href: 'https://calendly.com/purepoker',
    featured: false,
  },
  {
    id: 'bundle',
    name: 'Coaching Bundle',
    price: '$125',
    per: 'per hour · $1,250 for 10 hours',
    badge: 'Save $250',
    description: '10 hours of coaching, split into sessions however you like, with a full roadmap and accountability.',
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

        <PageHeader
          eyebrow="Coaching"
          title={<>Work directly<br /><span className="text-ink-3">with Quincy.</span></>}
          lede="Private sessions tailored to your game, your leaks, and your goals. No templates. No recycled advice."
        />

        <div className="wrap">

          {/* Free consult */}
          <Reveal className="mb-3">
            <div className="flex flex-col gap-5 rounded-[14px] bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-7">
              <div>
                <h2 className="text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">Not sure yet? Start with a free consult.</h2>
                <p className="mt-1.5 text-[15px] text-white/75">A 20–30 minute call to talk about your game and your goals. No commitment.</p>
              </div>
              <a href={CONSULT} target="_blank" rel="noopener noreferrer" className="btn shrink-0 self-start bg-white text-ink hover:bg-paper-3 sm:self-auto">
                Book a free consult <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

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
            <h2 className="text-xl font-bold tracking-tight text-ink">How it works</h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { step: '01', icon: MessageSquare, label: 'Free consult', desc: 'A 20–30 minute call about your game and goals.' },
              { step: '02', icon: Calendar,      label: 'Schedule', desc: 'Book your first session at a time that works.' },
              { step: '03', icon: Video,         label: 'Session',  desc: 'Review hands, build your roadmap, get to work.' },
              { step: '04', icon: TrendingUp,    label: 'Improve',  desc: 'Apply the plan, track results, move up stakes.' },
            ].map(({ step, icon: Icon, label, desc }) => (
              <RevealItem key={step}>
                <ShineCard max={7} className="flex h-full flex-col rounded-xl border border-rule p-5">
                  <span className="text-[10px] font-bold text-ink-3 mb-4">{step}</span>
                  <div className="w-8 h-8 rounded-lg border border-rule flex items-center justify-center mb-4">
                    <Icon size={13} className="text-teal" />
                  </div>
                  <div className="font-bold text-ink text-sm mb-1.5">{label}</div>
                  <div className="text-sm text-ink-2 leading-relaxed">{desc}</div>
                </ShineCard>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* FAQ — answers are Quincy's own words (2026-12-21) */}
          <Reveal className="mt-20 mb-8">
            <h2 className="text-xl font-bold tracking-tight text-ink">Questions</h2>
          </Reveal>
          <Reveal>
            <div className="card !bg-paper-2 divide-y divide-rule">
              {FAQ.map((f) => <FaqRow key={f.q} {...f} />)}
            </div>
          </Reveal>
        </div>
      </div>
    </PageTransition>
  )
}

const FAQ = [
  { q: 'Can I talk to you before I book?', a: 'Yes. Book a free 20–30 minute consult and we can talk about your game and your goals first.' },
  { q: 'What stakes do you coach?', a: 'All stakes up to $10/$20.' },
  { q: 'Online or live?', a: 'Both. I coach online and live players.' },
  { q: 'How do sessions run?', a: 'Sessions are on Google Meet. Each one is recorded, and you get the recording, a transcript and notes from the session in your own folder.' },
  { q: 'How much does it cost, and how long are sessions?', a: 'Session length is flexible. The rate is $150 an hour, billed by the minute, so you only pay for the time we use. A 40-minute session is $100, and 90 minutes is $225. If you book 10 hours up front, the rate drops to $125 an hour, or $1,250 total, and you can split the hours however you like.' },
  { q: 'How does scheduling work?', a: 'Scheduling is flexible. Book a time that works for you through Calendly.' },
]

function FaqRow({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button onClick={() => setOpen(!open)} aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left">
        <span className="font-semibold text-ink">{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rule text-ink-2">
          <Plus size={14} />
        </motion.span>
      </button>
      <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
        <p className="px-6 pb-5 -mt-1 max-w-2xl text-ink-2 leading-relaxed">{a}</p>
      </motion.div>
    </div>
  )
}

function PackageCard({ pkg }) {
  return (
    <ShineCard max={6} disabled={pkg.comingSoon} className="h-full rounded-[14px]">
    <motion.div
      whileHover={!pkg.comingSoon ? { borderColor: 'rgba(0,0,0,0.14)' } : {}}
      className={`relative flex flex-col rounded-[14px] border p-6 overflow-hidden transition-colors h-full ${
        pkg.featured ? 'border-teal/35 bg-[#f3f8f4]' : 'border-rule bg-white/80'
      } ${pkg.comingSoon ? 'opacity-60' : ''}`}
    >
      {pkg.featured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/60 to-transparent" />
      )}
      {pkg.featured && (
        <span className="chip self-start mb-4"><span className="dot bg-teal" />{pkg.badge}</span>
      )}

      <div className="mb-5">
        <h3 className="font-bold text-ink mb-1.5">{pkg.name}</h3>
        <p className="text-sm text-ink-2 leading-relaxed">{pkg.description}</p>
      </div>

      <div className="mb-5">
        <span className="text-2xl font-bold text-ink">{pkg.price}</span>
        <span className="text-ink-3 text-sm ml-1">{pkg.per}</span>
      </div>

      <ul className="flex flex-col gap-2.5 mb-7 flex-1">
        {pkg.features.map(f => (
          <li key={f} className="flex items-start gap-2 text-sm text-ink-2">
            <Check size={12} className="text-teal shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>

      {pkg.href ? (
        <a
          href={pkg.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full rounded-full text-sm font-medium py-3 transition-colors text-center block ${
            pkg.featured
              ? 'bg-ink hover:bg-black text-white rounded-full'
              : 'border border-rule hover:border-ink-3 text-ink hover:bg-paper-2 disabled:opacity-60 disabled:cursor-not-allowed'
          }`}
        >
          {pkg.cta}
        </a>
      ) : (
        <button
          disabled={pkg.comingSoon}
          className={`w-full rounded-full text-sm font-medium py-3 transition-colors ${
            pkg.featured
              ? 'bg-ink hover:bg-black text-white rounded-full'
              : 'border border-rule hover:border-ink-3 text-ink hover:bg-paper-2 disabled:opacity-60 disabled:cursor-not-allowed'
          }`}
        >
          {pkg.cta}
        </button>
      )}
    </motion.div>
    </ShineCard>
  )
}
