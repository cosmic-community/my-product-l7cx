import { getPricingTiers } from '@/lib/cosmic'
import PricingCard from '@/components/PricingCard'

export const metadata = {
  title: 'Pricing - My Product',
  description: 'Simple, transparent pricing for teams of all sizes.'
}

export default async function PricingPage() {
  const tiers = await getPricingTiers()

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text">Pricing Plans</h1>
          <p className="text-xl text-gray-600">
            Choose the perfect plan for your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        {tiers.length === 0 ? (
          <p className="text-center text-gray-500">No pricing tiers available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier) => (
              <PricingCard key={tier.id} tier={tier} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}