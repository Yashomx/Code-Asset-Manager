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
