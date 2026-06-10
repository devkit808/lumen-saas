import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Database, BarChart2, Brain, Zap, Share2, Bell, Users, Lock } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Features',
  description: 'Explore everything Lumen can do — 200+ connectors, AI insights, live dashboards, forecasting, and more.',
}

const groups = [
  {
    label: 'Data layer',
    title: 'Connect everything',
    desc: '200+ one-click integrations. Your data is always fresh.',
    items: [
      { icon: Database, t: '200+ connectors', d: 'Postgres, Snowflake, BigQuery, Salesforce, Stripe, HubSpot, and 190 more. No code, no ETL.' },
      { icon: Zap,      t: 'Real-time sync',  d: 'Data refreshed every 15 minutes. Streaming available for event data.' },
      { icon: Lock,     t: 'Enterprise security', d: 'SOC 2 Type II, end-to-end encryption, column-level permissions, and audit logs.' },
    ],
  },
  {
    label: 'Visualization',
    title: 'Dashboards that explain themselves',
    desc: 'Build in minutes. Share in seconds.',
    items: [
      { icon: BarChart2, t: '40+ chart types', d: 'Bar, line, pie, funnel, scatter, table, map, heatmap — every visualization your team needs.' },
      { icon: Share2,    t: 'Live share links', d: 'Share a live, auto-refreshing dashboard with anyone — no login required.' },
      { icon: Users,     t: 'Team workspaces', d: 'Organize dashboards by team, project, or topic. Role-based permissions built in.' },
    ],
  },
  {
    label: 'Intelligence',
    title: 'AI that works for you',
    desc: 'Not a chatbot. A business analyst that never sleeps.',
    items: [
      { icon: Brain, t: 'Ask in plain English', d: 'Type a question, get a chart. No SQL. No formulas. Just answers.' },
      { icon: Bell,  t: 'Anomaly alerts',       d: 'Lumen learns what "normal" looks like for your metrics and pings you when something breaks that pattern.' },
      { icon: Zap,   t: 'AI forecasting',       d: 'ML-powered projections with confidence intervals. Model multiple scenarios with one click.' },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <div className="pt-[60px]">
      <section className="bg-paper py-20 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-sun mb-6 mx-auto w-fit">Platform</div>
          <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight mb-5">
            Everything you need to<br />understand your business
          </h1>
          <p className="text-ink-40 text-lg leading-relaxed mb-8 font-medium">
            One platform. Every data source. Answers in seconds.
          </p>
          <Link href="/pricing" className="btn-sun">
            Get started <ArrowRight size={15} />
          </Link>
        </Reveal>
      </section>

      {groups.map((g, gi) => (
        <section key={g.label} className={`py-16 px-6 ${gi % 2 === 0 ? 'bg-ink' : 'bg-paper'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="divider-h-dark mb-12 opacity-30" />
            <Reveal className="mb-10">
              <div className={`inline-flex items-center px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest mb-5 ${
                gi % 2 === 0
                  ? 'bg-sun/10 border border-sun/25 text-sun'
                  : 'bg-sun/10 border border-sun/25 text-sun'
              }`}>
                {g.label}
              </div>
              <h2 className={`text-3xl md:text-4xl font-black leading-tight mb-3 ${gi % 2 === 0 ? 'text-chalk' : 'text-ink'}`}>
                {g.title}
              </h2>
              <p className={gi % 2 === 0 ? 'text-chalk-50' : 'text-ink-40'}>{g.desc}</p>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-5">
              {g.items.map((item, ii) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.t} delay={ii * 80}>
                    <div className={`p-7 rounded-xl h-full ${gi % 2 === 0 ? 'dcard' : 'lcard'}`}>
                      <div className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-sun/10 border border-sun/20 mb-5">
                        <Icon size={17} className="text-sun" />
                      </div>
                      <h3 className={`text-sm font-bold mb-2 ${gi % 2 === 0 ? 'text-chalk' : 'text-ink'}`}>{item.t}</h3>
                      <p className={`text-xs leading-relaxed ${gi % 2 === 0 ? 'text-chalk-50' : 'text-ink-40'}`}>{item.d}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-paper py-20 px-6 text-center max-w-xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-ink mb-4">Ready to see it live?</h2>
          <p className="text-ink-40 font-medium mb-8">Your first 3 connectors are completely free, forever.</p>
          <Link href="/pricing" className="btn-sun">View pricing <ArrowRight size={15} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
