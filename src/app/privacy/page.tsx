import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Lumen Analytics Privacy Policy — how we collect, use, and protect your data.',
}

const sections = [
  { title: '1. Information We Collect', body: 'We collect information you provide when creating an account or using our services — including name, email, company details, and billing information. We also collect usage data through cookies and analytics tools, including pages viewed, features used, and session duration.' },
  { title: '2. How We Use Your Information', body: 'We use collected information to provide and improve our analytics services, process payments, respond to support requests, send product updates and marketing communications (which you may opt out of at any time), and comply with legal obligations.' },
  { title: '3. Data Connected to Our Platform', body: 'When you connect data sources to Lumen, we process that data solely to provide you with analytics and insights. We do not use your business data to train our models or share it with third parties. All connected data is encrypted at rest and in transit.' },
  { title: '4. Data Sharing', body: 'We do not sell your personal information. We may share data with infrastructure providers (AWS, Snowflake) and analytics tools that help us operate the platform. All subprocessors are contractually bound to handle data securely and are listed in our Trust Center.' },
  { title: '5. Data Retention', body: 'Account data is retained for the duration of your subscription and 90 days after cancellation. Connected business data is deleted within 30 days of disconnecting a source. You may request immediate deletion at any time.' },
  { title: '6. Your Rights', body: 'You have the right to access, correct, export, or delete your personal data. EU/UK users have additional rights under GDPR/UK GDPR including the right to restrict processing and object to automated decision-making. Contact privacy@lumenhq.io to exercise any of these rights.' },
  { title: '7. Security', body: 'Lumen maintains SOC 2 Type II certification. We use AES-256 encryption at rest, TLS 1.2+ in transit, and conduct annual penetration tests. A full security overview is available at our Trust Center.' },
  { title: '8. Contact', body: 'Questions about this Privacy Policy? Contact privacy@lumenhq.io or write to: Lumen Analytics, Inc., 180 Maiden Lane, Floor 14, New York, NY 10038.' },
]

export default function PrivacyPage() {
  return (
    <div className="pt-[60px]">
      <section className="bg-paper py-20 px-6 max-w-3xl mx-auto">
        <Reveal>
          <div className="badge-sun mb-6 w-fit">Legal</div>
          <h1 className="text-4xl md:text-5xl font-black text-ink mb-4">Privacy Policy</h1>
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
