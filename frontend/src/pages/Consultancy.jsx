import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import useSEO from '../lib/useSEO'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'
import { services } from '../data/site'

export default function Consultancy() {
  useSEO('Consultancy & Engineering', 'Equipment selection, process optimization, customized system design and technical consultancy for precious metals refining.')
  return (
    <>
      <PageHero eyebrow="Consultancy & engineering" title="From equipment selection to a working plant" text="We help clients develop efficient, reliable and environmentally responsible refining operations, tailored to each client's requirements." />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="glass gold-border-hover flex h-full gap-6 rounded-3xl p-8">
                <span className="gold-text font-display text-5xl">0{i + 1}</span>
                <div>
                  <h2 className="font-display text-2xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-silver">{s.text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-16 text-center">
          <Link to="/contact?interest=Technical%20consultancy" className="btn-gold">Discuss your project <ArrowRight size={18} /></Link>
        </Reveal>
      </section>
    </>
  )
}
