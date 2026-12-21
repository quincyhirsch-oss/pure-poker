import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Aurora from './components/Aurora'
import Home from './pages/Home'
import About from './pages/About'
import Coaching from './pages/Coaching'
import TestimonialsPage from './pages/TestimonialsPage'
import Reviews from './pages/Reviews'
import Lab from './pages/Lab'
import Legal from './pages/Legal'
import HeroCompare from './pages/HeroCompare'

// Scroll to top on page change (hash links handle their own scrolling).
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"              element={<Home />} />
        <Route path="/reviews"       element={<Reviews />} />
        <Route path="/coaching"      element={<Coaching />} />
        <Route path="/about"         element={<About />} />
        <Route path="/testimonials"  element={<TestimonialsPage />} />
        <Route path="/legal"         element={<Legal />} />
        {/* effects lab: temporary, not in the nav */}
        <Route path="/lab"           element={<Lab />} />
        <Route path="/mock/hero"     element={<HeroCompare />} />
        {/* old links (e.g. /tracker) land on the home page */}
        <Route path="*"              element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>
      <Aurora />
      <div className="relative min-h-screen flex flex-col text-ink">
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
      </MotionConfig>
    </BrowserRouter>
  )
}
