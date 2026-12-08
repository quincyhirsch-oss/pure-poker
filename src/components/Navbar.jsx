import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export const CALENDLY = 'https://calendly.com/purepoker'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Hand Reviews', to: '/reviews' },
  { label: 'Coaching', to: '/coaching' },
  { label: 'About', to: '/about' },
  { label: 'Results', to: '/testimonials' },
]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grad-line flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-[#0d0e0f]">
        PP
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.01em] text-ink">Pure Poker</span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? 'bg-paper/85 backdrop-blur-xl border-b border-rule/70' : 'bg-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden md:flex items-center gap-7" aria-label="Main">
          {links.map(({ label, to }) => {
            const active = location.pathname === to
            return (
              <Link key={to} to={to} className="relative text-sm">
                <span className={active ? 'text-teal' : 'text-ink-2 hover:text-ink transition-colors'}>{label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-teal"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:block">
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2">
            Book coaching
          </a>
        </div>

        <button
          className="md:hidden text-ink-2 hover:text-ink transition-colors"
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
                <Link
                  key={to}
                  to={to}
                  className={`text-base ${location.pathname === to ? 'text-teal' : 'text-ink-2'}`}
                >
                  {label}
                </Link>
              ))}
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2">
                Book coaching
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
