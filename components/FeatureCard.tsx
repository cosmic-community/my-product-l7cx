import { getMetafieldValue } from '@/lib/cosmic'
import type { Feature } from '@/types'

export default function FeatureCard({ feature }: { feature: Feature }) {
  const title = getMetafieldValue(feature.metadata?.title) || feature.title
  const description = getMetafieldValue(feature.metadata?.description)
  const icon = getMetafieldValue(feature.metadata?.icon)
  const image = feature.metadata?.image

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {image?.imgix_url ? (
        <div className="mb-6 rounded-xl overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={200}
            className="w-full h-40 object-cover"
          />
        </div>
      ) : icon ? (
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-3xl mb-6">
          {icon}
        </div>
      ) : (
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      )}

      <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
      {description && <p className="text-gray-600 leading-relaxed">{description}</p>}
    </div>
  )
}