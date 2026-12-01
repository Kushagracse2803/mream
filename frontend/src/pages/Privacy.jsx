import useSEO from '../lib/useSEO'
import PageHero from '../components/PageHero'
import { company } from '../data/site'

// TODO(client/lawyer): this is a plain-language starter. Have it reviewed before launch.
export default function Privacy() {
  useSEO('Privacy Policy', 'How MetaRefine Engineering AM handles information submitted through its website enquiry form.')
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="mx-auto max-w-3xl space-y-8 px-5 pb-10 text-silver sm:px-8">
        <div>
          <h2 className="font-display text-2xl text-white">What we collect</h2>
          <p className="mt-3 leading-relaxed">When you submit the enquiry form we collect your name, email, message and, if you choose to provide them, your company, phone number and area of interest. We also record the time of submission and a technical identifier used to limit spam.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-white">How we use it</h2>
          <p className="mt-3 leading-relaxed">We use these details only to respond to your enquiry and to follow up on your requirements. We do not sell your information or use it for unrelated marketing.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-white">Storage and your rights</h2>
          <p className="mt-3 leading-relaxed">Enquiries are stored securely and kept only as long as needed to handle your request. To ask us to correct or delete your information, email <a className="text-gold-soft underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
        </div>
      </section>
    </>
  )
}
