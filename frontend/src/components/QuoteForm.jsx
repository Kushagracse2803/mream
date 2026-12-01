import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { submitEnquiry } from '../lib/api'
import { categories } from '../data/site'

const empty = { name: '', company: '', email: '', phone: '', interest: '', message: '', website: '', consent: false }

export default function QuoteForm() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ ...empty, interest: params.get('interest') || '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await submitEnquiry({
        name: form.name.trim(),
        company: form.company.trim() || null,
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        interest: form.interest || null,
        message: form.message.trim(),
        website: form.website, // honeypot: real visitors never fill this
        consent: form.consent,
      })
      setStatus('success')
      setForm(empty)
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="glass rounded-3xl p-10 text-center">
        <CheckCircle2 className="mx-auto text-gold" size={48} strokeWidth={1.4} />
        <h3 className="mt-5 font-display text-2xl">Thank you. We have your enquiry.</h3>
        <p className="mx-auto mt-3 max-w-md text-silver">
          Our team will review your requirements and reply to the email address you provided.
        </p>
        <button className="btn-ghost mt-8" onClick={() => setStatus('idle')}>Send another enquiry</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-9" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-silver">Full name *
          <input className="field mt-2" required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} placeholder="Your name" />
        </label>
        <label className="block text-sm text-silver">Company
          <input className="field mt-2" maxLength={150} autoComplete="organization" value={form.company} onChange={set('company')} placeholder="Company or firm" />
        </label>
        <label className="block text-sm text-silver">Email *
          <input className="field mt-2" type="email" required maxLength={150} autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@company.com" />
        </label>
        <label className="block text-sm text-silver">Phone
          <input className="field mt-2" type="tel" maxLength={25} autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+91 ..." />
        </label>
        <label className="block text-sm text-silver sm:col-span-2">I am interested in
          <select className="field mt-2" value={form.interest} onChange={set('interest')}>
            <option value="">Select a solution (optional)</option>
            {categories.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
            <option value="Technical consultancy">Technical consultancy</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label className="block text-sm text-silver sm:col-span-2">Your requirements *
          <textarea className="field mt-2 min-h-[8.5rem]" required minLength={10} maxLength={3000} value={form.message} onChange={set('message')}
            placeholder="Metal, capacity (kg per batch), feed material, plant location, timeline..." />
        </label>

        {/* Honeypot: hidden from people, visible to bots. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label>Website <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
        </div>

        <label className="flex items-start gap-3 text-sm text-silver sm:col-span-2">
          <input type="checkbox" required checked={form.consent} onChange={set('consent')} className="mt-1 h-4 w-4 accent-[#c9a24b]" />
          <span>I agree that MREAM may use these details to respond to my enquiry, as described in the privacy policy.</span>
        </label>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          <AlertCircle size={18} className="mt-0.5 shrink-0" /> {error}
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-gold mt-7 disabled:opacity-60">
        {status === 'sending' ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <><Send size={18} /> Send enquiry</>}
      </button>
    </form>
  )
}
