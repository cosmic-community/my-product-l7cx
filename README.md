# My Product - SaaS Landing Page

![App Preview](https://imgix.cosmicjs.com/100da2d0-3b69-11f1-8948-413c2f327982-autopilot-photo-1438761681033-6461ffad8d80-1776545785207.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern SaaS landing page built with Next.js 16 and Cosmic CMS, featuring dynamic content sections for features, pricing, FAQs, and testimonials.

## Features

- ⭐ Dynamic features showcase with icons
- 💰 Flexible pricing tiers with "Most Popular" highlights
- 💬 Customer testimonials with ratings
- ❓ Categorized FAQ section
- 📱 Fully responsive design
- ⚡ Server-side rendering with Next.js 16
- 🎨 Beautiful Tailwind CSS styling

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e3ef9ce8787a5bd2e1ca77&clone_repository=69e3f0a1e8787a5bd2e1cabc)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials.
>
> User instructions: A SaaS landing page with features, pricing tiers, FAQ, and testimonials"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Product". The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, faqs, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type. A SaaS landing page with features, pricing tiers, FAQ, and testimonials

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic CMS SDK

## Getting Started

### Prerequisites

- Bun (recommended) or Node.js 18+
- A Cosmic account and bucket

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (automatically configured)
4. Run the development server:
   ```bash
   bun run dev
   ```

## Cosmic SDK Examples

```typescript
// Fetch features
const features = await cosmic.objects
  .find({ type: 'features' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch pricing tiers
const tiers = await cosmic.objects
  .find({ type: 'pricing-tiers' })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with four object types: features, pricing-tiers, faqs, and testimonials. All content is fetched server-side for optimal performance.

## Deployment Options

- **Vercel**: One-click deploy (recommended for Next.js)
- **Netlify**: Full Next.js support

<!-- README_END -->