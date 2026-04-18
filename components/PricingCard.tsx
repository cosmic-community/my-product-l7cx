import { getMetafieldValue } from '@/lib/cosmic'
import type { PricingTier } from '@/types'

export default function PricingCard({ tier }: { tier: PricingTier }) {
  const planName = getMetafieldValue(tier.metadata?.plan_name) || tier.title
  const price = getMetafieldValue(tier.metadata?.price)
  const billingPeriod = getMetafieldValue(tier.metadata?.billing_period)
  const description = getMetafieldValue(tier.metadata?.description)
  const featuresList = getMetafieldValue(tier.metadata?.features_list)
  const ctaText = getMetafieldValue(tier.metadata?.cta_text) || 'Get Started'
  const ctaLink = getMetafieldValue(tier.metadata?.cta_link) || '#'
  const mostPopular = Boolean(tier.metadata?.most_popular)

  const features = featuresList
    ? featuresList.split('\n').map(f => f.trim()).filter(Boolean)
    : []

  return (
    <div className={`relative rounded-2xl p-8 ${mostPopular ? 'bg-gradient-to-br from-brand-600 to-purple-700 text-white shadow-2xl scale-105' : 'bg-white text-gray-900 shadow-sm border border-gray-200'} transition-all duration-300 hover:shadow-xl`}>
      {mostPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-yellow-400 text-gray-900 text-sm font-bold px-4 py-1 rounded-full shadow-lg">
            ⭐ MOST POPULAR
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-2xl font-bold mb-2 ${mostPopular ? 'text-white' : 'text-gray-900'}`}>{planName}</h3>
        {description && (
          <p className={mostPopular ? 'text-brand-100' : 'text-gray-600'}>{description}</p>
        )}
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-2">
          <span className={`text-5xl font-extrabold ${mostPopular ? 'text-white' : 'text-gray-900'}`}>
            {price ? (price.startsWith('$') ? price : `$${price}`) : '$0'}
          </span>
          {billingPeriod && (
            <span className={mostPopular ? 'text-brand-100' : 'text-gray-500'}>
              /{billingPeriod}
            </span>
          )}
        </div>
      </div>

      {features.length > 0 && (
        <ul className="space-y-3 mb-8">
          {features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${mostPopular ? 'text-yellow-300' : 'text-green-500'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className={mostPopular ? 'text-white' : 'text-gray-700'}>{feat}</span>
            </li>
          ))}
        </ul>
      )}

      <a
        href={ctaLink}
        className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
          mostPopular
            ? 'bg-white text-brand-700 hover:bg-gray-100 shadow-lg'
            : 'bg-brand-600 text-white hover:bg-brand-700 shadow-md hover:shadow-lg'
        }`}
      >
        {ctaText}
      </a>
    </div>
  )
}