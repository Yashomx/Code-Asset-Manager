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

export interface Section {
  id: string;
  type: SectionType;
  props: Record<string, any>;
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
  borderRadius: string; // '0', '0.25rem', '0.5rem', '9999px'
  buttonStyle: 'filled' | 'outline';
  shadowStyle: 'none' | 'sm' | 'md' | 'lg';
}

export interface SectionSchemaField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'color' | 'select' | 'image' | 'boolean' | 'array';
  options?: { label: string; value: string }[];
  arraySchema?: SectionSchemaField[]; // For objects inside arrays (like features)
}

export type PreviewMode = 'desktop' | 'tablet' | 'mobile';
