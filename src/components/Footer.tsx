import Link from 'next/link'
import { BarChart2 } from 'lucide-react'

const cols = [
  { title: 'Product',  links: [{ l: 'Features', h: '/features' }, { l: 'Pricing', h: '/pricing' }, { l: 'Changelog', h: '/about' }, { l: 'Roadmap', h: '/about' }] },
  { title: 'Use cases', links: [{ l: 'Finance teams', h: '/features' }, { l: 'Marketing', h: '/features' }, { l: 'Operations', h: '/features' }, { l: 'Product', h: '/features' }] },
  { title: 'Company',  links: [{ l: 'About', h: '/about' }, { l: 'Blog', h: '/about' }, { l: 'Careers', h: '/about' }, { l: 'Contact', h: '/contact' }] },
  { title: 'Legal',    links: [{ l: 'Privacy', h: '/privacy' }, { l: 'Terms', h: '/terms' }, { l: 'Security', h: '/features' }, { l: 'Cookies', h: '/privacy' }] },
]

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-ink-15">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-sun rounded flex items-center justify-center">
                <BarChart2 size={13} className="text-white" />
              </div>
              <span className="text-sm font-black tracking-tight text-ink">Lumen</span>
            </Link>
            <p className="text-xs text-ink-40 leading-relaxed mb-4">Business intelligence for teams that move fast.</p>
            <div className="text-[10px] text-ink-40/50">SOC 2 Type II certified</div>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div className="text-[10px] font-black uppercase tracking-[0.15em] text-ink-40/50 mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l.l}>
                    <Link href={l.h} className="text-xs text-ink-40 hover:text-ink transition-colors font-medium">{l.l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="divider-h mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-40/50">
          <span>&copy; {new Date().getFullYear()} Lumen Analytics, Inc. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-ink-40 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-ink-40 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
