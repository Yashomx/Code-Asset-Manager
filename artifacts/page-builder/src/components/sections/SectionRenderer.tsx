import React from 'react';
import { Section } from '../../types/builder';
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
    case 'hero': return <HeroSection props={section.props} />;
    case 'features': return <FeaturesSection props={section.props} />;
    case 'pricing': return <PricingSection props={section.props} />;
    case 'cta': return <CTASection props={section.props} />;
    case 'countdown': return <CountdownSection props={section.props} />;
    case 'checkout': return <CheckoutSection props={section.props} />;
    case 'testimonials': return <TestimonialsSection props={section.props} />;
    case 'faq': return <FAQSection props={section.props} />;
    case 'vsl': return <VSLSection props={section.props} />;
    case 'testimonial_carousel': return <TestimonialCarouselSection props={section.props} />;
    case 'image_gallery': return <ImageGallerySection props={section.props} />;
    case 'order_bump': return <OrderBumpSection props={section.props} />;
    case 'upsell': return <UpsellSection props={section.props} />;
    case 'thank_you': return <ThankYouSection props={section.props} />;
    case 'webinar': return <WebinarSection props={section.props} />;
    default: return (
      <div className="w-full py-16 px-8 bg-slate-800 border border-dashed border-slate-600 text-center text-slate-400">
        <h3 className="text-xl font-semibold mb-2">{(section as Section).type.toUpperCase()} SECTION</h3>
        <p>Configure this section in the right panel.</p>
      </div>
    );
  }
};
