import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Tracker', to: '/tracker' },
  { label: 'Coaching', to: '/coaching' },
  { label: 'About', to: '/about' },
  { label: 'Testimonials', to: '/testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-white/[0.04]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[60px]">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 bg-blue-600 flex items-center justify-center font-black text-[10px] tracking-tight group-hover:bg-blue-500 transition-colors">
            PP
          </div>
          <span className="font-bold text-[11px] tracking-[0.2em] uppercase text-white">Pure Poker</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {links.map(({ label, to }) => {
            const active = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className="relative text-[13px] font-medium transition-colors group"
              >
                <span className={active ? 'text-white' : 'text-gray-500 group-hover:text-gray-200 transition-colors'}>
                  {label}
                </span>
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-[21px] left-0 right-0 h-px bg-blue-500"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            )
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://calendly.com/purepoker"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-bold px-5 py-2 tracking-wide uppercase transition-colors"
          >
            Book Coaching
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-500 hover:text-white transition-colors"
          onClick={() => setMenuOpen(o => !o)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-black border-t border-white/[0.04]"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {links.map(({ label, to }) => (
                <Link key={to} to={to} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
              <a
                href="https://calendly.com/purepoker"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-3 tracking-widest uppercase text-center transition-colors mt-2"
              >
                Book Coaching
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
