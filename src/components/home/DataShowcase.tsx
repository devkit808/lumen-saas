import Reveal from '@/components/Reveal'

export default function DataShowcase() {
  return (
    <section className="bg-paper py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT text */}
          <Reveal dir="left">
            <div className="badge-sun mb-6 w-fit">Live analytics</div>
            <h2 className="text-4xl md:text-5xl font-black text-ink leading-tight mb-6">
              Your entire business<br />
              in one view
            </h2>
            <p className="text-lg text-ink-40 leading-relaxed mb-8">
              Lumen pulls data from every tool your team uses and assembles it into a single source of truth — updated in real time, always available.
            </p>
            <ul className="space-y-4">
              {[
                'Revenue and pipeline in the same view',
                'Customer health scores auto-calculated',
                'Anomaly alerts before problems grow',
                'Shareable live links — no more static exports',
              ].map(item => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-40 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-sun mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* RIGHT — CSS dashboard mockup */}
          <Reveal dir="right">
            <div className="lcard p-6">
              {/* Top tabs */}
              <div className="flex gap-1 mb-6">
                {['Overview', 'Revenue', 'Customers', 'Funnel'].map((t, i) => (
                  <div key={t} className={`text-xs font-semibold px-3 py-1.5 rounded-md cursor-default ${
                    i === 0 ? 'bg-ink text-paper' : 'text-ink-40 hover:bg-ink-15'
                  }`}>
                    {t}
                  </div>
                ))}
              </div>

              {/* KPI row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: 'MRR',          value: '$142K', delta: '+18%', up: true },
                  { label: 'Active users', value: '48.2K', delta: '+6%',  up: true },
                  { label: 'Churn',        value: '1.8%',  delta: '-0.3%', up: false },
                ].map(k => (
                  <div key={k.label} className="bg-paper rounded-lg p-3 border border-ink-15">
                    <div className="text-[9px] text-ink-40 font-semibold uppercase tracking-wide mb-1">{k.label}</div>
                    <div className="text-sm font-black text-ink">{k.value}</div>
                    <div className={`text-[9px] font-bold mt-0.5 ${k.up ? 'text-emerald-600' : 'text-rose-500'}`}>{k.delta}</div>
                  </div>
                ))}
              </div>

              {/* Line chart SVG */}
              <div className="bg-paper rounded-xl p-4 border border-ink-15 mb-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-ink-40">User growth</span>
                  <span className="text-[10px] text-emerald-600 font-bold">+34% YoY</span>
                </div>
                <svg viewBox="0 0 300 80" fill="none" className="w-full">
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff5c00" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#ff5c00" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 72 L50 65 L100 58 L150 45 L175 38 L200 28 L230 20 L260 12 L300 5"
                    stroke="#ff5c00" strokeWidth="2.5" fill="none" strokeLinecap="round"
                    style={{ strokeDasharray: 600, animation: 'line-draw 2s ease 0.3s both' }}
                  />
                  <path
                    d="M0 72 L50 65 L100 58 L150 45 L175 38 L200 28 L230 20 L260 12 L300 5 L300 80 L0 80Z"
                    fill="url(#lineGrad)"
                  />
                </svg>
              </div>

              {/* Mini table */}
              <div className="space-y-2">
                <div className="text-[10px] font-black text-ink-40 uppercase tracking-widest mb-3">Top segments</div>
                {[
                  { name: 'Enterprise',  pct: 68, val: '$96K' },
                  { name: 'Mid-market', pct: 22, val: '$31K' },
                  { name: 'SMB',        pct: 10, val: '$15K' },
                ].map(row => (
                  <div key={row.name} className="flex items-center gap-3">
                    <div className="text-xs text-ink-40 w-20 font-medium shrink-0">{row.name}</div>
                    <div className="flex-1 h-1.5 bg-ink-15 rounded-full overflow-hidden">
                      <div className="h-full bg-sun rounded-full transition-all" style={{ width: `${row.pct}%` }} />
                    </div>
                    <div className="text-xs font-bold text-ink w-10 text-right shrink-0">{row.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
