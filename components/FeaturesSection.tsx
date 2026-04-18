import FeatureCard from '@/components/FeatureCard'
import type { Feature } from '@/types'

export default function FeaturesSection({ features }: { features: Feature[] }) {
  if (!features || features.length === 0) return null

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-brand-100 text-brand-700 font-medium text-sm mb-4">
            Features
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need to <span className="gradient-text">succeed</span>
          </h2>
          <p className="text-xl text-gray-600">
            Powerful features designed to help your team work smarter, not harder.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}