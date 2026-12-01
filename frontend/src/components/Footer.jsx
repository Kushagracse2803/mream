import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import Logo from './Logo'
import { company, nav, categories } from '../data/site'

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-coal">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{company.tagline}. Engineering, equipment and technical consultancy for precious metals refining.</p>
        </div>
        <div>
          <h3 className="eyebrow mb-5">Explore</h3>
          <ul className="space-y-3 text-sm text-silver">
            {nav.map((n) => (
              <li key={n.to}><Link className="transition-colors hover:text-gold-soft" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5">Solutions</h3>
          <ul className="space-y-3 text-sm text-silver">
            {categories.map((c) => (
              <li key={c.slug}><Link className="transition-colors hover:text-gold-soft" to={`/solutions#${c.slug}`}>{c.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-5">Contact</h3>
          <ul className="space-y-4 text-sm text-silver">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" /><address className="not-italic">{company.addressLines.join(' ')}</address></li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-gold" /><a className="break-all hover:text-gold-soft" href={`mailto:${company.email}`}>{company.email}</a></li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-gold" /><a className="hover:text-gold-soft" href={company.phoneHref}>{company.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-mist sm:flex-row sm:px-8">
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="hover:text-gold-soft" to="/privacy">Privacy Policy</Link>
            <Link className="hover:text-gold-soft" to="/registrations">Registrations</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
