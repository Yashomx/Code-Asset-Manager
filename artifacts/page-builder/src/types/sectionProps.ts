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
  layout: 'grid' | 'list' | 'alternating';
  items: FeatureItem[];
  bgColor?: string;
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
  layout?: 'cards' | 'compact' | 'centered';
  bgColor?: string;
}

export interface TestimonialItem {
  name: string;
  role?: string;
  text: string;
}

export interface TestimonialsProps {
  headline: string;
  layout: 'grid' | 'masonry' | 'wall';
  items: TestimonialItem[];
  bgColor?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQProps {
  headline: string;
  items: FAQItem[];
  layout?: 'accordion' | 'two-col' | 'simple';
  bgColor?: string;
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
  bgColor?: string;
}

export interface TestimonialCarouselProps {
  headline: string;
  items: TestimonialItem[];
  bgColor?: string;
}

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface ImageGalleryProps {
  headline: string;
  columns: number | string;
  images: GalleryImage[];
  bgColor?: string;
}

export interface OrderBumpProps {
  headline: string;
  price: string;
  originalPrice: string;
  description: string;
  checkboxLabel: string;
  style?: 'default' | 'highlighted' | 'minimal';
  bgColor?: string;
}

export interface UpsellProps {
  headline: string;
  subheadline: string;
  price: string;
  ctaText: string;
  declineText: string;
  bgColor?: string;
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
  bgColor?: string;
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
  bgColor?: string;
}

export interface CheckoutProps {
  headline: string;
  productName: string;
  price: string;
  features: string[];
  bgColor?: string;
}
