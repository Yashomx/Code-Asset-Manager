import { GlobalTokens } from '../types/builder';

export function applyGlobalTokens(tokens: GlobalTokens) {
  const root = document.documentElement;
  
  root.style.setProperty('--builder-primary', tokens.primaryColor);
  root.style.setProperty('--builder-secondary', tokens.secondaryColor);
  root.style.setProperty('--builder-accent', tokens.accentColor);
  
  // Font variables
  root.style.setProperty('--builder-font-heading', `"${tokens.headingFont}", sans-serif`);
  root.style.setProperty('--builder-font-body', `"${tokens.bodyFont}", sans-serif`);
  
  root.style.setProperty('--builder-radius', tokens.borderRadius);
  
  // Update shadcn primary root colors for consistency in preview
  // Convert hex to space separated hsl for tailwind compatibility if needed, 
  // but since we render sections in isolated ways, var(--builder-primary) is used directly inside sections.
}
