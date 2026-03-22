export interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaUrl: string;
  layout: 'centered' | 'split' | 'video';
  backgroundType: 'solid' | 'image' | 'video';
  bgColor: string;
  bgImage: string;
  bgVideoUrl?: string;
  heroVideoUrl?: string;
  overlayOpacity: number;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface FeaturesProps {
  headline: string;
  subheadline: string;
  layout: 'grid' | 'list';
  items: FeatureItem[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  ctaText: string;
  popular: boolean;
  features: string[];
}

export interface PricingProps {
  headline: string;
  plans: PricingPlan[];
}

export interface TestimonialItem {
  name: string;
  role?: string;
  text: string;
}

export interface TestimonialsProps {
  headline: string;
  layout: 'grid' | 'masonry';
  items: TestimonialItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQProps {
  headline: string;
  items: FAQItem[];
}

export interface CTAProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaUrl: string;
  bgColor: string;
}

export interface CountdownProps {
  headline: string;
  targetDate: string;
  expiredMessage: string;
  bgColor: string;
}

export interface VSLProps {
  headline: string;
  subheadline: string;
  videoUrl: string;
  ctaText: string;
}

export interface TestimonialCarouselProps {
  headline: string;
  items: TestimonialItem[];
}

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface ImageGalleryProps {
  headline: string;
  columns: number | string;
  images: GalleryImage[];
}

export interface OrderBumpProps {
  headline: string;
  price: string;
  originalPrice: string;
  description: string;
  checkboxLabel: string;
}

export interface UpsellProps {
  headline: string;
  subheadline: string;
  price: string;
  ctaText: string;
  declineText: string;
}

export interface NextStep {
  step: string;
  title: string;
  description: string;
}

export interface ThankYouProps {
  headline: string;
  subheadline: string;
  nextSteps: NextStep[];
  socialShare: boolean;
}

export interface WebinarProps {
  headline: string;
  subheadline: string;
  date: string;
  time: string;
  timezone: string;
  hostName: string;
  hostBio: string;
  bullets: string[];
}

export interface CheckoutProps {
  headline: string;
  productName: string;
  price: string;
  features: string[];
}
