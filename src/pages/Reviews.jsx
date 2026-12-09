import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Upload, Video, Inbox, Clock } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import VideoSample from '../components/VideoSample'
import ShineCard from '../components/fx/ShineCard'
import { PACKS, PRICE_PER_MIN, REVIEW_EMAIL, SAMPLES, packPrice, money } from '../data/reviews'

const steps = [
  { n: '01', Icon: Clock,  title: 'Pick a pack',        desc: 'Choose how many minutes of review you want. You pay for the length of the recording.' },
  { n: '02', Icon: Upload, title: 'Send your hands',    desc: 'Submit your hand histories and the specific questions you have about each spot.' },
  { n: '03', Icon: Video,  title: 'Watch your review',  desc: 'I record a screen-share breakdown of your hands and send you the video to watch anytime.' },
]

const faqs = [
  ['How is it priced?', `${money(PRICE_PER_MIN)} per minute of recorded review, sold in preset packs.`],
  ['What do I get back?', 'A video recording of my screen as I go through your hands and answer your questions.'],
  ['Is it live?', 'No — reviews are async. Nothing to schedule; you watch the recording whenever suits you. For a live session, book 1-on-1 coaching instead.'],
]

function SectionHead({ id, eyebrow, title, lede }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="eyebrow-muted mb-4">{eyebrow}</p>
      <h2 id={id} className="h-section scroll-mt-28">{title}</h2>
      {lede && <p className="lede mt-5">{lede}</p>}
    </Reveal>
  )
}

function PackCard({ pack }) {
  const price = packPrice(pack.minutes)
  return (
    <ShineCard max={6} className="card flex h-full flex-col p-7">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Review pack</p>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="grad-text text-[56px] font-bold leading-none tracking-[-0.04em]">{pack.minutes}</span>
        <span className="text-ink-2">minutes</span>
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-ink">{money(price)}</p>
      <p className="mt-1 text-sm text-ink-3">{money(PRICE_PER_MIN)} per minute</p>
      <div className="mt-8 flex-1 flex items-end">
        {pack.paymentLink ? (
          <a href={pack.paymentLink} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
            Buy {pack.minutes} minutes <ArrowRight size={15} />
          </a>
        ) : (
          <span className="btn-disabled w-full">Payment coming soon</span>
        )}
      </div>
      {/* shown before purchase: a disclosed no-refund policy is what wins chargeback disputes */}
      <p className="mt-3 text-center text-[12px] text-ink-3">All sales final · <Link to="/legal#bookings" className="underline underline-offset-2 hover:text-ink">Terms</Link></p>
    </ShineCard>
  )
}

