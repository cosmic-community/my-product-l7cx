'use client'

import { useState } from 'react'
import { getMetafieldValue } from '@/lib/cosmic'
import type { FAQ } from '@/types'

export default function FAQItem({ faq }: { faq: FAQ }) {
  const [isOpen, setIsOpen] = useState(false)
  const question = getMetafieldValue(faq.metadata?.question) || faq.title
  const answer = getMetafieldValue(faq.metadata?.answer)
  const category = getMetafieldValue(faq.metadata?.category)

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex-1 pr-4">
          {category && (
            <span className="inline-block text-xs font-medium text-brand-600 bg-brand-50 px-2 py-1 rounded mb-2">
              {category}
            </span>
          )}
          <h3 className="text-lg font-semibold text-gray-900">{question}</h3>
        </div>
        <svg
          className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && answer && (
        <div className="px-6 pb-6 animate-fade-in">
          <div className="pt-2 text-gray-600 leading-relaxed whitespace-pre-wrap">
            {answer}
          </div>
        </div>
      )}
    </div>
  )
}