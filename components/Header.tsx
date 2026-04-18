'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/80 backdrop-blur-sm'}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <span className="text-xl font-bold gradient-text">My Product</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">Features</Link>
            <Link href="/pricing" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">Pricing</Link>
            <Link href="/testimonials" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">Testimonials</Link>
            <Link href="/faq" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">FAQ</Link>
          </nav>

          <div className="hidden md:block">
            <Link href="/pricing" className="btn-primary text-sm py-2 px-4">Get Started</Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-700"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-4">
              <Link href="/features" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-brand-600 font-medium">Features</Link>
              <Link href="/pricing" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-brand-600 font-medium">Pricing</Link>
              <Link href="/testimonials" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-brand-600 font-medium">Testimonials</Link>
              <Link href="/faq" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-brand-600 font-medium">FAQ</Link>
              <Link href="/pricing" onClick={() => setIsOpen(false)} className="btn-primary text-sm py-2 px-4 w-fit">Get Started</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}