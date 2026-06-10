const companies = [
  'Notion', 'Shopify', 'Figma', 'Vercel', 'Linear', 'Stripe', 'Airtable', 'Intercom',
  'Loom', 'Rippling', 'Amplitude', 'Segment', 'Mixpanel', 'Brex', 'Mercury', 'Pendo',
  'Notion', 'Shopify', 'Figma', 'Vercel', 'Linear', 'Stripe', 'Airtable', 'Intercom',
  'Loom', 'Rippling', 'Amplitude', 'Segment', 'Mixpanel', 'Brex', 'Mercury', 'Pendo',
]

export default function CompanyTicker() {
  return (
    <div className="bg-ink py-4 relative overflow-hidden">
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, #0c0c0c, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, #0c0c0c, transparent)' }} />

      <div className="flex items-center gap-1 ticker-wrap">
        <div className="ticker-track">
          {companies.map((c, i) => (
            <div key={i} className="flex items-center gap-8 px-6 shrink-0">
              <span className="text-xs font-bold text-chalk-50 tracking-wide uppercase">{c}</span>
              <span className="w-1 h-1 rounded-full bg-chalk-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
