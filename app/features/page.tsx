import { getFeatures } from '@/lib/cosmic'
import FeatureCard from '@/components/FeatureCard'

export const metadata = {
  title: 'Features - My Product',
  description: 'Discover all the powerful features of My Product.'
}

export default async function FeaturesPage() {
  const features = await getFeatures()

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text">All Features</h1>
          <p className="text-xl text-gray-600">
            Everything you need to take your business to the next level.
          </p>
        </div>

        {features.length === 0 ? (
          <p className="text-center text-gray-500">No features available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}