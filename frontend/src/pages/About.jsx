import useSEO from '../lib/useSEO'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, StaggerItem, SectionHeading } from '../components/Reveal'
import { company, strengths, audiences } from '../data/site'
import { Eye, Target } from 'lucide-react'

export default function About() {
  useSEO('About Us', 'About MetaRefine Engineering AM: vision, mission and approach to precious metals refining engineering.')
  return (
    <>
      <PageHero eyebrow="About us" title="Practical engineering for the precious metals industry" text={company.intro} />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-5">
        <Reveal className="space-y-6 text-lg leading-relaxed text-silver lg:col-span-3">
          <p>We support {audiences.map((a) => a.toLowerCase()).join(', ')} with customized solutions designed to improve process efficiency, metal recovery, operational safety and environmental performance.</p>
          <p>Our expertise covers gold, silver, platinum group metals (PGMs) and copper refining technologies, along with electrolysis systems, melting and casting equipment, chemical refining setups, filtration systems, fume extraction and scrubbing, and effluent treatment plants.</p>
          <p>At MREAM we combine practical industry experience with engineering-focused solutions to help clients develop efficient, reliable and environmentally responsible operations.</p>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-2">
          <div className="glass rounded-3xl p-8">
            <p className="eyebrow mb-4">Our commitment</p>
            <p className="font-display text-3xl leading-snug"><span className="gold-text">{company.commitment}</span></p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
        {[{ icon: Eye, t: 'Our vision', x: company.vision }, { icon: Target, t: 'Our mission', x: company.mission }].map(({ icon: Icon, t, x }, i) => (
          <Reveal key={t} delay={i * 0.12}>
            <div className="glass gold-border-hover h-full rounded-3xl p-9">
              <Icon className="text-gold" size={30} strokeWidth={1.4} />
              <h2 className="mt-5 font-display text-2xl">{t}</h2>
              <p className="mt-4 leading-relaxed text-silver">{x}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <SectionHeading eyebrow="How we work" title="Four principles behind every system" />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="h-full border-t border-gold/40 pt-6">
                <span className="font-display text-sm text-gold">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* TODO(client): add proprietor bio + photo here only if the client supplies them and approves. */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="glass rounded-3xl p-9">
            <p className="eyebrow mb-3">Proprietor</p>
            <h2 className="font-display text-2xl">{company.proprietor}</h2>
            <p className="mt-2 text-silver">Proprietor, {company.name}</p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
