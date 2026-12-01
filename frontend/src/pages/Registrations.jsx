import { ExternalLink, ShieldCheck, FileCheck2, Info } from 'lucide-react'
import useSEO from '../lib/useSEO'
import PageHero from '../components/PageHero'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'
import { registrations } from '../data/site'

export default function Registrations() {
  useSEO('Business Registrations', 'GST and Udyam (MSME) registrations of MetaRefine Engineering AM, with links to verify on the official government portals.')
  return (
    <>
      <PageHero eyebrow="Registrations" title="Registered, transparent and verifiable" text="These are statutory business registrations. Please verify each number on the official portal." />
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Stagger className="grid gap-7 lg:grid-cols-2">
          {registrations.map((r, i) => {
            const Icon = i === 0 ? ShieldCheck : FileCheck2
            return (
              <StaggerItem key={r.id}>
                <article className="glass gold-border-hover h-full rounded-3xl p-8 sm:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl">{r.title}</h2>
                      <p className="mt-2 text-sm text-mist">{r.issuer}</p>
                    </div>
                    <Icon className="shrink-0 text-gold" size={34} strokeWidth={1.3} />
                  </div>
                  <div className="mt-7 rounded-2xl border border-gold/30 bg-gold/5 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-mist">{r.idLabel}</p>
                    <p className="mt-2 break-all font-mono text-lg text-gold-soft sm:text-xl">{r.id}</p>
                  </div>
                  <dl className="mt-6 divide-y divide-white/5 text-sm">
                    {r.rows.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-6 py-3">
                        <dt className="text-mist">{k}</dt>
                        <dd className="text-right text-silver">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={r.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
                    {r.verifyLabel} <ExternalLink size={15} />
                  </a>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
        <Reveal className="mt-10">
          <p className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm leading-relaxed text-mist">
            <Info size={18} className="mt-0.5 shrink-0 text-gold" />
            GST and Udyam are government registrations of the business. They are not quality or industry certifications. Additional certifications will be listed here when available.
          </p>
        </Reveal>
      </section>
    </>
  )
}
