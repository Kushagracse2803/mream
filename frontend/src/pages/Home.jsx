import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowRight, ShieldCheck, FileCheck2 } from 'lucide-react'
import { useRef } from 'react'
import useSEO from '../lib/useSEO'
import { company, metals, strengths, categories, audiences, registrations } from '../data/site'
import { Reveal, Stagger, StaggerItem, SplitText, SectionHeading } from '../components/Reveal'
import CountUp from '../components/CountUp'
import ProductVisual, { ProductImage } from '../components/ProductVisual'

export default function Home() {
  useSEO('Precious Metals Refining Equipment & Consultancy', company.intro)
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 160])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const productCount = categories.reduce((n, c) => n + c.items.length, 0)

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
        <div className="ambient absolute inset-0" />
        <div className="grid-lines absolute inset-0" />
        <motion.div style={{ y: glowY }} className="pointer-events-none absolute right-[-10%] top-[10%] h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-[120px]" />
        <motion.div style={{ opacity: fade }} className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="eyebrow mb-6">
            {company.name} &middot; Sohna, Gurugram
          </motion.p>
          <h1 className="font-display text-[clamp(2.6rem,7.5vw,6rem)] font-medium leading-[1.04] tracking-tight">
            <SplitText text="Refine smarter." delay={0.25} />
            <br />
            <span className="gold-text"><SplitText text="Recover more." delay={0.55} /></span>
            <br />
            <SplitText text="Operate safer." delay={0.85} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.8 }} className="mt-8 max-w-2xl text-lg leading-relaxed text-silver sm:text-xl">
            {company.intro}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.8 }} className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-gold">Request a Quote <ArrowRight size={18} /></Link>
            <Link to="/solutions" className="btn-ghost">Explore Solutions</Link>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-4" aria-label="Metals we work with">
            {metals.map((m) => (
              <li key={m.symbol} className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 font-display text-sm text-gold-soft">{m.symbol}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-mist">{m.name}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      {/* FIGURES (all derived from the brochure) */}
      <section className="border-y border-white/10 bg-coal/60">
        <Stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-14 text-center sm:px-8 lg:grid-cols-4">
          {[
            { n: metals.length, s: '', l: 'Metals covered' },
            { n: categories.length, s: '', l: 'Solution families' },
            { n: productCount, s: '', l: 'Products & systems' },
            { n: 500, s: ' kg', l: 'Largest unit capacity (copper electrolysis)' },
          ].map((f) => (
            <StaggerItem key={f.l}>
              <p className="gold-text font-display text-5xl sm:text-6xl"><CountUp to={f.n} suffix={f.s} /></p>
              <p className="mt-3 text-sm text-silver">{f.l}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* WHO WE SERVE */}
      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="What we do" title="Engineering partner for the precious metals industry" text="From equipment selection and process optimization to customized system design and technical consultancy, solutions are tailored to each client's requirements." />
          <Reveal delay={0.1}>
            <p className="eyebrow mb-4">We support</p>
            <ul className="flex flex-wrap gap-3">
              {audiences.map((a) => <li key={a} className="glass rounded-full px-5 py-2.5 text-sm text-silver">{a}</li>)}
            </ul>
          </Reveal>
        </div>
        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => (
            <StaggerItem key={s.title}>
              <div className="glass gold-border-hover h-full rounded-2xl p-7">
                <span className="font-display text-sm text-gold">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* SOLUTIONS */}
      <section className="bg-coal/50 py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Solutions" title="Equipment and systems for every stage" />
            <Reveal><Link to="/solutions" className="btn-ghost">View all solutions <ArrowRight size={16} /></Link></Reveal>
          </div>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 5).map((c) => (
              <StaggerItem key={c.slug}>
                <Link to={`/solutions#${c.slug}`} className="glass gold-border-hover group block h-full overflow-hidden rounded-3xl">
                  {c.images?.length ? (
                    <div className="border-b border-white/10"><ProductImage image={c.images[0]} hover /></div>
                  ) : (
                    <ProductVisual slug={c.slug} className="rounded-none border-0 border-b border-white/10" />
                  )}
                  <div className="p-7">
                    <h3 className="font-display text-xl">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{c.blurb}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm text-gold-soft transition-all group-hover:gap-3">Details <ArrowRight size={15} /></span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* TRUST */}
      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Registered & verifiable" title="A registered business you can verify" text="MREAM holds GST and Udyam (MSME) registrations. Each number can be checked on the official government portal." />
            <Reveal delay={0.15}><Link to="/registrations" className="btn-ghost mt-8">View registrations <ArrowRight size={16} /></Link></Reveal>
          </div>
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {registrations.map((r, i) => (
              <StaggerItem key={r.id}>
                <div className="glass gold-border-hover h-full rounded-2xl p-6">
                  {i === 0 ? <ShieldCheck className="text-gold" strokeWidth={1.4} /> : <FileCheck2 className="text-gold" strokeWidth={1.4} />}
                  <h3 className="mt-4 font-display text-lg">{r.title}</h3>
                  <p className="mt-2 text-xs uppercase tracking-widest text-mist">{r.idLabel}</p>
                  <p className="mt-1 break-all font-mono text-sm text-gold-soft">{r.id}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-slate via-coal to-ink px-8 py-16 text-center sm:px-16">
            <div className="absolute left-1/2 top-0 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-gold/20 blur-[90px]" />
            <h2 className="section-title relative mx-auto max-w-3xl">Planning a refining, melting or recovery setup?</h2>
            <p className="relative mx-auto mt-5 max-w-xl text-silver">Tell us your metal, capacity and site requirements. We will respond with the right configuration.</p>
            <Link to="/contact" className="btn-gold relative mt-9">Talk to our team <ArrowRight size={18} /></Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