function SubmitForm() {
  const [form, setForm] = useState({ name: '', email: '', game: '', pack: String(PACKS[0].minutes), hands: '', questions: '' })
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const open = Boolean(REVIEW_EMAIL)

  function handleSubmit(e) {
    e.preventDefault()
    if (!open) return
    const subject = `Hand review request — ${form.pack} min — ${form.name}`
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Game / stakes: ${form.game}`,
      `Pack: ${form.pack} minutes (${money(packPrice(Number(form.pack)))})`,
      '',
      'HAND HISTORIES',
      form.hands,
      '',
      'QUESTIONS',
      form.questions,
    ].join('\n')
    window.location.href = `mailto:${REVIEW_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="panel">
      <div className="panel-bar"><span>Submit your hands</span><span className="normal-case tracking-normal">async review</span></div>
      <div className="grid gap-5 p-6 md:p-8">
        {!open && (
          <div className="flex items-start gap-3 rounded-xl border border-teal/30 bg-teal/[0.06] px-4 py-3 text-sm text-ink-2">
            <Inbox size={16} className="mt-0.5 shrink-0 text-teal" />
            Submissions open soon. In the meantime, book a session or reach out through Calendly.
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          <label><span className="field-label">Name</span><input className="field" value={form.name} onChange={set('name')} required /></label>
          <label><span className="field-label">Email</span><input type="email" className="field" value={form.email} onChange={set('email')} required /></label>
          <label><span className="field-label">Game & stakes</span><input className="field" placeholder="e.g. NLH 2/5 live" value={form.game} onChange={set('game')} /></label>
          <label>
            <span className="field-label">Pack</span>
            <select className="field" value={form.pack} onChange={set('pack')}>
              {PACKS.map(p => <option key={p.minutes} value={p.minutes}>{p.minutes} min — {money(packPrice(p.minutes))}</option>)}
            </select>
          </label>
        </div>
        <label>
          <span className="field-label">Hand histories</span>
          <textarea rows={6} className="field resize-y font-mono text-[13px]" placeholder="Paste hand histories, or links to replayers…" value={form.hands} onChange={set('hands')} required />
        </label>
        <label>
          <span className="field-label">Your questions</span>
          <textarea rows={3} className="field resize-y" placeholder="What were you unsure about in each hand?" value={form.questions} onChange={set('questions')} />
        </label>
        <div>
          <button type="submit" disabled={!open} className={open ? 'btn-primary' : 'btn-disabled'}>
            {open ? <>Send for review <ArrowRight size={15} /></> : 'Submissions open soon'}
          </button>
        </div>
      </div>
    </form>
  )
}

export default function Reviews() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <PageTransition>
      <PageHeader
        eyebrow={`Hand reviews · ${money(PRICE_PER_MIN)} / min`}
        title={<>Send your hands.<br />Get a video back.</>}
        lede="Submit your hand histories and questions. I record a screen-share breakdown on my own time and send you the video — no scheduling, no live call."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#packs" className="btn-primary">See packs <ArrowRight size={15} /></a>
          <a href="#samples" className="btn-ghost">Watch samples</a>
        </div>
      </PageHeader>

      {/* How it works */}
      <section className="border-t border-rule/60 py-20">
        <div className="wrap">
          <SectionHead eyebrow="How it works" title="Three steps. No scheduling." />
          <RevealGroup className="grid gap-4 md:grid-cols-3">
            {steps.map(({ n, Icon, title, desc }) => (
              <RevealItem key={n}>
                <ShineCard max={7} className="card h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal"><Icon size={17} /></span>
                    <span className="font-mono text-[12px] text-ink-3">{n}</span>
                  </div>
                  <h3 className="h-card mt-5">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{desc}</p>
                </ShineCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Packs */}
      <section className="border-t border-rule/60 py-20">
        <div className="wrap">
          <SectionHead id="packs" eyebrow="Pricing" title={<>{money(PRICE_PER_MIN)} a minute.<br /><span className="text-ink-3">Pick a pack.</span></>} />
          <RevealGroup className="grid gap-4 md:grid-cols-3">
            {PACKS.map(p => <RevealItem key={p.minutes}><PackCard pack={p} /></RevealItem>)}
          </RevealGroup>
        </div>
      </section>

      {/* Submit */}
      <section className="border-t border-rule/60 py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start">
          <SectionHead id="submit" eyebrow="Submit" title="Send me your hands." lede="Paste your hand histories and tell me what you were unsure about. The more specific the question, the more useful the review." />
          <Reveal delay={0.1}><SubmitForm /></Reveal>
        </div>
      </section>

      {/* Samples */}
      <section className="border-t border-rule/60 py-20">
        <div className="wrap">
          <SectionHead id="samples" eyebrow="Sample reviews" title="See how I break down a hand." lede="Excerpts from past coaching sessions — exactly what you get back when you send me your hands." />
          <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLES.map((s, i) => <RevealItem key={i}><VideoSample sample={s} index={i} /></RevealItem>)}
          </RevealGroup>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-rule/60 py-20">
        <div className="wrap max-w-3xl">
          <SectionHead eyebrow="Questions" title="Good to know." />
          <div className="divide-y divide-rule border-y border-rule">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-ink font-medium">
                  {q}
                  <span className="font-mono text-ink-3 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-ink-2 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
