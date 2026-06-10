import Reveal from '@/components/Reveal'
import { ArrowRight } from 'lucide-react'

const feats = [
  {
    n: '01',
    title: 'Connect any data source',
    desc: 'One-click connectors for 200+ tools — from Postgres and Snowflake to Salesforce, Stripe, and Google Ads. Your data stays fresh, always.',
    detail: 'Automated sync every 15 minutes. Historical backfill included. Zero ETL configuration required.',
  },
  {
    n: '02',
    title: 'Build dashboards in minutes',
    desc: 'Drag-and-drop charts, tables, and KPI blocks. Choose from 40+ visualization types or describe what you want and our AI builds it.',
    detail: 'Share with a link, embed in Notion or Confluence, or schedule automated PDF reports.',
  },
  {
    n: '03',
    title: 'AI that finds the signal',
    desc: 'Lumen monitors your metrics 24/7 and surfaces anomalies, trends, and opportunities before you think to look for them.',
    detail: 'Natural language queries: ask your data a question in plain English and get an instant answer with chart.',
  },
  {
    n: '04',
    title: 'Forecast with confidence',
    desc: 'Machine-learning forecasting trained on your historical data. Revenue, traffic, pipeline — any metric, projected forward with confidence intervals.',
    detail: 'One-click scenario modeling. Share forecasts with stakeholders as interactive reports.',
  },
]

export default function Features() {
  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-16" dir="up">
          <div className="badge-chalk mb-6 w-fit">How it works</div>
          <h2 className="text-4xl md:text-5xl font-black text-chalk leading-tight">
            One platform.<br />
            <span style={{ color: '#ff5c00' }}>Every answer.</span>
          </h2>
        </Reveal>

        {/* Feature rows — typographic, no cards */}
        <div className="border-b border-chalk-20/30">
          {feats.map((f, i) => (
            <Reveal key={f.n} delay={i * 80}>
              <div className="feat-row group cursor-default">
                {/* Number */}
                <div className="feat-num pt-1">{f.n}</div>

                {/* Title + desc */}
                <div>
                  <h3 className="text-lg font-black text-chalk mb-3 group-hover:text-sun transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm text-chalk-50 leading-relaxed">{f.desc}</p>
                </div>

                {/* Detail + arrow */}
                <div>
                  <p className="text-xs text-chalk-50/70 leading-relaxed mb-4">{f.detail}</p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sun opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight size={11} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
