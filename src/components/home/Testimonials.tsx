import Reveal from '@/components/Reveal'

const quotes = [
  {
    text: "We replaced four separate analytics tools with Lumen and cut our monthly spend by 60%. The dashboards we build now are more powerful than anything we had before — and our team built them in an afternoon.",
    name: 'Camille Morel',
    role: 'Director of Operations, Cadence',
    metric: '60% cost reduction',
    initial: 'CM',
  },
  {
    text: "I used to spend every Monday morning building reports in Excel. Lumen automated all of it. Now I walk into our leadership meeting with live dashboards and actual answers — not 48-hour-old data exports.",
    name: 'David Osei',
    role: 'VP Finance, Foundry Labs',
    metric: '8 hours saved weekly',
    initial: 'DO',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-ink py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-16" dir="up">
          <div className="badge-chalk mb-6 w-fit">Customer stories</div>
          <h2 className="text-4xl md:text-5xl font-black text-chalk leading-tight">
            Teams that run on<br />
            <span style={{ color: '#ff5c00' }}>Lumen</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 120} dir="up">
              <div className="relative">
                {/* Giant quote mark */}
                <div className="absolute -top-4 -left-2 text-[96px] leading-none font-black select-none"
                  style={{ color: 'rgba(255,92,0,0.15)' }}>
                  &ldquo;
                </div>

                <div className="relative">
                  {/* Metric pill */}
                  <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full"
                    style={{ background: 'rgba(255,92,0,0.12)', border: '1px solid rgba(255,92,0,0.2)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-sun" />
                    <span className="text-xs font-black text-sun">{q.metric}</span>
                  </div>

                  <blockquote className="text-lg text-chalk leading-relaxed mb-8 font-medium">
                    &ldquo;{q.text}&rdquo;
                  </blockquote>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-sun/20 border border-sun/30 flex items-center justify-center text-xs font-black text-sun">
                      {q.initial}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-chalk">{q.name}</div>
                      <div className="text-xs text-chalk-50">{q.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="divider-h-dark mt-16 mb-10" />
        <Reveal dir="in">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-center">
            <div>
              <div className="text-2xl font-black text-chalk">4.9 / 5</div>
              <div className="text-xs text-chalk-50 mt-0.5">G2 rating</div>
            </div>
            <div className="w-px h-8 bg-chalk-20" />
            <div>
              <div className="text-2xl font-black text-chalk">1,400+</div>
              <div className="text-xs text-chalk-50 mt-0.5">Reviews</div>
            </div>
            <div className="w-px h-8 bg-chalk-20" />
            <div>
              <div className="text-2xl font-black text-chalk">#1</div>
              <div className="text-xs text-chalk-50 mt-0.5">BI platform on G2</div>
            </div>
            <div className="w-px h-8 bg-chalk-20" />
            <div>
              <div className="text-2xl font-black text-chalk">98%</div>
              <div className="text-xs text-chalk-50 mt-0.5">Recommend to peers</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
