import type { SectionType, SectionSchemaField } from '../types/builder';
import type {
  HeroProps, FeaturesProps, PricingProps, TestimonialsProps, FAQProps, CTAProps,
  CountdownProps, VSLProps, TestimonialCarouselProps, ImageGalleryProps,
  OrderBumpProps, UpsellProps, ThankYouProps, WebinarProps, CheckoutProps,
} from '../types/sectionProps';

export const SECTION_DEFAULTS: {
  hero: HeroProps; features: FeaturesProps; pricing: PricingProps;
  testimonials: TestimonialsProps; faq: FAQProps; cta: CTAProps;
  countdown: CountdownProps; vsl: VSLProps; testimonial_carousel: TestimonialCarouselProps;
  image_gallery: ImageGalleryProps; order_bump: OrderBumpProps; upsell: UpsellProps;
  thank_you: ThankYouProps; webinar: WebinarProps; checkout: CheckoutProps;
} = {
  hero: {
    headline: "Turn Your Expertise Into a Thriving Online Business",
    subheadline: "Join 50,000+ entrepreneurs who've used our platform to build 6-figure funnels — no tech skills required.",
    ctaText: "Start Your Free Trial",
    ctaUrl: "#",
    layout: "centered",
    backgroundType: "solid",
    bgColor: "#0f172a",
    bgImage: "",
    overlayOpacity: 50
  },
  features: {
    headline: "Everything you need to scale",
    subheadline: "Powerful tools built for creators, not coders.",
    layout: "grid",
    items: [
      { title: "Drag & Drop Builder", description: "Launch pages in minutes." },
      { title: "1-Click Upsells", description: "Maximize average order value." },
      { title: "A/B Testing", description: "Optimize for conversions easily." }
    ]
  },
  pricing: {
    headline: "Simple, transparent pricing",
    plans: [
      { name: "Starter", price: "$47", period: "/mo", features: ["1 Website", "3 Funnels", "Basic Support"], ctaText: "Get Started", popular: false },
      { name: "Pro", price: "$97", period: "/mo", features: ["3 Websites", "Unlimited Funnels", "Priority Support"], ctaText: "Start Free Trial", popular: true }
    ]
  },
  testimonials: {
    headline: "Don't just take our word for it",
    layout: "grid",
    items: [
      { name: "Sarah J.", role: "Course Creator", text: "This platform doubled my revenue in 30 days." },
      { name: "Mike T.", role: "Coach", text: "The easiest funnel builder I have ever used." }
    ]
  },
  faq: {
    headline: "Frequently Asked Questions",
    items: [
      { question: "Do I need coding skills?", answer: "Not at all! Our drag-and-drop builder is made for beginners." },
      { question: "Can I use my own domain?", answer: "Yes, you can connect unlimited custom domains on the Pro plan." }
    ]
  },
  cta: {
    headline: "Ready to 10x Your Revenue?",
    subheadline: "Join today and get access to all our premium templates.",
    ctaText: "Get Started Now",
    ctaUrl: "#",
    bgColor: "var(--builder-primary)"
  },
  countdown: {
    headline: "⏰ This Special Offer Expires In:",
    targetDate: new Date(Date.now() + 86400000 * 3).toISOString(),
    expiredMessage: "This offer has ended.",
    bgColor: "#1e293b"
  },
  vsl: {
    headline: "Watch This Short Video Before You Leave",
    subheadline: "Discover the 3-step framework to scale your business.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    ctaText: "Yes, Give Me Access!"
  },
  testimonial_carousel: {
    headline: "What our members are saying",
    items: [
      { name: "Alex P.", text: "Incredible value. Highly recommend." },
      { name: "Jessica M.", text: "Game changer for my agency." }
    ]
  },
  image_gallery: {
    headline: "Inside our platform",
    columns: 3,
    images: [
      { url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80", alt: "Dashboard" },
      { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", alt: "Analytics" },
      { url: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=800&q=80", alt: "Editor" }
    ]
  },
  order_bump: {
    headline: "Yes, Add The VIP Audio Pack!",
    price: "$27",
    originalPrice: "$97",
    description: "Get the complete audio recordings of all training modules so you can listen on the go.",
    checkboxLabel: "Add to my order"
  },
  upsell: {
    headline: "WAIT! Special One-Time Offer",
    subheadline: "Don't close this page. Get our premium mastermind access at 80% off.",
    price: "$197",
    ctaText: "Yes, Upgrade My Order Now",
    declineText: "No thanks, I'll pass on this massive discount"
  },
  thank_you: {
    headline: "Order Confirmed!",
    subheadline: "Thank you for your purchase. Your login details have been emailed to you.",
    nextSteps: [
      { step: "1", title: "Check your email", description: "Look for an email from support@us.com." },
      { step: "2", title: "Join the community", description: "Click below to join our private Facebook group." }
    ],
    socialShare: true
  },
  webinar: {
    headline: "Free Masterclass: How to Scale to $10k/mo",
    subheadline: "Without spending a dime on ads.",
    date: "Thursday, Oct 15",
    time: "2:00 PM",
    timezone: "EST",
    hostName: "Jane Doe",
    hostBio: "7-Figure Agency Owner & Coach",
    bullets: ["The exact blueprint I used", "How to automate delivery", "Getting high ticket clients"]
  },
  checkout: {
    headline: "Complete Your Registration",
    productName: "The Mastermind Bundle",
    price: "$997",
    features: ["Full lifetime access", "Private community", "Weekly Q&A calls"]
  }
};

export interface SectionVariant {
  id: string;
  label: string;
  description: string;
  icon: string;
  props: Record<string, unknown>;
}

export const SECTION_VARIANTS: Partial<Record<SectionType, SectionVariant[]>> = {
  hero: [
    { id: 'centered', label: 'Centered', description: 'Full-width centered text and CTA', icon: 'center', props: { layout: 'centered', backgroundType: 'solid' } },
    { id: 'split', label: 'Split', description: 'Text on left, media/image on right', icon: 'split', props: { layout: 'split', backgroundType: 'solid' } },
    { id: 'video', label: 'Video Hero', description: 'Text alongside embedded video', icon: 'video', props: { layout: 'video', backgroundType: 'solid' } },
    { id: 'image-bg', label: 'Image BG', description: 'Full-bleed background image with overlay', icon: 'image', props: { layout: 'centered', backgroundType: 'image' } },
  ],
  features: [
    { id: 'grid', label: 'Grid', description: 'Icon cards in a responsive grid', icon: 'grid', props: { layout: 'grid' } },
    { id: 'list', label: 'List', description: 'Vertical list with checkmarks', icon: 'list', props: { layout: 'list' } },
    { id: 'alternating', label: 'Alternating', description: 'Feature rows alternating left/right', icon: 'alt', props: { layout: 'alternating' } },
  ],
  testimonials: [
    { id: 'grid', label: 'Grid', description: 'Cards in a grid layout', icon: 'grid', props: { layout: 'grid' } },
    { id: 'masonry', label: 'Masonry', description: 'Pinterest-style staggered grid', icon: 'masonry', props: { layout: 'masonry' } },
    { id: 'wall', label: 'Wall', description: 'Compact wall of testimonials', icon: 'wall', props: { layout: 'wall' } },
  ],
  cta: [
    { id: 'brand', label: 'Brand Color', description: 'Uses your primary brand color', icon: 'brand', props: { bgColor: 'var(--builder-primary)' } },
    { id: 'dark', label: 'Dark', description: 'Dark navy background', icon: 'dark', props: { bgColor: '#0f172a' } },
    { id: 'light', label: 'Light', description: 'Light background, dark text', icon: 'light', props: { bgColor: '#f8fafc' } },
    { id: 'gradient', label: 'Gradient', description: 'Gradient from brand to accent', icon: 'gradient', props: { bgColor: 'linear-gradient(135deg, var(--builder-primary), var(--builder-accent))' } },
  ],
  pricing: [
    { id: 'cards', label: 'Cards', description: 'Side-by-side pricing cards', icon: 'cards', props: { layout: 'cards' } },
    { id: 'compact', label: 'Compact', description: 'Stacked compact list', icon: 'compact', props: { layout: 'compact' } },
    { id: 'centered', label: 'Centered', description: 'Single plan, centered focus', icon: 'center', props: { layout: 'centered' } },
  ],
  faq: [
    { id: 'accordion', label: 'Accordion', description: 'Collapsible accordion items', icon: 'accordion', props: { layout: 'accordion' } },
    { id: 'two-col', label: 'Two Column', description: 'Q&A in two columns', icon: 'cols', props: { layout: 'two-col' } },
    { id: 'simple', label: 'Simple List', description: 'Plain visible Q&A list', icon: 'list', props: { layout: 'simple' } },
  ],
  countdown: [
    { id: 'dark', label: 'Dark', description: 'Dark background with large digits', icon: 'dark', props: { bgColor: '#1e293b' } },
    { id: 'brand', label: 'Brand', description: 'Your brand primary color', icon: 'brand', props: { bgColor: 'var(--builder-primary)' } },
    { id: 'red', label: 'Urgent Red', description: 'Red urgency countdown', icon: 'urgent', props: { bgColor: '#991b1b' } },
  ],
  vsl: [
    { id: 'dark', label: 'Dark', description: 'Dark background VSL player', icon: 'dark', props: { bgColor: '#0f172a' } },
    { id: 'light', label: 'Light', description: 'Light background VSL player', icon: 'light', props: { bgColor: '#ffffff' } },
    { id: 'brand', label: 'Brand', description: 'Brand color background', icon: 'brand', props: { bgColor: 'var(--builder-primary)' } },
  ],
  webinar: [
    { id: 'dark', label: 'Dark', description: 'Dark professional webinar page', icon: 'dark', props: { bgColor: '#0f172a' } },
    { id: 'light', label: 'Light', description: 'Clean light registration page', icon: 'light', props: { bgColor: '#f8fafc' } },
    { id: 'brand', label: 'Brand', description: 'Brand-colored webinar page', icon: 'brand', props: { bgColor: 'var(--builder-primary)' } },
  ],
  image_gallery: [
    { id: 'white', label: 'White', description: 'Clean white gallery', icon: 'light', props: { bgColor: '#ffffff' } },
    { id: 'dark', label: 'Dark', description: 'Dark gallery background', icon: 'dark', props: { bgColor: '#0f172a' } },
    { id: 'gray', label: 'Gray', description: 'Subtle gray background', icon: 'gray', props: { bgColor: '#f1f5f9' } },
  ],
  testimonial_carousel: [
    { id: 'white', label: 'White', description: 'Clean white carousel', icon: 'light', props: { bgColor: '#ffffff' } },
    { id: 'light', label: 'Light Gray', description: 'Subtle background carousel', icon: 'gray', props: { bgColor: '#f8fafc' } },
    { id: 'dark', label: 'Dark', description: 'Dark carousel background', icon: 'dark', props: { bgColor: '#0f172a' } },
  ],
  order_bump: [
    { id: 'amber', label: 'Amber', description: 'Warm amber call-to-action', icon: 'brand', props: { bgColor: '#fffbeb' } },
    { id: 'white', label: 'White', description: 'Minimal white background', icon: 'light', props: { bgColor: '#ffffff', style: 'minimal' } },
    { id: 'highlighted', label: 'Highlighted', description: 'Yellow highlighted bump', icon: 'highlight', props: { bgColor: '#fef3c7', style: 'highlighted' } },
  ],
  upsell: [
    { id: 'dark', label: 'Dark', description: 'Bold dark upsell page', icon: 'dark', props: { bgColor: '#0f172a' } },
    { id: 'brand', label: 'Brand', description: 'Brand-colored upsell', icon: 'brand', props: { bgColor: 'var(--builder-primary)' } },
    { id: 'red', label: 'Urgent', description: 'Urgent red upsell', icon: 'urgent', props: { bgColor: '#7f1d1d' } },
  ],
  checkout: [
    { id: 'light', label: 'Light', description: 'Clean light checkout', icon: 'light', props: { bgColor: '#f8fafc' } },
    { id: 'white', label: 'White', description: 'Pure white checkout', icon: 'white', props: { bgColor: '#ffffff' } },
    { id: 'dark', label: 'Dark', description: 'Dark themed checkout', icon: 'dark', props: { bgColor: '#0f172a' } },
  ],
  thank_you: [
    { id: 'white', label: 'White', description: 'Clean white thank you page', icon: 'light', props: { bgColor: '#ffffff' } },
    { id: 'light', label: 'Light Gray', description: 'Subtle light confirmation', icon: 'gray', props: { bgColor: '#f8fafc' } },
    { id: 'brand', label: 'Brand', description: 'Brand-colored celebration', icon: 'brand', props: { bgColor: 'var(--builder-primary)' } },
  ],
};

// Define schemas for the property editor
export const SECTION_SCHEMAS: Record<SectionType, SectionSchemaField[]> = {
  hero: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea' },
    { key: 'ctaText', label: 'CTA Text', type: 'text' },
    { key: 'ctaUrl', label: 'CTA Link', type: 'text' },
    { key: 'layout', label: 'Layout', type: 'select', options: [
      {label: 'Centered', value: 'centered'},
      {label: 'Split (Text + Media)', value: 'split'},
      {label: 'Video Hero (Text + Embedded Video)', value: 'video'}
    ]},
    { key: 'heroVideoUrl', label: 'Hero Video Embed URL (for Video layout)', type: 'text' },
    { key: 'backgroundType', label: 'Background Type', type: 'select', options: [
      {label: 'Solid Color', value: 'solid'},
      {label: 'Image', value: 'image'},
      {label: 'Video', value: 'video'}
    ]},
    { key: 'bgColor', label: 'Bg Color', type: 'color' },
    { key: 'bgImage', label: 'Bg Image URL', type: 'image' },
    { key: 'bgVideoUrl', label: 'Bg Video URL (mp4)', type: 'text' },
    { key: 'overlayOpacity', label: 'Overlay Opacity (0–100)', type: 'text' },
  ],
  features: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea' },
    { key: 'layout', label: 'Layout', type: 'select', options: [{label: 'Grid', value: 'grid'}, {label: 'List', value: 'list'}, {label: 'Alternating', value: 'alternating'}] },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'items', label: 'Features', type: 'array', arraySchema: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'text' }
    ]}
  ],
  pricing: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'layout', label: 'Layout', type: 'select', options: [{label: 'Cards', value: 'cards'}, {label: 'Compact', value: 'compact'}, {label: 'Centered', value: 'centered'}] },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'plans', label: 'Plans', type: 'array', arraySchema: [
      { key: 'name', label: 'Plan Name', type: 'text' },
      { key: 'price', label: 'Price', type: 'text' },
      { key: 'ctaText', label: 'Button Text', type: 'text' },
      { key: 'popular', label: 'Is Popular?', type: 'boolean' }
    ]}
  ],
  testimonials: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'layout', label: 'Layout', type: 'select', options: [{label: 'Grid', value: 'grid'}, {label: 'Masonry', value: 'masonry'}, {label: 'Wall', value: 'wall'}] },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'items', label: 'Testimonials', type: 'array', arraySchema: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'role', label: 'Role/Company', type: 'text' },
      { key: 'text', label: 'Review', type: 'textarea' }
    ]}
  ],
  faq: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'layout', label: 'Layout', type: 'select', options: [{label: 'Accordion', value: 'accordion'}, {label: 'Two Column', value: 'two-col'}, {label: 'Simple List', value: 'simple'}] },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'items', label: 'Questions', type: 'array', arraySchema: [
      { key: 'question', label: 'Question', type: 'text' },
      { key: 'answer', label: 'Answer', type: 'textarea' }
    ]}
  ],
  cta: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'text' },
    { key: 'ctaText', label: 'Button Text', type: 'text' },
    { key: 'ctaUrl', label: 'Button Link', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
  countdown: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'targetDate', label: 'Target Date (ISO)', type: 'text' },
    { key: 'expiredMessage', label: 'Expired Message', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
  vsl: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea' },
    { key: 'videoUrl', label: 'Video Embed URL', type: 'text' },
    { key: 'ctaText', label: 'Button Text', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
  testimonial_carousel: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'items', label: 'Testimonials', type: 'array', arraySchema: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'text', label: 'Review', type: 'textarea' }
    ]}
  ],
  image_gallery: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'columns', label: 'Columns', type: 'select', options: [{label: '2', value: '2'}, {label: '3', value: '3'}, {label: '4', value: '4'}] },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'images', label: 'Images', type: 'array', arraySchema: [
      { key: 'url', label: 'Image URL', type: 'image' },
      { key: 'alt', label: 'Alt Text', type: 'text' }
    ]}
  ],
  order_bump: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'price', label: 'Price', type: 'text' },
    { key: 'originalPrice', label: 'Original Price', type: 'text' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'checkboxLabel', label: 'Checkbox Label', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
  upsell: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea' },
    { key: 'price', label: 'Price', type: 'text' },
    { key: 'ctaText', label: 'Accept Text', type: 'text' },
    { key: 'declineText', label: 'Decline Text', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
  thank_you: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea' },
    { key: 'socialShare', label: 'Show Social Share?', type: 'boolean' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
    { key: 'nextSteps', label: 'Next Steps', type: 'array', arraySchema: [
      { key: 'step', label: 'Step #', type: 'text' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'text' }
    ]}
  ],
  webinar: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subheadline', label: 'Subheadline', type: 'textarea' },
    { key: 'date', label: 'Date', type: 'text' },
    { key: 'time', label: 'Time', type: 'text' },
    { key: 'hostName', label: 'Host Name', type: 'text' },
    { key: 'hostBio', label: 'Host Bio', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
  checkout: [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'productName', label: 'Product Name', type: 'text' },
    { key: 'price', label: 'Price', type: 'text' },
    { key: 'bgColor', label: 'Background Color', type: 'color' },
  ],
};
