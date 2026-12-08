import { Link } from 'react-router-dom'
import { Logo, CALENDLY } from './Navbar'

const cols = [
  {
    title: 'Get better',
    links: [
      { label: '1-on-1 coaching', to: '/coaching' },
      { label: 'Hand reviews', to: '/reviews' },
    ],
  },
  {
    title: 'Pure Poker',
    links: [
      { label: 'About Quincy', to: '/about' },
      { label: 'Student results', to: '/testimonials' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-rule/70 mt-10">
      <div className="wrap py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink-3 leading-relaxed">
            Private coaching and async hand reviews from a high-stakes pro.
          </p>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6 !py-2">
            Book coaching
          </a>
        </div>
        {cols.map(col => (
          <div key={col.title}>
            <p className="eyebrow-muted mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-ink-2 hover:text-ink transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap pb-10">
        <p className="font-mono text-[11px] text-ink-3/70">© 2026 Pure Poker</p>
      </div>
    </footer>
  )
}
