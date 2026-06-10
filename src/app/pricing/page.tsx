import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Minus, ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Lumen pricing — free forever plan, Pro at $49/mo, Enterprise at $149/mo. No credit card required to start.',
}

const rows: [string, string, string, string][] = [
  ['Data connectors',        '3',         '25',           '200+'],
  ['Dashboards',             '5',         'Unlimited',    'Unlimited'],
  ['Data history',           '7 days',    '1 year',       'Unlimited'],
  ['Chart types',            '10',        '40+',          '40+'],
  ['Team members',           '1',         '10',           'Unlimited'],
  ['AI question answering',  '—',         '✓',            '✓'],
  ['Anomaly alerts',         '—',         '✓',            '✓'],
  ['AI forecasting',         '—',         '✓',            'Advanced'],
  ['Live share links',       '—',         '✓',            '✓'],
  ['Custom branding',        '—',         '—',            '✓'],
  ['API access',             '—',         '✓',            '✓'],
  ['SSO / SAML',             '—',         '—',            '✓'],
  ['SLA uptime',             '—',         '99.9%',        '99.99%'],
  ['Dedicated CSM',          '—',         '—',            '✓'],
]

const plans = ['Starter', 'Pro', 'Enterprise']
const prices = ['Free', '$49 /mo', '$149 /mo']

export default function PricingPage() {
  return (
    <div className="pt-[60px]">
      <section className="bg-paper py-20 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-sun mb-6 mx-auto w-fit">Pricing</div>
          <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight mb-5">
            Honest pricing,<br />no surprises
          </h1>
          <p className="text-ink-40 text-lg font-medium">Start free. Upgrade when you need more.</p>
        </Reveal>
      </section>

      <section className="bg-paper px-6 max-w-5xl mx-auto mb-24">
        <Reveal dir="in">
          <div className="rounded-2xl border border-ink-15 overflow-hidden">
            {/* Plan headers */}
            <div className="grid grid-cols-4 border-b border-ink-15 bg-paper">
              <div className="p-5 border-r border-ink-15">
                <div className="text-[10px] font-black uppercase tracking-[0.15em] text-ink-40/50">Compare plans</div>
              </div>
              {plans.map((p, i) => (
                <div key={p}
                  className={`p-5 text-center border-r border-ink-15 last:border-0 ${i === 1 ? 'bg-ink' : ''}`}>
                  {i === 1 && <div className="text-[8px] font-black text-sun uppercase tracking-widest mb-1">Popular</div>}
                  <div className={`text-xs font-black uppercase tracking-wider mb-1 ${i === 1 ? 'text-chalk' : 'text-ink'}`}>{p}</div>
                  <div className={`text-xl font-black mb-3 ${i === 1 ? 'text-sun' : 'text-ink'}`}>{prices[i]}</div>
                  <Link href="/contact"
                    className={`block py-2 rounded text-xs font-bold transition-colors ${
                      i === 1 ? 'bg-sun text-white hover:bg-sun/90' : 'border border-ink-15 text-ink-40 hover:border-ink'
                    }`}>
                    {i === 0 ? 'Start free' : i === 1 ? 'Start trial' : 'Contact sales'}
                  </Link>
                </div>
              ))}
            </div>

            {/* Feature rows */}
            {rows.map(([feat, s, p, e], ri) => (
              <div key={feat}
                className={`grid grid-cols-4 border-b border-ink-15/50 last:border-0 ${ri % 2 === 1 ? 'bg-ink-15/30' : ''}`}>
                <div className="px-5 py-3 text-xs font-medium text-ink-40 border-r border-ink-15">{feat}</div>
                {[s, p, e].map((v, ci) => (
                  <div key={ci}
                    className={`px-4 py-3 flex items-center justify-center border-r border-ink-15/50 last:border-0 ${ci === 1 ? 'bg-ink' : ''}`}>
                    {v === '✓' ? (
                      <Check size={13} className={ci === 1 ? 'text-sun' : 'text-ink/40'} />
                    ) : v === '—' ? (
                      <Minus size={13} className={ci === 1 ? 'text-chalk-20/30' : 'text-ink-40/25'} />
                    ) : (
                      <span className={`text-[11px] font-bold ${ci === 1 ? 'text-chalk' : 'text-ink-40'}`}>{v}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-ink-40 mb-5 font-medium">All plans include 14-day free trial. No credit card required.</p>
          <Link href="/contact" className="btn-sun">
            Talk to sales <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </div>
  )
}
