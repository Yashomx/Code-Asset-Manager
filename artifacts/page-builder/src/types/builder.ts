import type {
  HeroProps,
  FeaturesProps,
  PricingProps,
  TestimonialsProps,
  FAQProps,
  CTAProps,
  CountdownProps,
  VSLProps,
  TestimonialCarouselProps,
  ImageGalleryProps,
  OrderBumpProps,
  UpsellProps,
  ThankYouProps,
  WebinarProps,
  CheckoutProps,
} from './sectionProps';

export type SectionType =
  | 'hero'
  | 'features'
  | 'pricing'
  | 'testimonials'
  | 'faq'
  | 'cta'
  | 'countdown'
  | 'vsl'
  | 'testimonial_carousel'
  | 'image_gallery'
  | 'order_bump'
  | 'upsell'
  | 'thank_you'
  | 'webinar'
  | 'checkout';

export type SectionProps =
  | HeroProps
  | FeaturesProps
  | PricingProps
  | TestimonialsProps
  | FAQProps
  | CTAProps
  | CountdownProps
  | VSLProps
  | TestimonialCarouselProps
  | ImageGalleryProps
  | OrderBumpProps
  | UpsellProps
  | ThankYouProps
  | WebinarProps
  | CheckoutProps;

export interface Section {
  id: string;
  type: SectionType;
  props: SectionProps;
}

export interface Page {
  id: string;
  name: string;
  sections: Section[];
}

export interface GlobalTokens {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: string;
  buttonStyle: 'filled' | 'outline';
  shadowStyle: 'none' | 'sm' | 'md' | 'lg';
}

export interface SectionSchemaField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'color' | 'select' | 'image' | 'boolean' | 'array';
  options?: { label: string; value: string }[];
  arraySchema?: SectionSchemaField[];
}

export type PreviewMode = 'desktop' | 'tablet' | 'mobile';

export type FunnelStepType =
  | 'optin'
  | 'sales'
  | 'order_bump'
  | 'upsell'
  | 'downsell'
  | 'thank_you'
  | 'webinar_reg'
  | 'checkout';

export const FUNNEL_STEP_LABELS: Record<FunnelStepType, string> = {
  optin: 'Opt-in',
  sales: 'Sales Page',
  order_bump: 'Order Bump',
  upsell: 'Upsell / OTO',
  downsell: 'Downsell',
  thank_you: 'Thank You',
  webinar_reg: 'Webinar Reg.',
  checkout: 'Checkout',
};

export const FUNNEL_STEP_COLORS: Record<FunnelStepType, string> = {
  optin: '#6366f1',
  sales: '#f59e0b',
  order_bump: '#10b981',
  upsell: '#8b5cf6',
  downsell: '#ef4444',
  thank_you: '#06b6d4',
  webinar_reg: '#ec4899',
  checkout: '#f97316',
};

export interface FunnelStep {
  id: string;
  type: FunnelStepType;
  name: string;
  pageId: string;
  conversionRate: number;
}

export interface Funnel {
  id: string;
  name: string;
  steps: FunnelStep[];
  createdAt: number;
}
