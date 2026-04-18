export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    title?: string;
    description?: string;
    icon?: string;
    image?: CosmicImage;
    display_order?: number;
  };
}

export interface PricingTier extends CosmicObject {
  type: 'pricing-tiers';
  metadata: {
    plan_name?: string;
    price?: number | string;
    billing_period?: string;
    description?: string;
    features_list?: string;
    cta_text?: string;
    cta_link?: string;
    most_popular?: boolean;
    display_order?: number;
  };
}

export interface FAQ extends CosmicObject {
  type: 'faqs';
  metadata: {
    question?: string;
    answer?: string;
    category?: string;
    display_order?: number;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    customer_name?: string;
    role?: string;
    company?: string;
    testimonial?: string;
    photo?: CosmicImage;
    rating?: number;
    featured?: boolean;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}