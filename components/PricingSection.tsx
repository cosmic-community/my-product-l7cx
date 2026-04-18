import PricingCard from '@/components/PricingCard'
import type { PricingTier } from '@/types'

export default function PricingSection({ tiers }: { tiers: PricingTier[] }) {
  if (!tiers || tiers.length === 0) return null

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-brand-100 text-brand-700 font-medium text-sm mb-4">
            Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Simple, <span className="gradient-text">transparent pricing</span>
          </h2>
          <p className="text-xl text-gray-600">
            Choose the perfect plan for your business. No hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  )
}