import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import useSEO from '../lib/useSEO'
import PageHero from '../components/PageHero'
import QuoteForm from '../components/QuoteForm'
import { Reveal } from '../components/Reveal'
import { company } from '../data/site'

export default function Contact() {
  useSEO('Contact & Request a Quote', 'Contact MetaRefine Engineering AM in Sohna, Gurugram. Request a quote for refining equipment and technical consultancy.')
  return (
    <>
      <PageHero eyebrow="Contact" title="Request a quote or talk to an engineer" text="Share your metal, capacity and site requirements and we will get back to you by email." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3"><QuoteForm /></Reveal>
        <Reveal delay={0.12} className="lg:col-span-2">
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-2xl">MetaRefine Engineering AM</h2>
            <ul className="mt-7 space-y-6 text-silver">
              <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-gold" size={20} /><address className="not-italic leading-relaxed">{company.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address></li>
              <li className="flex gap-4"><Mail className="mt-1 shrink-0 text-gold" size={20} /><a className="break-all hover:text-gold-soft" href={`mailto:${company.email}`}>{company.email}</a></li>
              <li className="flex gap-4"><Phone className="mt-1 shrink-0 text-gold" size={20} /><a className="hover:text-gold-soft" href={company.phoneHref}>{company.phone}</a></li>
              {/* TODO(client): confirm response-time promise and business hours before launch. */}
              <li className="flex gap-4"><Clock className="mt-1 shrink-0 text-gold" size={20} /><span>We reply to enquiries by email.</span></li>
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  )
}
