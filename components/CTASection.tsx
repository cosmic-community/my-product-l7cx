import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="container-custom relative">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl mb-10 text-white/90">
            Join thousands of companies already using My Product to grow their business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pricing" className="inline-flex items-center justify-center px-8 py-4 bg-white text-brand-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-xl text-lg">
              Start Your Free Trial
            </Link>
            <Link href="/features" className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transition-colors duration-200 text-lg">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}