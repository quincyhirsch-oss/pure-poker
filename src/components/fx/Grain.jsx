// Grainy gradient fill: soft colour pools with fine film grain on top. Fills its (relative) parent.
// The grain is one small still image, so it costs nothing while scrolling.

// One pool of colour that eases out to nothing (several stops, so there's no visible edge).
const FALLOFF = [[0, 1], [18, 0.88], [36, 0.62], [54, 0.33], [72, 0.12], [86, 0.03], [100, 0]]
const pool = (size, at, rgb, alpha = 1) =>
  `radial-gradient(${size} at ${at}, ${FALLOFF.map(([p, a]) => `rgb(${rgb} / ${(a * alpha).toFixed(3)}) ${p}%`).join(', ')})`

export const GRADIENTS = {
  // light page wash: colour on the right and along the bottom, paper behind the headline
  glow: [pool('70% 95%', '100% 0%', '31 122 79', 0.75), pool('62% 75%', '74% 106%', '122 190 146', 0.85), pool('50% 55%', '0% 108%', '46 139 94', 0.5), '#f6f5f1'].join(', '),
  // phone version: a glow in the top corner above the headline, then colour behind the graph card lower down
  glowPhone: [pool('85% 150px', '100% 0%', '31 122 79', 0.75), pool('130% 420px', '100% 82%', '31 122 79', 0.6), pool('90% 380px', '0% 92%', '122 190 146', 0.7), '#f6f5f1'].join(', '),
}

export default function Grain({ gradient = 'glow', amount = 0.4, className = '', style }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 isolate overflow-hidden ${className}`} style={{ background: GRADIENTS[gradient], ...style }}>
      <div className="absolute inset-0 mix-blend-overlay" style={{ backgroundImage: 'url(/assets/grain.png)', opacity: amount }} />
    </div>
  )
}
