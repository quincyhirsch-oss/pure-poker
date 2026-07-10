import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-blue-600 flex items-center justify-center font-black text-[9px]">PP</div>
          <span className="font-bold text-[11px] tracking-[0.2em] uppercase text-white">Pure Poker</span>
        </div>
        <div className="flex items-center gap-7">
          {[
            { label: 'Tracker', to: '/tracker' },
            { label: 'Coaching', to: '/coaching' },
            { label: 'About', to: '/about' },
            { label: 'Testimonials', to: '/testimonials' },
          ].map(({ label, to }) => (
            <Link key={to} to={to} className="text-[12px] text-gray-700 hover:text-gray-400 transition-colors font-medium tracking-wide">
              {label}
            </Link>
          ))}
        </div>
        <p className="text-[11px] text-gray-800">© 2026 Pure Poker</p>
      </div>
    </footer>
  )
}
