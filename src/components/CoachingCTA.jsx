import { Link } from 'react-router-dom'
import { Calendar, MessageSquare, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal, { RevealGroup, RevealItem } from './Reveal'

export default function CoachingCTA() {
  return (
    <section className="py-32 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="relative border border-white/[0.08] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950/25 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

            <div className="relative px-8 py-16 md:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-500 mb-4">1-on-1 Coaching</p>
                  <h2 className="text-4xl md:text-5xl font-black tracking-[-0.03em] leading-[0.92] mb-5">
                    Want to move faster?<br />
                    <span className="text-white/50">Work directly<br />with me.</span>
                  </h2>
                  <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-md">
                    Private sessions built around your game, your leaks, and your goals.
                    We review hands, build your ranges, and develop the mental edge to back it up.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://calendly.com/purepoker"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 text-[12px] tracking-widest uppercase transition-colors text-center"
                    >
                      Book a Session
                    </a>
                    <Link
                      to="/coaching"
                      className="border border-white/15 hover:border-white/25 text-white font-bold px-7 py-3.5 text-[12px] tracking-widest uppercase transition-all text-center hover:bg-white/[0.03]"
                    >
                      View Packages
                    </Link>
                  </div>
                </div>

                <RevealGroup className="flex flex-col gap-3">
                  {[
                    { icon: MessageSquare, title: 'Hand History Review', desc: 'Deep dives into your sessions — find the real leaks, not just the obvious ones.' },
                    { icon: TrendingUp,    title: 'Personalized Roadmap', desc: 'A clear, structured plan from your current stakes to where you want to be.' },
                    { icon: Calendar,      title: 'Ongoing Accountability', desc: 'Study assignments and direct access between sessions.' },
                  ].map(({ icon: Icon, title, desc }) => (
                    <RevealItem key={title}>
                      <motion.div
                        whileHover={{ borderColor: 'rgba(255,255,255,0.12)' }}
                        className="flex items-start gap-4 border border-white/[0.07] p-4 transition-colors"
                      >
                        <div className="w-8 h-8 border border-white/10 flex items-center justify-center shrink-0">
                          <Icon size={13} className="text-blue-400" />
                        </div>
                        <div>
                          <div className="font-semibold text-white text-sm mb-1">{title}</div>
                          <div className="text-sm text-gray-400 leading-relaxed">{desc}</div>
                        </div>
                      </motion.div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
