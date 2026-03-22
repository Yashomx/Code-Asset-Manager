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
  tier: 'free' | 'pro';
  theme: 'dark' | 'light';
  sections: TemplateSection[];
}

export const TEMPLATE_CATEGORIES = [
  'All',
  'Hero',
  'Features',
  'Pricing',
  'Testimonials',
  'CTA',
  'Funnels',
  'Industry',
  'My Saved',
] as const;

export type TemplateCategory = (typeof TEMPLATE_CATEGORIES)[number];

export const PAGE_TEMPLATES: PageTemplate[] = [
  // Hero-focused templates
  {
    id: 'minimal-hero',
    name: 'Minimal Landing',
    category: 'Hero',
    description: 'Clean, modern hero with features and CTA. Perfect for SaaS or digital products.',
    tags: ['minimal', 'saas', 'clean'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'The Smarter Way to Grow Your Business', layout: 'centered', backgroundType: 'solid', bgColor: '#ffffff' } },
      { type: 'features', props: { headline: 'Built for growth', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'Loved by thousands', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Start for free today', ctaText: 'Get Started Free' } },
    ],
  },
  {
    id: 'dark-hero',
    name: 'Bold Dark Hero',
    category: 'Hero',
    description: 'High-impact dark hero for courses, masterminds, and premium offers.',
    tags: ['dark', 'bold', 'premium'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Finally, A Proven System That Gets Results', layout: 'centered', backgroundType: 'solid', bgColor: '#0f172a' } },
      { type: 'features', props: { headline: "Here's Everything You'll Get", layout: 'list' } },
      { type: 'testimonials', props: { headline: 'Join 10,000+ Happy Customers', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Secure Your Spot Now', ctaText: 'Yes, I Want In!' } },
    ],
  },
  {
    id: 'split-hero',
    name: 'Split Hero + VSL',
    category: 'Hero',
    description: 'Split hero layout with video sales letter below for longer sales pages.',
    tags: ['split', 'vsl', 'video'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Transform Your Business in 90 Days — Guaranteed', layout: 'split' } },
      { type: 'vsl', props: { headline: 'Watch My Story (It Might Sound Like Yours)' } },
      { type: 'features', props: { headline: "What's included", layout: 'list' } },
      { type: 'cta', props: { headline: 'Apply for a Strategy Session', ctaText: 'Apply Now' } },
    ],
  },
  {
    id: 'vsl-squeeze',
    name: 'VSL Squeeze Page',
    category: 'Hero',
    description: 'Video-first opt-in page for high-converting lead capture.',
    tags: ['vsl', 'video', 'squeeze page'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Watch Before This Video Is Taken Down', layout: 'centered', ctaText: 'Watch Now' } },
      { type: 'vsl', props: {} },
      { type: 'countdown', props: { headline: '⚠️ This Training Expires In:' } },
      { type: 'cta', props: { headline: 'Claim Your Free Access Now', ctaText: 'Yes! Give Me Access' } },
    ],
  },

  // Features-focused templates
  {
    id: 'features-showcase',
    name: 'Feature Showcase',
    category: 'Features',
    description: 'Grid-first layout to highlight your product or service features.',
    tags: ['features', 'product', 'grid'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'Everything You Need to Succeed', layout: 'centered' } },
      { type: 'features', props: { headline: 'Powerful Features, Simple Interface', layout: 'grid' } },
      { type: 'image_gallery', props: { headline: 'See it in action' } },
      { type: 'testimonials', props: { headline: 'Customers love it', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Try it free for 14 days', ctaText: 'Start Free Trial' } },
    ],
  },
  {
    id: 'app-features',
    name: 'App Landing Page',
    category: 'Features',
    description: 'Drive app downloads with a polished, feature-rich landing page.',
    tags: ['app', 'mobile', 'features'],
    tier: 'pro',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'The App That Makes You 10x More Productive', layout: 'split', ctaText: 'Download Free' } },
      { type: 'features', props: { headline: 'Everything in one app', layout: 'grid' } },
      { type: 'image_gallery', props: { headline: 'Screenshots' } },
      { type: 'testimonials', props: { headline: '⭐️ 4.9 stars — 50,000+ reviews', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Available on iOS & Android', ctaText: 'Download Now — Free' } },
    ],
  },
  {
    id: 'course-curriculum',
    name: 'Course Curriculum',
    category: 'Features',
    description: "Showcase your course curriculum and what students will learn.",
    tags: ['course', 'curriculum', 'education'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: "Master [Skill] From Scratch — Even If You're a Complete Beginner", layout: 'centered' } },
      { type: 'features', props: { headline: "What you'll learn", layout: 'list' } },
      { type: 'image_gallery', props: { headline: 'Course curriculum preview' } },
      { type: 'testimonials', props: { headline: 'Student Results', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Enroll Today', ctaText: 'Enroll Now' } },
    ],
  },

  // Pricing-focused templates
  {
    id: 'saas-pricing',
    name: 'SaaS Pricing Page',
    category: 'Pricing',
    description: 'Convert visitors to paid subscribers with a clean pricing comparison.',
    tags: ['saas', 'pricing', 'subscription'],
    tier: 'pro',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'Simple, Transparent Pricing', layout: 'centered', ctaText: 'Start Free Trial' } },
      { type: 'features', props: { headline: 'Everything included in all plans', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Choose Your Plan' } },
      { type: 'faq', props: { headline: 'Pricing FAQ' } },
      { type: 'cta', props: { headline: 'Start your 14-day free trial', ctaText: 'Get Started Free' } },
    ],
  },
  {
    id: 'product-launch',
    name: 'Product Launch',
    category: 'Pricing',
    description: 'Build anticipation and drive sales with launch pricing and urgency.',
    tags: ['launch', 'product', 'pricing'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: "Introducing The Most Powerful Tool You'll Ever Use", layout: 'split' } },
      { type: 'features', props: { headline: 'Packed with powerful features', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'Early access members love it', layout: 'grid' } },
      { type: 'countdown', props: { headline: '⚡ Launch Price Ends In:' } },
      { type: 'pricing', props: { headline: 'Lock In Your Launch Discount' } },
      { type: 'cta', props: { headline: 'Get Early Access Now', ctaText: 'Claim My Launch Price' } },
    ],
  },
  {
    id: 'membership-site',
    name: 'Membership Site',
    category: 'Pricing',
    description: 'Sell recurring subscriptions and build a community membership.',
    tags: ['membership', 'subscription', 'community'],
    tier: 'pro',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Join The Private Community That Actually Grows Your Business', layout: 'centered', ctaText: 'Join Now' } },
      { type: 'features', props: { headline: "Everything you get as a member", layout: 'list' } },
      { type: 'testimonials', props: { headline: 'Members are getting results', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Pick Your Plan' } },
      { type: 'faq', props: { headline: 'Membership FAQ' } },
      { type: 'cta', props: { headline: 'Start Your Free Trial', ctaText: 'Join The Community' } },
    ],
  },

  // Testimonials-focused templates
  {
    id: 'social-proof-wall',
    name: 'Social Proof Wall',
    category: 'Testimonials',
    description: 'Build credibility with a testimonial-heavy page that converts skeptics.',
    tags: ['social proof', 'testimonials', 'trust'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: "Don't Take Our Word For It — See What 10,000+ Customers Say", layout: 'centered' } },
      { type: 'testimonials', props: { headline: 'Wall of Love', layout: 'masonry' } },
      { type: 'testimonial_carousel', props: { headline: 'Featured Success Stories' } },
      { type: 'features', props: { headline: 'Why they chose us', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Join Thousands of Happy Customers', ctaText: 'Get Started Free' } },
    ],
  },
  {
    id: 'case-study',
    name: 'Client Results / Case Study',
    category: 'Testimonials',
    description: 'Showcase client transformations and results to attract similar clients.',
    tags: ['case study', 'results', 'client'],
    tier: 'pro',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Real Results from Real Clients', layout: 'centered' } },
      { type: 'testimonials', props: { headline: 'Client Success Stories', layout: 'grid' } },
      { type: 'image_gallery', props: { headline: 'Before & After Results' } },
      { type: 'testimonial_carousel', props: { headline: 'More Client Wins' } },
      { type: 'cta', props: { headline: "Want Results Like These?", ctaText: 'Book a Free Call' } },
    ],
  },

  // CTA-focused templates
  {
    id: 'flash-sale',
    name: 'Flash Sale / Urgency',
    category: 'CTA',
    description: 'Create urgency with a time-limited flash sale page.',
    tags: ['sale', 'urgency', 'countdown'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'countdown', props: { headline: '🔥 FLASH SALE ENDS IN:' } },
      { type: 'hero', props: { headline: 'Up To 70% Off — Today Only', layout: 'centered', ctaText: 'Shop the Sale Now' } },
      { type: 'features', props: { headline: "What's included", layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Sale Pricing' } },
      { type: 'testimonials', props: { headline: 'Happy customers', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Last chance — Sale ends soon!', ctaText: 'Claim My Discount' } },
    ],
  },
  {
    id: 'lead-gen-ebook',
    name: 'Free Guide / Lead Magnet',
    category: 'CTA',
    description: 'Capture leads with a compelling free resource offer.',
    tags: ['lead gen', 'free offer', 'ebook'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'Get The Free Guide: 7 Steps to Double Your Revenue', layout: 'split', ctaText: 'Send Me the Guide!' } },
      { type: 'features', props: { headline: "What you'll learn inside", layout: 'list' } },
      { type: 'testimonials', props: { headline: 'What readers are saying', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Download Your Free Copy Now', ctaText: 'Yes, Send My Guide!' } },
    ],
  },
  {
    id: 'newsletter',
    name: 'Newsletter Signup',
    category: 'CTA',
    description: 'Grow your email list with a compelling newsletter offer.',
    tags: ['newsletter', 'email', 'list building'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'Get Weekly Tips That Grow Your Business', layout: 'centered', ctaText: 'Join Free — No Spam Ever' } },
      { type: 'features', props: { headline: 'What subscribers get', layout: 'grid' } },
      { type: 'testimonial_carousel', props: {} },
      { type: 'cta', props: { headline: 'Join 50,000+ entrepreneurs', ctaText: 'Subscribe Now' } },
    ],
  },

  // Funnel templates
  {
    id: 'classic-sales-funnel',
    name: 'Classic Sales Funnel',
    category: 'Funnels',
    description: 'High-converting long-form sales funnel with social proof and urgency.',
    tags: ['sales', 'funnel', 'conversion'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Finally, The System That Guarantees Results', layout: 'centered', backgroundType: 'solid', bgColor: '#0f172a' } },
      { type: 'vsl', props: { headline: 'Watch This Short Video Before You Decide' } },
      { type: 'features', props: { headline: "Here's Everything You'll Get", layout: 'list' } },
      { type: 'testimonials', props: { headline: 'Join 10,000+ Happy Customers', layout: 'grid' } },
      { type: 'pricing', props: { headline: 'Choose Your Plan' } },
      { type: 'faq', props: { headline: "Questions? We've Got Answers" } },
      { type: 'cta', props: { headline: 'Secure Your Spot Now', ctaText: 'Yes, I Want In!' } },
    ],
  },
  {
    id: 'order-funnel',
    name: 'Complete Order Funnel',
    category: 'Funnels',
    description: 'Full funnel with checkout, upsell, and order bump for maximum revenue.',
    tags: ['funnel', 'upsell', 'order bump'],
    tier: 'pro',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Special Limited Offer — 50% Off Today Only', layout: 'centered', ctaText: 'Get The Deal' } },
      { type: 'features', props: { headline: "Here's what you get", layout: 'list' } },
      { type: 'countdown', props: { headline: '⏳ Offer Expires In:' } },
      { type: 'checkout', props: { headline: 'Complete Your Order Below' } },
      { type: 'order_bump', props: { headline: '✅ Add The VIP Upgrade (One-Time Offer)' } },
      { type: 'upsell', props: { headline: 'WAIT! One More Special Offer Before You Go' } },
      { type: 'thank_you', props: { headline: "Your Order is Confirmed!" } },
    ],
  },
  {
    id: 'webinar-registration',
    name: 'Webinar Funnel',
    category: 'Funnels',
    description: 'Drive registrations for your live or on-demand webinar.',
    tags: ['webinar', 'registration', 'event'],
    tier: 'free',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'Free Live Masterclass: How to Scale to $10k/Month', layout: 'centered', ctaText: 'Reserve My Free Seat' } },
      { type: 'webinar', props: {} },
      { type: 'features', props: { headline: "What you'll discover in this masterclass", layout: 'list' } },
      { type: 'faq', props: { headline: 'Frequently Asked Questions' } },
    ],
  },
  {
    id: 'virtual-summit',
    name: 'Virtual Summit',
    category: 'Funnels',
    description: 'Promote and register attendees for a multi-speaker virtual summit.',
    tags: ['summit', 'event', 'speakers'],
    tier: 'pro',
    theme: 'dark',
    sections: [
      { type: 'hero', props: { headline: 'The 2025 Marketing Summit — 3 Days, 30+ Experts', layout: 'centered', bgColor: '#030712', ctaText: 'Reserve My Free Ticket' } },
      { type: 'countdown', props: { headline: '🎟️ Event Starts In:' } },
      { type: 'features', props: { headline: "What you'll discover", layout: 'list' } },
      { type: 'webinar', props: { headline: 'Summit Details' } },
      { type: 'testimonials', props: { headline: 'Past attendees loved it', layout: 'grid' } },
      { type: 'faq', props: { headline: 'Frequently Asked Questions' } },
      { type: 'cta', props: { headline: 'Save Your Seat — 100% Free', ctaText: 'Register Now' } },
    ],
  },

  // Industry templates
  {
    id: 'agency-services',
    name: 'Marketing Agency',
    category: 'Industry',
    description: 'Showcase your agency services and attract high-ticket clients.',
    tags: ['agency', 'marketing', 'b2b'],
    tier: 'free',
    theme: 'dark',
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
    id: 'real-estate-lead',
    name: 'Real Estate Agent',
    category: 'Industry',
    description: 'Capture seller or buyer leads for real estate agents.',
    tags: ['real estate', 'lead gen', 'local business'],
    tier: 'pro',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'Find Out What Your Home Is Worth — Free Instant Report', layout: 'centered', ctaText: 'Get My Free Report' } },
      { type: 'features', props: { headline: 'Why homeowners trust us', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'What our clients say', layout: 'grid' } },
      { type: 'faq', props: { headline: 'Common Questions' } },
      { type: 'cta', props: { headline: 'Ready to Sell Faster?', ctaText: 'Get Started Today' } },
    ],
  },
  {
    id: 'portfolio-freelancer',
    name: 'Freelancer Portfolio',
    category: 'Industry',
    description: 'Showcase your work and attract clients as a freelancer or consultant.',
    tags: ['portfolio', 'freelance', 'design'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'I Build Websites That Convert Visitors Into Customers', layout: 'centered', ctaText: 'View My Work' } },
      { type: 'image_gallery', props: { headline: 'Recent Projects' } },
      { type: 'features', props: { headline: 'My Services', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'Client Love', layout: 'grid' } },
      { type: 'cta', props: { headline: "Let's Work Together", ctaText: 'Get a Free Quote' } },
    ],
  },
  {
    id: 'local-business',
    name: 'Local Business',
    category: 'Industry',
    description: 'Generate leads for local service businesses like dentists, plumbers, and restaurants.',
    tags: ['local', 'small business', 'services'],
    tier: 'free',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'The Best [Service] in [City] — Call Now', layout: 'centered', ctaText: 'Get a Free Quote' } },
      { type: 'features', props: { headline: 'Why Choose Us', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'What Our Customers Say', layout: 'grid' } },
      { type: 'faq', props: { headline: 'Common Questions' } },
      { type: 'cta', props: { headline: 'Ready to Get Started?', ctaText: 'Book Your Appointment' } },
    ],
  },
  {
    id: 'ecommerce-store',
    name: 'Ecommerce Store',
    category: 'Industry',
    description: 'Showcase products and drive purchases with a conversion-focused layout.',
    tags: ['store', 'products', 'ecommerce'],
    tier: 'pro',
    theme: 'light',
    sections: [
      { type: 'hero', props: { headline: 'Premium Quality. Unbeatable Prices.', layout: 'split', ctaText: 'Shop Now' } },
      { type: 'image_gallery', props: { headline: 'Our Best Sellers' } },
      { type: 'features', props: { headline: 'Why Shop With Us', layout: 'grid' } },
      { type: 'testimonials', props: { headline: 'Customer Reviews', layout: 'grid' } },
      { type: 'cta', props: { headline: 'Free Shipping on Orders Over $50', ctaText: 'Start Shopping' } },
    ],
  },
];
