import { getTestimonials } from '@/lib/cosmic'
import TestimonialCard from '@/components/TestimonialCard'

export const metadata = {
  title: 'Testimonials - My Product',
  description: 'See what our customers have to say about My Product.'
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text">Customer Stories</h1>
          <p className="text-xl text-gray-600">
            Join thousands of happy customers who love My Product.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <p className="text-center text-gray-500">No testimonials available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}