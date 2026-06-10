import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story behind Lumen — built by data engineers who were tired of waiting 48 hours for reports.',
}

const values = [
  { t: 'Clarity, not complexity', d: 'Every feature we build must make data easier to understand — not harder. If a dashboard needs a manual, we\'ve failed.' },
  { t: 'Speed is a feature', d: 'A 48-hour-old report is a wrong report. Everything in Lumen is designed to be real-time or as close to it as technically possible.' },
  { t: 'AI that earns trust', d: 'We don\'t automate decisions. We surface information and let humans decide. AI in Lumen is always explainable and transparent.' },
  { t: 'Built for non-analysts too', d: 'Your CEO and your intern should both be able to read a Lumen dashboard on day one. Powerful shouldn\'t mean confusing.' },
]

const team = [
  { n: 'Maya Chen',      r: 'CEO & Co-founder',    i: 'MC', c: 'bg-sun/15 text-sun' },
  { n: 'Tom Adeyemi',    r: 'CTO & Co-founder',    i: 'TA', c: 'bg-ink text-chalk' },
  { n: 'Sara Kim',       r: 'Head of Product',     i: 'SK', c: 'bg-sun/15 text-sun' },
  { n: 'Raj Patel',      r: 'Head of Engineering', i: 'RP', c: 'bg-ink text-chalk' },
  { n: 'Anna Fischer',   r: 'Head of Design',      i: 'AF', c: 'bg-sun/15 text-sun' },
  { n: 'Kofi Asante',    r: 'VP Sales',            i: 'KA', c: 'bg-ink text-chalk' },
]

export default function AboutPage() {
  return (
    <div className="pt-[60px]">
      <section className="bg-paper py-20 px-6 max-w-4xl mx-auto">
        <Reveal>
          <div className="badge-sun mb-6 w-fit">Our mission</div>
          <h1 className="text-5xl md:text-7xl font-black text-ink leading-[0.95] tracking-tight mb-8">
            Data for<br />
            <span style={{ color: '#ff5c00' }}>every team,</span><br />
            not just analysts.
          </h1>
          <p className="text-xl text-ink-40 leading-relaxed max-w-2xl mb-5 font-medium">
            We built Lumen because we watched brilliant teams make bad decisions from spreadsheets, waiting days for reports that were wrong the moment they were printed.
          </p>
          <p className="text-lg text-ink-40/60 leading-relaxed max-w-2xl font-medium">
            Founded in 2022 in New York. Backed by investors who believe data literacy is the most important skill a modern business can have.
          </p>
        </Reveal>
      </section>

      <section className="bg-ink py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-8">
            <h2 className="text-3xl font-black text-chalk">What we believe</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 60}>
                <div className="dcard p-8">
                  <div className="w-8 h-[3px] bg-sun rounded mb-4" />
                  <h3 className="text-sm font-bold text-chalk mb-2">{v.t}</h3>
                  <p className="text-sm text-chalk-50 leading-relaxed">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 px-6 max-w-5xl mx-auto">
        <Reveal className="mb-8">
          <h2 className="text-3xl font-black text-ink">The team</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {team.map((m, i) => (
            <Reveal key={m.n} delay={i * 60} className="text-center">
              <div className={`w-14 h-14 rounded-xl ${m.c} flex items-center justify-center text-xs font-black mx-auto mb-3 border border-ink-15`}>
                {m.i}
              </div>
              <div className="text-xs font-bold text-ink">{m.n}</div>
              <div className="text-[10px] text-ink-40 mt-0.5">{m.r}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 px-6 text-center max-w-xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-ink mb-4">Come build with us</h2>
          <p className="text-ink-40 font-medium mb-8">We&apos;re growing fast and hiring across all functions.</p>
          <Link href="/contact" className="btn-sun">View open roles <ArrowRight size={15} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
