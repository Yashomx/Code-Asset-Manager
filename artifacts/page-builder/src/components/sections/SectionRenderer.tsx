import React from 'react';
import type { Section } from '../../types/builder';
import type {
  HeroProps,
  FeaturesProps,
  PricingProps,
  CTAProps,
  CountdownProps,
  CheckoutProps,
  TestimonialsProps,
  FAQProps,
  VSLProps,
  TestimonialCarouselProps,
  ImageGalleryProps,
  OrderBumpProps,
  UpsellProps,
  ThankYouProps,
  WebinarProps,
} from '../../types/sectionProps';
import { HeroSection, FeaturesSection, PricingSection } from './CoreSections';
import { CTASection, CountdownSection, CheckoutSection } from './ConversionSections';
import {
  TestimonialsSection,
  FAQSection,
  VSLSection,
  TestimonialCarouselSection,
  ImageGallerySection,
  OrderBumpSection,
  UpsellSection,
  ThankYouSection,
  WebinarSection
} from './ContentSections';

export const SectionRenderer = ({ section }: { section: Section }) => {
  switch (section.type) {
    case 'hero': return <HeroSection props={section.props as HeroProps} />;
    case 'features': return <FeaturesSection props={section.props as FeaturesProps} />;
    case 'pricing': return <PricingSection props={section.props as PricingProps} />;
    case 'cta': return <CTASection props={section.props as CTAProps} />;
    case 'countdown': return <CountdownSection props={section.props as CountdownProps} />;
    case 'checkout': return <CheckoutSection props={section.props as CheckoutProps} />;
    case 'testimonials': return <TestimonialsSection props={section.props as TestimonialsProps} />;
    case 'faq': return <FAQSection props={section.props as FAQProps} />;
    case 'vsl': return <VSLSection props={section.props as VSLProps} />;
    case 'testimonial_carousel': return <TestimonialCarouselSection props={section.props as TestimonialCarouselProps} />;
    case 'image_gallery': return <ImageGallerySection props={section.props as ImageGalleryProps} />;
    case 'order_bump': return <OrderBumpSection props={section.props as OrderBumpProps} />;
    case 'upsell': return <UpsellSection props={section.props as UpsellProps} />;
    case 'thank_you': return <ThankYouSection props={section.props as ThankYouProps} />;
    case 'webinar': return <WebinarSection props={section.props as WebinarProps} />;
    default: return (
      <div className="w-full py-16 px-8 bg-slate-800 border border-dashed border-slate-600 text-center text-slate-400">
        <h3 className="text-xl font-semibold mb-2">{(section as Section).type.toUpperCase()} SECTION</h3>
        <p>Configure this section in the right panel.</p>
      </div>
    );
  }
};
