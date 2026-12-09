import PageTransition from '../components/PageTransition'
import PageHeader from '../components/PageHeader'
import { REVIEW_EMAIL } from '../data/reviews'
import { LEGAL_UPDATED, REFUND_POLICY, MIN_AGE } from '../data/legal'

// Terms, disclaimer, privacy and accessibility in one plain-language page.
// The privacy section describes what the site actually does today (no analytics, no pixels).
// If trackers, a chat widget or a newsletter are ever added, update the Privacy section first.
function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-rule/60 py-10">
      <h2 className="text-xl font-bold tracking-tight text-ink mb-4">{title}</h2>
      <div className="space-y-3 text-[15px] leading-relaxed text-ink-2 max-w-3xl">{children}</div>
    </section>
  )
}

export default function Legal() {
  const contact = REVIEW_EMAIL
    ? <>email <a className="text-teal underline underline-offset-2" href={`mailto:${REVIEW_EMAIL}`}>{REVIEW_EMAIL}</a></>
    : <>reach out through the booking link on this site</>

  return (
    <PageTransition>
      <PageHeader eyebrow="Legal" title={<>Terms, disclaimer<br /><span className="text-ink-3">& privacy.</span></>}
        lede={`Plain-language version. Last updated ${LEGAL_UPDATED}.`} />

      <div className="wrap pb-20">
        <Section id="education" title="What Pure Poker is">
          <p>
            Pure Poker provides poker education: private 1-on-1 coaching and recorded hand reviews. We don't run games,
            hold player funds, stake players or take bets of any kind.
          </p>
        </Section>

        <Section id="disclaimer" title="No guarantee of results">
          <p>
            Poker involves both skill and chance. Coaching can help you make better decisions, but it can't guarantee
            that you'll win, or win any particular amount.
          </p>
          <p>
            The results on this site, mine and my students', are real but individual. They aren't typical results
            and they aren't a promise of what you'll earn. Example hands and the win-rate calculator are illustrations,
            not predictions.
          </p>
        </Section>

        <Section id="age" title="Age and local law">
          <p>
            You must be at least {MIN_AGE}, or the legal age to play poker where you live if that's higher. You're
            responsible for following the gambling laws wherever you play.
          </p>
          <p>
            Play within your bankroll. If gambling stops being fun, free and confidential help is available in the US
            at 1-800-GAMBLER.
          </p>
        </Section>

        <Section id="bookings" title="Bookings and payments">
          <p>
            Coaching sessions are booked through Calendly. When online payment is offered, it's handled by the payment
            provider on their own checkout page, so your card details never pass through this site.
          </p>
          {REFUND_POLICY && <p><strong className="text-ink">Refunds.</strong> {REFUND_POLICY}</p>}
        </Section>

        <Section id="privacy" title="Privacy">
          <p>
            <strong className="text-ink">This site doesn't use analytics, advertising pixels or tracking cookies.</strong>
          </p>
          <p>
            If you use the hand review form, it opens your own email app with what you typed (name, email, game, hands and
            questions). We only receive what you choose to send. We use it to do your review and reply to you, and we
            don't sell it.
          </p>
          <p>
            Some parts of the site come from other services, each with its own privacy policy: bookings (Calendly), sample
            videos (YouTube, in privacy-enhanced mode, loaded only when you press play) and fonts (Google Fonts).
          </p>
          <p>To ask what we have from you, or to have it deleted, {contact}.</p>
        </Section>

        <Section id="accessibility" title="Accessibility">
          <p>
            We want this site to work for everyone. It follows your device's reduced-motion setting, works with a keyboard,
            and is built to be read by screen readers. If anything is hard to use, {contact} and we'll fix it.
          </p>
        </Section>
      </div>
    </PageTransition>
  )
}
