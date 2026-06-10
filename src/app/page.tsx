import Hero from '@/components/home/Hero'
import CompanyTicker from '@/components/home/CompanyTicker'
import Metrics from '@/components/home/Metrics'
import Features from '@/components/home/Features'
import DataShowcase from '@/components/home/DataShowcase'
import Testimonials from '@/components/home/Testimonials'
import Pricing from '@/components/home/Pricing'
import CTA from '@/components/home/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompanyTicker />
      <Metrics />
      <Features />
      <DataShowcase />
      <Testimonials />
      <Pricing />
      <CTA />
    </>
  )
}
