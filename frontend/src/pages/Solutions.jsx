import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import useSEO from '../lib/useSEO'
import PageHero from '../components/PageHero'
import ProductVisual from '../components/ProductVisual'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'
import { categories } from '../data/site'

export default function Solutions() {
  useSEO('Solutions', 'Electrolysis units, gold and silver refining setups, melting furnaces, scrubbers, effluent treatment plants and accessories.')
  const { hash } = useLocation()

  // Scroll to the section named in the URL (e.g. /solutions#furnaces).
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <PageHero eyebrow="Solutions" title="Equipment and systems for refining, melting and recovery" text="Capacities and configurations below are as listed in the MREAM brochure. Every system can be customized to your plant layout and requirements." />

      <div className="mx-auto max-w-7xl space-y-28 px-5 pb-10 sm:px-8">
        {categories.map((c, idx) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-28">
            <div className="grid gap-10 lg:grid-cols-5">
              <Reveal className={`lg:col-span-2 ${idx % 2 ? 'lg:order-2' : ''}`}>
                <div className="lg:sticky lg:top-28">
                  <ProductVisual slug={c.slug} images={c.images} className="min-h-[16rem]" />
                </div>
              </Reveal>
              <div className="lg:col-span-3">
                <Reveal>
                  <p className="eyebrow mb-3">0{idx + 1}</p>
                  <h2 className="section-title">{c.title}</h2>
                  <p className="mt-4 text-lg text-silver">{c.blurb}</p>
                </Reveal>
                <Stagger className="mt-8 grid gap-3 sm:grid-cols-2" gap={0.06}>
                  {c.items.map((it) => (
                    <StaggerItem key={it.name}>
                      <div className="glass gold-border-hover h-full rounded-2xl p-5">
                        <h3 className="font-display text-lg">{it.name}</h3>
                        <p className="mt-2 text-sm text-gold-soft">{it.capacity}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
                <Reveal delay={0.1}>
                  <ul className="mt-8 space-y-3">
                    {c.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm leading-relaxed text-silver">
                        <Check size={18} className="mt-0.5 shrink-0 text-gold" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/contact?interest=${encodeURIComponent(c.title)}`} className="btn-gold mt-8">Request a quote <ArrowRight size={16} /></Link>
                </Reveal>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
