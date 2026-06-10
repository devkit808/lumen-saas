import Link from 'next/link'
import { Check, Minus, ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

const plans = [
  {
    name: 'Starter',
    price: 0,
    desc: 'For solo analysts and small teams.',
    features: [
      '3 data connectors',
      '5 dashboards',
      '7-day data history',
      'Basic charts',
      'Email support',
      '1 user',
    ],
    excluded: ['AI insights', 'Custom branding', 'API access'],
    cta: 'Start free',
    href: '/contact',
    hl: false,
  },
  {
    name: 'Pro',
    price: 49,
    desc: 'For growing analytics teams.',
    features: [
      '25 data connectors',
      'Unlimited dashboards',
      '1-year data history',
      'All chart types',
      'AI insights & forecasting',
      '10 users',
      'Shareable live links',
      'Priority support',
    ],
    excluded: ['Custom branding'],
    cta: 'Start 14-day trial',
    href: '/contact',
    hl: true,
  },
  {
    name: 'Enterprise',
    price: 149,
    desc: 'For data-driven organizations.',
    features: [
      '200+ connectors',
      'Unlimited dashboards',
      'Unlimited history',
      'All chart types',
      'Advanced AI & forecasting',
      'Unlimited users',
      'Custom branding',
      'SSO / SAML',
      'SLA + dedicated CSM',
    ],
    excluded: [],
    cta: 'Contact sales',
    href: '/contact',
    hl: false,
  },
]

export default function Pricing() {
  return (
    <section className="bg-paper py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14">
          <div className="badge-sun mb-6 mx-auto w-fit">Pricing</div>
          <h2 className="text-4xl md:text-5xl font-black text-ink leading-tight mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-ink-40 max-w-md mx-auto font-medium">
            Start free. No credit card required. Upgrade when your team is ready.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 80}>
              <div className={`h-full flex flex-col p-8 rounded-2xl ${
                plan.hl ? 'price-card-hl' : 'lcard'
              }`}>
                {plan.hl && (
                  <div className="text-[9px] font-black uppercase tracking-[0.2em] text-sun mb-3">
                    Most popular
                  </div>
                )}
                <div className={`text-xs font-black uppercase tracking-[0.15em] mb-2 ${plan.hl ? 'text-chalk-50' : 'text-ink-40'}`}>
                  {plan.name}
                </div>
                <div className={`flex items-end gap-1 my-4 ${plan.hl ? 'text-chalk' : 'text-ink'}`}>
                  {plan.price === 0 ? (
                    <span className="text-4xl font-black">Free</span>
                  ) : (
                    <>
                      <span className="text-lg font-bold self-start mt-1.5">$</span>
                      <span className="text-4xl font-black">{plan.price}</span>
                      <span className={`text-sm mb-1.5 ${plan.hl ? 'text-chalk-50' : 'text-ink-40'}`}>/mo</span>
                    </>
                  )}
                </div>
                <p className={`text-xs mb-6 font-medium ${plan.hl ? 'text-chalk-50' : 'text-ink-40'}`}>{plan.desc}</p>

                <ul className="space-y-2.5 flex-1 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={13} className="text-sun mt-0.5 shrink-0" />
                      <span className={plan.hl ? 'text-chalk' : 'text-ink-40'}>{f}</span>
                    </li>
                  ))}
                  {plan.excluded.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Minus size={13} className={`${plan.hl ? 'text-chalk-20' : 'text-ink-40/30'} mt-0.5 shrink-0`} />
                      <span className={plan.hl ? 'text-chalk-20' : 'text-ink-40/40'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href={plan.href}
                  className={`flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                    plan.hl ? 'btn-sun' : 'btn-outline'
                  }`}>
                  {plan.cta} <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <p className="text-xs text-ink-40">All plans include a 14-day free trial. Cancel anytime.</p>
        </Reveal>
      </div>
    </section>
  )
}
