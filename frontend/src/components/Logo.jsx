import { Link } from 'react-router-dom'

// Text-based logo mark. TODO(client): replace with the official logo file (SVG/PNG) when supplied.
export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-3 ${className}`} aria-label="MREAM home">
      <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0d58a" />
            <stop offset="1" stopColor="#9a7428" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" fill="none" stroke="url(#lg)" strokeWidth="3" strokeDasharray="120 62" strokeLinecap="round" />
        <path d="M17 44V20l15 15 15-15v24" fill="none" stroke="url(#lg)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <span className="leading-tight">
        <span className="block font-display text-xl tracking-wide text-white">MREAM</span>
        <span className="block text-[0.62rem] uppercase tracking-[0.22em] text-silver">
          <span className="text-gold-soft">MetaRefine</span> Engineering AM
        </span>
      </span>
    </Link>
  )
}
