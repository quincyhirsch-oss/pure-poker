// 4-color deck card: the whole face is the suit color, white rank + suit on top.
// Spades charcoal, hearts red, diamonds blue, clubs green.
export const SUIT = {
  s: { sym: '♠', bg: '#2b2e35', edge: '#454a55' },
  h: { sym: '♥', bg: '#c93a3a', edge: '#e05a5a' },
  d: { sym: '♦', bg: '#2f6bd6', edge: '#5289ea' },
  c: { sym: '♣', bg: '#25935a', edge: '#3db574' },
}

// card = "As", "Kd", "Tc" ...
export function CardFace({ card, size = 88 }) {
  const rank = card[0] === 'T' ? '10' : card[0]
  const s = SUIT[card[1]]
  const w = size, h = Math.round(size * 1.4)
  if (size < 56) {
    // small cards: just a big rank over a big suit so they stay readable
    return (
      <div
        className="flex flex-col items-center justify-center rounded-[6px] select-none text-white leading-none"
        style={{
          width: w, height: h, background: `linear-gradient(160deg, ${s.edge}, ${s.bg} 55%)`,
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.14), 0 8px 18px -10px rgba(0,0,0,.9)',
        }}
      >
        <span className="font-bold" style={{ fontSize: w * 0.46, letterSpacing: '-0.05em' }}>{rank}</span>
        <span style={{ fontSize: w * 0.4, marginTop: w * 0.04 }}>{s.sym}</span>
      </div>
    )
  }
  return (
    <div
      className="relative rounded-[10px] select-none"
      style={{
        width: w, height: h, background: `linear-gradient(160deg, ${s.edge}, ${s.bg} 55%)`,
        boxShadow: `inset 0 0 0 1px rgba(255,255,255,.14), 0 18px 40px -18px rgba(0,0,0,.9)`,
      }}
    >
      <div className="absolute left-[9%] top-[6%] text-white font-bold leading-none" style={{ fontSize: w * 0.3, letterSpacing: '-0.04em' }}>
        {rank}
      </div>
      <div className="absolute left-[10%] top-[30%] text-white/95 leading-none" style={{ fontSize: w * 0.22 }}>{s.sym}</div>
      <div className="absolute right-[8%] bottom-[5%] text-white/90 leading-none" style={{ fontSize: w * 0.62 }}>{s.sym}</div>
    </div>
  )
}

export function CardBack({ size = 88 }) {
  const w = size, h = Math.round(size * 1.4)
  return (
    <div
      className="relative rounded-[10px] overflow-hidden"
      style={{ width: w, height: h, background: '#18191b', boxShadow: 'inset 0 0 0 1px #2a2c31, 0 18px 40px -18px rgba(0,0,0,.9)' }}
    >
      <div className="absolute inset-[7%] rounded-[6px] opacity-80"
        style={{
          background: 'repeating-linear-gradient(45deg, rgba(95,208,187,.18) 0 2px, transparent 2px 9px), repeating-linear-gradient(-45deg, rgba(155,132,214,.18) 0 2px, transparent 2px 9px)',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.08)',
        }}
      />
      <div className="absolute inset-0 grid place-items-center font-mono text-[11px] font-semibold text-ink-3 tracking-[0.2em]">PP</div>
    </div>
  )
}
