import { motion } from 'framer-motion'

// Site backdrop (Quincy picked 2026-12-21: soft glow + bands combined).
// Soft green glows drift down every page; on the home page the sections also sit on
// alternating see-through bands, so the glow shows softly through them.

const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")"

const BLOBS = [
  ['8%', '-10%', 760, 'rgb(31 122 79 / .26)'],
  ['22%', '62%', 680, 'rgb(46 139 94 / .22)'],
  ['41%', '-14%', 720, 'rgb(31 122 79 / .2)'],
  ['58%', '58%', 760, 'rgb(90 170 120 / .22)'],
  ['78%', '-6%', 700, 'rgb(31 122 79 / .22)'],
  ['92%', '55%', 640, 'rgb(46 139 94 / .2)'],
]

// Home-page bands: white-ish sections, a green-tinted band behind the testimonials.
const BANDS = `
  .bg-bands #coaching, .bg-bands #math, .bg-bands #reviews, .bg-bands #samples { background: rgb(255 255 255 / .66); }
  .bg-bands #results { background: linear-gradient(180deg, rgb(226 240 231 / .9), rgb(238 245 239 / .82)); }
  .bg-bands #results .card { background: #fff; }
  .bg-bands section { border-color: transparent !important; }
`

export default function Backdrop({ bands = false }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {BLOBS.map(([top, left, size, c], i) => (
          <motion.div key={i} className="absolute rounded-full"
            style={{ top, left, width: size, height: size, background: `radial-gradient(circle, ${c}, transparent 68%)` }}
            animate={{ x: [0, i % 2 ? -40 : 40, 0], y: [0, 30, 0] }}
            transition={{ duration: 18 + i * 3, repeat: Infinity, ease: 'easeInOut' }} />
        ))}
        <div className="absolute inset-0 opacity-[0.35] mix-blend-multiply" style={{ backgroundImage: grain }} />
      </div>
      {bands && <style>{BANDS}</style>}
    </>
  )
}
