import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

export default function CTA() {
  return (
    <section style={{ backgroundColor: '#ff5c00' }} className="py-28 px-6 relative overflow-hidden">
      {/* Background decoration — large faint numbers */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[400px] font-black leading-none opacity-[0.06] text-white"
          style={{ letterSpacing: '-0.05em' }}>BI</span>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <Reveal dir="in">
          <div className="inline-flex items-center gap-3 mb-8 text-white/70 text-xs font-bold uppercase tracking-[0.2em]">
            <div className="w-8 h-px bg-white/30" />
            Start today
            <div className="w-8 h-px bg-white/30" />
          </div>

          <h2 className="text-5xl md:text-7xl font-black text-white leading-[0.95] tracking-tight mb-6">
            Your data is trying<br />
            to tell you something.
          </h2>

          <p className="text-xl text-white/75 font-medium mb-10 max-w-lg mx-auto">
            12,000 companies already listen. Join them — your first month is completely free.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pricing" className="btn-ink !py-4 !px-10 text-base">
              Start for free <ArrowRight size={17} />
            </Link>
            <Link href="/contact"
              className="inline-flex items-center gap-2 py-4 px-10 rounded-md text-base font-bold text-white border-2 border-white/30 hover:border-white/60 transition-colors">
              Book a demo
            </Link>
          </div>

          <p className="text-sm text-white/50 mt-8 font-medium">
            No credit card &mdash; free for up to 3 data sources
          </p>
        </Reveal>
      </div>
    </section>
  )
}
