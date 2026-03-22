import type { FunnelStepType, SectionType } from '../types/builder';

export const FUNNEL_STEP_TEMPLATES: Record<FunnelStepType, SectionType[]> = {
  optin: ['hero', 'features', 'cta'],
  sales: ['hero', 'vsl', 'features', 'testimonials', 'pricing', 'faq', 'cta'],
  order_bump: ['order_bump', 'testimonials', 'cta'],
  upsell: ['upsell', 'features', 'testimonials', 'cta'],
  downsell: ['upsell', 'cta'],
  thank_you: ['thank_you'],
  webinar_reg: ['hero', 'webinar', 'testimonials', 'faq'],
  checkout: ['checkout'],
};

export const FUNNEL_BLUEPRINTS: Array<{
  name: string;
  desc: string;
  steps: FunnelStepType[];
}> = [
  {
    name: 'Classic Sales Funnel',
    desc: 'Opt-in → Sales → Upsell → Thank You',
    steps: ['optin', 'sales', 'upsell', 'thank_you'],
  },
  {
    name: 'Webinar Funnel',
    desc: 'Registration → Sales → Upsell → Thank You',
    steps: ['webinar_reg', 'sales', 'upsell', 'thank_you'],
  },
  {
    name: 'Product Launch',
    desc: 'Sales → Order Bump → Upsell → Downsell → Thank You',
    steps: ['sales', 'order_bump', 'upsell', 'downsell', 'thank_you'],
  },
  {
    name: 'Lead Gen + Checkout',
    desc: 'Opt-in → Checkout → Thank You',
    steps: ['optin', 'checkout', 'thank_you'],
  },
];
