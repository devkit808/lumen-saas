'use client'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="lcard p-10 flex flex-col items-center justify-center min-h-[300px] text-center">
        <div className="w-12 h-12 rounded-full bg-sun/10 border border-sun/20 flex items-center justify-center mb-4">
          <ArrowRight size={20} className="text-sun" />
        </div>
        <h3 className="text-lg font-black text-ink mb-2">Message sent</h3>
        <p className="text-sm text-ink-40 font-medium">We&apos;ll be in touch within one business day.</p>
      </div>
    )
  }

  return (
    <form className="lcard p-8 space-y-5" onSubmit={e => { e.preventDefault(); setSent(true) }}>
      <div className="grid sm:grid-cols-2 gap-4">
        {[['First name', 'text'], ['Last name', 'text']].map(([label, type]) => (
          <div key={label}>
            <label className="block text-xs font-bold text-ink mb-2">{label}</label>
            <input type={type} placeholder={label}
              className="w-full bg-paper border border-ink-15 rounded-md px-4 py-3 text-sm text-ink placeholder:text-ink-40/40 outline-none focus:border-sun/50 transition-colors font-medium" />
          </div>
        ))}
      </div>
      {[['Work email', 'email', 'you@company.com'], ['Company', 'text', 'Acme Inc.']].map(([label, type, ph]) => (
        <div key={label}>
          <label className="block text-xs font-bold text-ink mb-2">{label}</label>
          <input type={type} placeholder={ph}
            className="w-full bg-paper border border-ink-15 rounded-md px-4 py-3 text-sm text-ink placeholder:text-ink-40/40 outline-none focus:border-sun/50 transition-colors font-medium" />
        </div>
      ))}
      <div>
        <label className="block text-xs font-bold text-ink mb-2">Message</label>
        <textarea rows={4} placeholder="What are you trying to measure?"
          className="w-full bg-paper border border-ink-15 rounded-md px-4 py-3 text-sm text-ink placeholder:text-ink-40/40 outline-none focus:border-sun/50 transition-colors resize-none font-medium" />
      </div>
      <button type="submit" className="btn-sun w-full justify-center">
        Send message <ArrowRight size={14} />
      </button>
    </form>
  )
}
