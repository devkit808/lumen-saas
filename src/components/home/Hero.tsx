import Link from 'next/link'
import { ArrowRight, TrendingUp } from 'lucide-react'

const bars = [
  { label: 'Jan', pct: 42, val: '$24k' },
  { label: 'Feb', pct: 58, val: '$33k' },
  { label: 'Mar', pct: 51, val: '$29k' },
  { label: 'Apr', pct: 75, val: '$43k' },
  { label: 'May', pct: 68, val: '$39k' },
  { label: 'Jun', pct: 88, val: '$50k' },
  { label: 'Jul', pct: 100, val: '$57k' },
]

export default function Hero() {
  return (
    <section className="bg-paper min-h-screen flex items-center pt-[60px]">
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="grid lg:grid-cols-[1fr_480px] gap-16 items-center">

          {/* LEFT */}
          <div>
            <div className="badge-sun mb-8 w-fit">
              <TrendingUp size={11} />
              Now with AI-powered forecasting
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] text-ink mb-8">
              Turn data<br />
              into clear<br />
              <span style={{ color: '#ff5c00' }}>decisions.</span>
            </h1>

            <p className="text-xl text-ink-40 leading-relaxed mb-10 max-w-lg font-medium">
              Lumen connects every data source your business uses and surfaces the insights that matter — without a team of analysts.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/pricing" className="btn-sun text-base !py-3.5 !px-8">
                Get a demo <ArrowRight size={17} />
              </Link>
              <Link href="/pricing" className="btn-outline text-base !py-3.5 !px-8">
                Start free
              </Link>
            </div>

            {/* Inline trust stats */}
            <div className="flex flex-wrap gap-8 text-sm font-semibold">
              {[
                { n: '12,000+', l: 'companies' },
                { n: '$2.4T',   l: 'data processed' },
                { n: '99.9%',   l: 'uptime' },
              ].map(s => (
                <div key={s.n} className="flex items-center gap-2">
                  <span className="text-ink font-black text-base">{s.n}</span>
                  <span className="text-ink-40">{s.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Animated bar chart dashboard */}
          <div className="relative hidden lg:block">
            {/* Outer card */}
            <div className="lcard p-7 relative overflow-hidden">
              {/* Header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="text-xs font-semibold text-ink-40 mb-1">Monthly Revenue</div>
                  <div className="text-3xl font-black text-ink tracking-tight">$57,420</div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 border border-emerald-100">
                      <TrendingUp size={10} />
                      +24.3%
                    </div>
                    <span className="text-xs text-ink-40">vs last month</span>
                  </div>
                </div>
                {/* Period selector */}
                <div className="flex gap-1">
                  {['1M','3M','1Y'].map((t, i) => (
                    <div key={t} className={`text-[10px] font-bold px-2.5 py-1 rounded cursor-default ${i === 0 ? 'bg-ink text-paper' : 'text-ink-40 hover:bg-ink-15'}`}>
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar chart */}
              <div className="flex items-end gap-2 h-[180px] mb-3 relative">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between pb-5 pr-1">
                  {['$60k','$40k','$20k','$0'].map(l => (
                    <span key={l} className="text-[9px] text-ink-40">{l}</span>
                  ))}
                </div>

                {/* Bars */}
                <div className="flex items-end gap-2 flex-1 pl-8 h-full pb-5">
                  {bars.map((bar, i) => (
                    <div key={bar.label} className="flex flex-col items-center gap-1 flex-1">
                      <div
                        className="w-full bar-origin rounded-t"
                        style={{
                          height: `${bar.pct}%`,
                          background: i === bars.length - 1
                            ? '#ff5c00'
                            : `rgba(255,92,0,${0.15 + i * 0.07})`,
                          animation: `bar-grow 0.8s cubic-bezier(0.22,1,0.36,1) ${i * 80}ms both`,
                        }}
                      />
                      <span className="text-[9px] text-ink-40">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="divider-h mb-5" />

              {/* Bottom metrics */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Avg. order',   value: '$284', delta: '+8%',  up: true },
                  { label: 'Customers',    value: '3,841', delta: '+15%', up: true },
                  { label: 'Churn rate',   value: '1.2%',  delta: '-0.4%', up: false },
                ].map(m => (
                  <div key={m.label}>
                    <div className="text-[10px] text-ink-40 mb-1">{m.label}</div>
                    <div className="text-sm font-black text-ink">{m.value}</div>
                    <div className={`text-[10px] font-bold mt-0.5 ${m.up ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {m.delta}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating alert card */}
            <div className="absolute -bottom-4 -right-4 lcard px-4 py-3 flex items-center gap-3 shadow-sun">
              <div className="w-2 h-2 rounded-full bg-sun animate-pulse" />
              <div>
                <div className="text-[10px] font-bold text-ink">Revenue milestone reached</div>
                <div className="text-[9px] text-ink-40">$50K this month for the first time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
