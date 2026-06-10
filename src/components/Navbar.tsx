'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, BarChart2 } from 'lucide-react'

const navLinks = [
  { href: '/features', label: 'Features' },
  { href: '/pricing',  label: 'Pricing' },
  { href: '/about',    label: 'About' },
  { href: '/contact',  label: 'Docs' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-paper/90 backdrop-blur-xl border-b border-ink-15 shadow-up'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-[60px] grid grid-cols-3 items-center">

          {/* LEFT — Logo */}
          <Link href="/" className="flex items-center gap-2 select-none w-fit">
            <div className="w-6 h-6 bg-sun rounded flex items-center justify-center">
              <BarChart2 size={13} className="text-white" />
            </div>
            <span className="text-base font-black tracking-tight text-ink">Lumen</span>
          </Link>

          {/* CENTER — Nav links */}
          <nav className="hidden md:flex items-center justify-center gap-0.5">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href}
                className="px-4 py-2 text-sm font-medium text-ink-40 hover:text-ink transition-colors rounded-md hover:bg-ink-15">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* RIGHT — CTA */}
          <div className="hidden md:flex items-center justify-end gap-3">
            <Link href="/contact" className="text-sm font-semibold text-ink-40 hover:text-ink transition-colors">
              Log in
            </Link>
            <Link href="/pricing" className="btn-sun !py-2 !px-5 !text-sm">
              Get started
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden flex justify-end p-2 text-ink-40 hover:text-ink" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-paper pt-[60px] md:hidden">
          <nav className="flex flex-col gap-1 p-6">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="px-4 py-3 text-base font-medium text-ink-40 hover:text-ink hover:bg-ink-15 rounded-md transition-colors">
                {l.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-outline justify-center">Log in</Link>
              <Link href="/pricing" onClick={() => setOpen(false)} className="btn-sun justify-center">Get started</Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
