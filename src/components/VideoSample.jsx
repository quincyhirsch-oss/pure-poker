import { useState } from 'react'
import { Play, Film } from 'lucide-react'
import HandStrip from './fx/HandStrip'

// Lightweight YouTube embed: shows the thumbnail until clicked, then loads the
// privacy-enhanced player. Empty youtubeId → "coming soon" placeholder card.
export default function VideoSample({ sample, index }) {
  const [playing, setPlaying] = useState(false)
  const { youtubeId, title, description, length, hand } = sample
  const label = title || `Sample review ${index + 1}`

  return (
    <div className="panel flex flex-col h-full">
      <div className="panel-bar">
        <span>Sample {String(index + 1).padStart(2, '0')}</span>
        {length && <span className="normal-case tracking-normal">{length}</span>}
      </div>

      <div className="relative aspect-video bg-paper-3">
        {!youtubeId ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-3">
            <Film size={22} />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Sample coming soon</span>
          </div>
        ) : playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="group absolute inset-0"
            aria-label={`Play ${label}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
              alt=""
              className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-[#0d0e0f] shadow-lg transition-transform group-hover:scale-105">
                <Play size={20} className="ml-0.5" fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="p-5 flex-1">
        <h3 className="h-card">{label}</h3>
        {description && <p className="mt-1.5 text-sm text-ink-2 leading-relaxed">{description}</p>}
        {hand && <div className="mt-5 border-t border-rule pt-4"><HandStrip hand={hand} /></div>}
      </div>
    </div>
  )
}
