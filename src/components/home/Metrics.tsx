import Reveal from '@/components/Reveal'

const stats = [
  { value: '12,000+', label: 'Companies trust Lumen', sub: 'From startups to Fortune 500' },
  { value: '$2.4T',   label: 'Data points analyzed',  sub: 'Per month, growing fast' },
  { value: '6 min',   label: 'Average setup time',    sub: 'First dashboard live' },
  { value: '98%',     label: 'Customer retention',    sub: 'Trailing 12 months' },
]

export default function Metrics() {
  return (
    <section className="bg-paper py-12 px-6 border-y border-ink-15">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-ink-15">
          {stats.map((s, i) => (
            <Reveal key={s.value} delay={i * 80} className="px-8 py-6 first:pl-0 last:pr-0">
              <div className="text-3xl md:text-4xl font-black text-ink tracking-tight mb-1"
                style={{ color: i % 2 === 0 ? '#0c0c0c' : '#ff5c00' }}>
                {s.value}
              </div>
              <div className="text-sm font-bold text-ink mb-0.5">{s.label}</div>
              <div className="text-xs text-ink-40">{s.sub}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
