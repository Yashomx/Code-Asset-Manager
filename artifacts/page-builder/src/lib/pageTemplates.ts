import type { SectionType } from '../types/builder';

export interface TemplateSection {
  type: SectionType;
  props?: Record<string, unknown>;
}

export interface PageTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  sections: TemplateSection[];
}

export const TEMPLATE_CATEGORIES = [
  'All',
  'Landing Page',
  'Lead Gen',
  'Sales',
  'Webinar',
  'Ecommerce',
  'Agency',
] as const;

export const PAGE_TEMPLATES: PageTemplate[] = [
  {
    id: 'classic-sales',
    name: 'Classic Sales Page',
    category: 'Sales',
    description: 'High-converting long-form sales page with social proof and urgency.',
    tags: ['sales', 'conversion', 'popular'],
    sections: [
      { type: 'hero', props: { headline: 'Finally, A Proven System That Gets Results', layout: 'centered', backgroundType: 'solid', bgColor: '#0f172a' } },
      { type: 'vsl', props: { headline: 'Watch This Short Video Before You Decide' } },
      { type: 'features', props: { headline: 'Here\'s Everything You\'ll Get', layout: 'list' } },
      { type: 'testimonials', props: { headline: 'Join 10,000+ Happy Customers', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Choose Your Plan' } },
      { type: 'faq', props: { headline: 'Questions? We\'ve Got Answers' } },
      { type: 'cta', props: { headline: 'Secure Your Spot Now', ctaText: 'Yes, I Want In!' } },
    ],
  },
  {
    id: 'minimal-hero',
    name: 'Minimal Landing',
    category: 'Landing Page',
    description: 'Clean, modern landing page for SaaS or digital products.',
    tags: ['minimal', 'saas', 'clean'],
    sections: [
      { type: 'hero', props: { headline: 'The Smarter Way to Grow Your Business', layout: 'centered', backgroundType: 'gradient' } },
      { type: 'features', props: { headline: 'Built for growth', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'Loved by thousands', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Start for free today', ctaText: 'Get Started Free' } },
    ],
  },
  {
    id: 'lead-gen-ebook',
    name: 'Free Guide / Ebook',
    category: 'Lead Gen',
    description: 'Capture leads with a compelling free resource offer.',
    tags: ['lead gen', 'free offer', 'ebook'],
    sections: [
      { type: 'hero', props: { headline: 'Get The Free Guide: 7 Steps to Double Your Revenue', layout: 'split', ctaText: 'Send Me the Guide!' } },
      { type: 'features', props: { headline: 'What you\'ll learn inside', layout: 'list' } },
      { type: 'testimonials', props: { headline: 'What readers are saying', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Download Your Free Copy Now', ctaText: 'Yes, Send My Guide!' } },
    ],
  },
  {
    id: 'webinar-registration',
    name: 'Webinar Registration',
    category: 'Webinar',
    description: 'Drive registrations for your live or on-demand webinar.',
    tags: ['webinar', 'registration', 'event'],
    sections: [
      { type: 'hero', props: { headline: 'Free Live Masterclass: How to Scale to $10k/Month', layout: 'centered', ctaText: 'Reserve My Free Seat' } },
      { type: 'webinar', props: {} },
      { type: 'features', props: { headline: 'What you\'ll discover in this masterclass', layout: 'list' } },
      { type: 'faq', props: { headline: 'Frequently Asked Questions' } },
    ],
  },
  {
    id: 'product-launch',
    name: 'Product Launch',
    category: 'Ecommerce',
    description: 'Build anticipation and drive sales for a new product.',
    tags: ['launch', 'product', 'ecommerce'],
    sections: [
      { type: 'hero', props: { headline: 'Introducing The Most Powerful Tool You\'ll Ever Use', layout: 'split' } },
      { type: 'features', props: { headline: 'Packed with powerful features', layout: 'alternating' } },
      { type: 'image_gallery', props: { headline: 'See it in action' } },
      { type: 'testimonials', props: { headline: 'Early access members love it', layout: 'grid' } },
      { type: 'countdown', props: { headline: '⚡ Launch Price Ends In:' } },
      { type: 'pricing', props: { headline: 'Lock In Your Launch Discount' } },
      { type: 'cta', props: { headline: 'Get Early Access Now', ctaText: 'Claim My Launch Price' } },
    ],
  },
  {
    id: 'agency-services',
    name: 'Agency / Services',
    category: 'Agency',
    description: 'Showcase your services and attract high-ticket clients.',
    tags: ['agency', 'services', 'b2b'],
    sections: [
      { type: 'hero', props: { headline: 'We Build Funnels That Print Money', layout: 'centered', ctaText: 'Book a Free Strategy Call' } },
      { type: 'features', props: { headline: 'Our Services', layout: 'grid' } },
      { type: 'image_gallery', props: { headline: 'Our Work' } },
      { type: 'testimonials', props: { headline: 'Client Results', layout: 'grid' } },
      { type: 'faq', props: { headline: 'Common Questions' } },
      { type: 'cta', props: { headline: 'Ready to Scale?', ctaText: 'Book Your Free Call' } },
    ],
  },
  {
    id: 'coaching-program',
    name: 'Coaching Program',
    category: 'Agency',
    description: 'Sell high-ticket coaching or consulting packages.',
    tags: ['coaching', 'consulting', 'high ticket'],
    sections: [
      { type: 'hero', props: { headline: 'Transform Your Business in 90 Days — Guaranteed', layout: 'split' } },
      { type: 'vsl', props: { headline: 'Watch My Story (It Might Sound Like Yours)' } },
      { type: 'features', props: { headline: 'What\'s included in the program', layout: 'list' } },
      { type: 'testimonials', props: { headline: 'Client Transformations', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Investment Options' } },
      { type: 'faq', props: { headline: 'Questions Before You Apply' } },
      { type: 'cta', props: { headline: 'Apply for a Strategy Session', ctaText: 'Apply Now — Limited Spots' } },
    ],
  },
  {
    id: 'flash-sale',
    name: 'Flash Sale',
    category: 'Ecommerce',
    description: 'Create urgency with a time-limited flash sale page.',
    tags: ['sale', 'urgency', 'discount'],
    sections: [
      { type: 'countdown', props: { headline: '🔥 FLASH SALE ENDS IN:' } },
      { type: 'hero', props: { headline: 'Up To 70% Off — Today Only', layout: 'centered', ctaText: 'Shop the Sale Now' } },
      { type: 'features', props: { headline: 'What\'s included', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Sale Pricing' } },
      { type: 'testimonials', props: { headline: 'Happy customers', layout: 'testimonial_carousel' as unknown as 'grid' } },
      { type: 'cta', props: { headline: 'Last chance — Sale ends soon!', ctaText: 'Claim My Discount' } },
    ],
  },
  {
    id: 'newsletter',
    name: 'Newsletter Signup',
    category: 'Lead Gen',
    description: 'Grow your email list with a compelling newsletter offer.',
    tags: ['newsletter', 'email', 'list building'],
    sections: [
      { type: 'hero', props: { headline: 'Get Weekly Tips That Grow Your Business', layout: 'centered', ctaText: 'Join Free — No Spam Ever' } },
      { type: 'features', props: { headline: 'What subscribers get', layout: 'grid' } },
      { type: 'testimonial_carousel', props: {} },
      { type: 'cta', props: { headline: 'Join 50,000+ entrepreneurs', ctaText: 'Subscribe Now' } },
    ],
  },
  {
    id: 'online-course',
    name: 'Online Course',
    category: 'Sales',
    description: 'Sell your online course or membership program.',
    tags: ['course', 'education', 'membership'],
    sections: [
      { type: 'hero', props: { headline: 'Master [Skill] From Scratch — Even If You\'re a Complete Beginner', layout: 'centered' } },
      { type: 'vsl', props: { headline: 'See What\'s Inside The Course' } },
      { type: 'features', props: { headline: 'What you\'ll learn', layout: 'list' } },
      { type: 'image_gallery', props: { headline: 'Course curriculum preview' } },
      { type: 'testimonials', props: { headline: 'Student Results', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Enroll Today' } },
      { type: 'faq', props: { headline: 'Your Questions Answered' } },
      { type: 'cta', props: { headline: 'Start Your Transformation Today', ctaText: 'Enroll Now' } },
    ],
  },
  {
    id: 'vsl-squeeze',
    name: 'VSL Squeeze Page',
    category: 'Lead Gen',
    description: 'Video-first opt-in page for high-converting lead capture.',
    tags: ['vsl', 'video', 'squeeze page'],
    sections: [
      { type: 'hero', props: { headline: 'Watch Before This Video Is Taken Down', layout: 'centered', ctaText: 'Watch Now' } },
      { type: 'vsl', props: {} },
      { type: 'countdown', props: { headline: '⚠️ This Training Expires In:' } },
      { type: 'cta', props: { headline: 'Claim Your Free Access Now', ctaText: 'Yes! Give Me Access' } },
    ],
  },
  {
    id: 'saas-landing',
    name: 'SaaS Landing Page',
    category: 'Landing Page',
    description: 'Convert visitors into trial users for your software product.',
    tags: ['saas', 'software', 'tech'],
    sections: [
      { type: 'hero', props: { headline: 'The All-in-One Platform Your Team Will Love', layout: 'split', ctaText: 'Start Free Trial' } },
      { type: 'features', props: { headline: 'Everything you need in one place', layout: 'grid' } },
      { type: 'testimonial_carousel', props: {} },
      { type: 'image_gallery', props: { headline: 'See the dashboard' } },
      { type: 'pricing', props: { headline: 'Simple, transparent pricing' } },
      { type: 'faq', props: { headline: 'Got questions?' } },
      { type: 'cta', props: { headline: 'Start your 14-day free trial', ctaText: 'Start Free Trial' } },
    ],
  },
];
