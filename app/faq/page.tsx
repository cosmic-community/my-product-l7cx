import { getFAQs } from '@/lib/cosmic'
import FAQItem from '@/components/FAQItem'

export const metadata = {
  title: 'FAQ - My Product',
  description: 'Frequently asked questions about My Product.'
}

export default async function FAQPage() {
  const faqs = await getFAQs()

  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our product.
          </p>
        </div>

        {faqs.length === 0 ? (
          <p className="text-center text-gray-500">No FAQs available yet.</p>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <FAQItem key={faq.id} faq={faq} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}