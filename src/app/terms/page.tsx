import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Lumen Analytics Terms of Service — the terms that govern your use of the Lumen platform.',
}

const sections = [
  { title: '1. Acceptance', body: 'By accessing or using Lumen, you agree to these Terms of Service. If you are using Lumen on behalf of a company, you represent that you have authority to bind that company. Use of our services constitutes acceptance of these terms.' },
  { title: '2. Description of Services', body: 'Lumen is a business intelligence and analytics platform that allows users to connect data sources, build dashboards, and generate insights. Features vary by plan as described on our pricing page. We reserve the right to modify features with notice.' },
  { title: '3. Account Responsibilities', body: 'You are responsible for maintaining the security of your account credentials, all activity that occurs under your account, ensuring users comply with these terms, and keeping contact and billing information current.' },
  { title: '4. Acceptable Use', body: 'You may not use Lumen to violate any law or regulation, process data for which you lack appropriate rights or consent, attempt to reverse-engineer or compromise our systems, scrape or systematically extract data from the platform, or resell access without written authorization.' },
  { title: '5. Payment and Subscription', body: 'Paid plans are billed monthly or annually as selected. All fees are non-refundable except as required by law. We may adjust pricing with 30 days\' notice. Non-payment may result in service suspension. All prices are in USD.' },
  { title: '6. Data Ownership', body: 'You own all data you bring into Lumen. We claim no ownership over your business data. Upon account cancellation, we will return or delete your data within 30 days as requested. See our Privacy Policy for details on data handling.' },
  { title: '7. Intellectual Property', body: 'Lumen retains all rights to the platform, software, and Lumen-owned intellectual property. You receive a limited, non-exclusive, non-transferable license to use the platform during your subscription. Nothing in these terms transfers ownership of Lumen IP.' },
  { title: '8. Limitation of Liability', body: 'Lumen\'s total liability shall not exceed the fees paid in the 12 months preceding the claim. We are not liable for indirect, incidental, or consequential damages. Our platform is provided "as is" without warranties of any kind beyond those expressly stated.' },
  { title: '9. Governing Law', body: 'These terms are governed by the laws of the State of New York. Disputes will be resolved through binding arbitration in New York, NY, except that either party may seek injunctive relief in any court of competent jurisdiction.' },
  { title: '10. Contact', body: 'Legal questions may be directed to legal@lumenhq.io or Lumen Analytics, Inc., 180 Maiden Lane, Floor 14, New York, NY 10038.' },
]

export default function TermsPage() {
  return (
    <div className="pt-[60px]">
      <section className="bg-paper py-20 px-6 max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-sun mb-6 w-fit">Legal</div>
          <h1 className="text-4xl md:text-5xl font-black text-ink mb-4">Terms of Service</h1>
          <p className="text-ink-40 font-medium mb-12">Last updated: January 1, 2025</p>
        </Reveal>
        <div className="space-y-10">
          {sections.map(s => (
            <Reveal key={s.title}>
              <h2 className="text-base font-black text-ink mb-3">{s.title}</h2>
              <p className="text-sm text-ink-40 leading-relaxed font-medium">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
