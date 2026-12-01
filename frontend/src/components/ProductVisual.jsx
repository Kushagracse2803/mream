import { useState } from 'react'
import { Flame, Zap, FlaskConical, Wind, Package } from 'lucide-react'

const icons = {
  electrolysis: Zap,
  refining: FlaskConical,
  furnaces: Flame,
  environmental: Wind,
  accessories: Package,
}

// Fallback panel used when a category has no photo.
function Placeholder({ slug, className = '' }) {
  const Icon = icons[slug] || Package
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate to-coal ${className}`} aria-hidden="true">
      <div className="grid-lines absolute inset-0 opacity-70" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-silver/10 blur-3xl" />
      <div className="relative flex h-full min-h-[11rem] items-center justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-gold/40 bg-ink/60 text-gold-soft shadow-[0_0_50px_-10px_rgba(201,162,75,0.6)]">
          <Icon size={36} strokeWidth={1.4} />
        </div>
      </div>
    </div>
  )
}

// One product photo in a fixed 4:3 frame. "contain" images (cut-outs, wide plants) sit on a light
// stage so nothing is cropped; "cover" images (scene photos) fill the frame.
export function ProductImage({ image, className = '', hover = false }) {
  const contain = image.fit === 'contain'
  return (
    <div className={`relative aspect-[4/3] overflow-hidden ${contain ? 'bg-[#f3f1ec]' : 'bg-coal'} ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className={`h-full w-full transition-transform duration-700 ${contain ? 'object-contain p-3' : 'object-cover'} ${hover ? 'group-hover:scale-[1.04]' : ''}`}
      />
    </div>
  )
}

// Photo gallery for a category: large main photo plus clickable thumbnails.
export default function ProductVisual({ slug, images = [], className = '' }) {
  const [active, setActive] = useState(0)
  if (!images.length) return <Placeholder slug={slug} className={className} />
  const current = images[Math.min(active, images.length - 1)]
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-2xl border border-white/10">
        <ProductImage image={current} />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-3 gap-3">
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo: ${im.alt}`}
              aria-pressed={i === active}
              className={`overflow-hidden rounded-xl border transition-all ${i === active ? 'border-gold ring-1 ring-gold/60' : 'border-white/10 opacity-70 hover:opacity-100'}`}
            >
              <ProductImage image={im} className="aspect-[4/3]" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
