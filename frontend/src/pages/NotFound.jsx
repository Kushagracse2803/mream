import { Link } from 'react-router-dom'
import useSEO from '../lib/useSEO'

export default function NotFound() {
  useSEO('Page not found')
  return (
    <section className="ambient relative flex min-h-[80svh] items-center justify-center overflow-hidden px-5 text-center">
      <div className="relative">
        <p className="gold-text font-display text-[7rem] leading-none sm:text-[10rem]">404</p>
        <h1 className="mt-4 font-display text-3xl">This page could not be found</h1>
        <p className="mt-3 text-silver">The link may be broken or the page may have moved.</p>
        <Link to="/" className="btn-gold mt-9">Back to home</Link>
      </div>
    </section>
  )
}
