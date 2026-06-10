import type { Metadata } from 'next'
import { Mail, Phone, Briefcase } from 'lucide-react'
import ContactForm from './ContactForm'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Lumen team — demos, pricing, partnerships, or support.',
}

export default function ContactPage() {
  return (
    <div className="pt-[60px]">
      <section className="bg-paper py-20 px-6 max-w-5xl mx-auto">
        <Reveal className="mb-10">
          <div className="badge-sun mb-5 w-fit">Get in touch</div>
          <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight mb-3">
            Let&apos;s talk data
          </h1>
          <p className="text-ink-40 text-lg font-medium">We respond within one business day — usually faster.</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          <Reveal><ContactForm /></Reveal>
          <div className="space-y-6">
            {[
              { icon: Mail,      t: 'Support',      e: 'support@lumenhq.io',  d: 'Integration help, billing, account questions.' },
              { icon: Briefcase, t: 'Sales',         e: 'sales@lumenhq.io',    d: 'Demos, pricing, enterprise plans.' },
              { icon: Phone,     t: 'Partnerships',  e: 'partners@lumenhq.io', d: 'Integrations, technology partnerships.' },
            ].map(item => (
              <Reveal key={item.t} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-sun/10 border border-sun/20 flex items-center justify-center shrink-0">
                  <item.icon size={15} className="text-sun" />
                </div>
                <div>
                  <div className="text-sm font-bold text-ink mb-0.5">{item.t}</div>
                  <div className="text-sm font-semibold text-sun mb-1">{item.e}</div>
                  <div className="text-xs text-ink-40">{item.d}</div>
                </div>
              </Reveal>
            ))}
            <div className="pt-4 border-t border-ink-15">
              <div className="text-xs text-ink-40/50 leading-relaxed font-medium">
                Lumen Analytics, Inc.<br />
                180 Maiden Lane, Floor 14<br />
                New York, NY 10038
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
