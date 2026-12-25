import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export const CALENDLY = 'https://calendly.com/purepoker'
// Free 20-30 min consult = the "30 Minute Meeting" event on Quincy's Calendly.
export const CONSULT = 'https://calendly.com/purepoker/30min'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Coaching', to: '/coaching' },
  { label: 'Hand Reviews', to: '/reviews' },
  { label: 'About', to: '/about' },
  { label: 'Results', to: '/testimonials' },
]

export function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold ${light ? 'bg-[#141414] text-white' : 'grad-line text-white'}`}>
        PP
      </span>
      <span className={`text-[15px] font-semibold tracking-[-0.01em] transition-colors ${light ? 'text-[#141414]' : 'text-ink'}`}>Pure Poker</span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      setPastHero(window.scrollY > window.innerHeight - 64)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  // Whole site is light now (2026-12-20), so the bar is always the light style.
  // (`pastHero` kept in case a dark section ever needs the dark bar again.)
  const light = true

  const bar = light
    ? (scrolled || menuOpen ? 'bg-[#f6f5f1]/85 backdrop-blur-xl border-b border-[#e4e2db]' : 'bg-transparent')
    : (scrolled || menuOpen ? 'bg-paper/85 backdrop-blur-xl border-b border-rule/70' : 'bg-transparent')
  const linkCls = active => light
    ? (active ? 'text-[#1f7a4f]' : 'text-[#5b5b57] hover:text-[#141414] transition-colors')
    : (active ? 'text-teal' : 'text-ink-2 hover:text-ink transition-colors')

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bar}`}>
      <div className="wrap flex h-16 items-center justify-between">
        <Logo light={light} />

        <nav className="hidden md:flex items-center gap-7" aria-label="Main">
          {links.map(({ label, to }) => {
            const active = location.pathname === to
            return (
              <Link key={to} to={to} className="relative text-sm">
                <span className={linkCls(active)}>{label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className={`absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full ${light ? 'bg-[#1f7a4f]' : 'bg-teal'}`}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={CALENDLY} target="_blank" rel="noopener noreferrer"
            className={light ? 'press inline-flex items-center rounded-full border border-[#141414]/25 bg-white/75 px-5 py-2 text-sm font-medium text-[#141414] hover:border-[#141414]/60 hover:bg-white' : 'btn-primary !py-2'}
          >
            Book coaching
          </a>
        </div>

        <button
          className={`md:hidden transition-colors ${light ? 'text-[#141414]' : 'text-ink-2 hover:text-ink'}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden"
          >
            <div className="wrap flex flex-col gap-4 pb-6 pt-2">
              {links.map(({ label, to }) => (
                <Link key={to} to={to} className={`text-base ${linkCls(location.pathname === to)}`}>
                  {label}
                </Link>
              ))}
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer"
                className={light ? 'press mt-2 inline-flex justify-center rounded-full border border-[#141414]/25 bg-white px-5 py-3 text-sm font-medium text-[#141414]' : 'btn-primary mt-2'}>
                Book coaching
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
