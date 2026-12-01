import { SplitText } from './Reveal'

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="ambient relative overflow-hidden pt-40 pb-20 sm:pt-48">
      <div className="grid-lines absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="section-title !text-[clamp(2.4rem,6vw,4.6rem)] max-w-4xl">
          <SplitText text={title} />
        </h1>
        {text && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-silver">{text}</p>}
      </div>
    </section>
  )
}
