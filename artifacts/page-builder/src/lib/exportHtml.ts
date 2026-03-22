import type { Page, GlobalTokens, SectionProps } from '../types/builder';
import type { FeatureItem, TestimonialItem, PricingPlan, FAQItem, GalleryImage, NextStep } from '../types/sectionProps';

function renderSectionHtml(type: string, props: SectionProps): string {
  const radius = 'var(--builder-radius)';
  const p = props as unknown as Record<string, unknown>;

  switch (type) {
    case 'hero': {
      const hasBgImage = p['backgroundType'] === 'image' && p['bgImage'];
      const bgStyle = hasBgImage
        ? `background-image: url(${p['bgImage']}); background-size: cover; background-position: center;`
        : `background-color: ${p['bgColor'] || 'var(--builder-primary)'};`;
      return `
<section style="min-height:500px;display:flex;align-items:center;justify-content:center;padding:5rem 3rem;position:relative;${bgStyle}">
  ${hasBgImage ? `<div style="position:absolute;inset:0;background:rgba(0,0,0,${(Number(p['overlayOpacity']) || 50) / 100})"></div>` : ''}
  <div style="position:relative;z-index:1;max-width:64rem;margin:0 auto;text-align:center;">
    <h1 style="font-size:3.5rem;font-weight:800;color:#fff;margin-bottom:1.5rem;line-height:1.1;">${p['headline'] || ''}</h1>
    <p style="font-size:1.25rem;color:rgba(255,255,255,0.85);margin-bottom:2.5rem;">${p['subheadline'] || ''}</p>
    ${p['ctaText'] ? `<a href="${p['ctaUrl'] || '#'}" style="display:inline-block;padding:1.25rem 2.5rem;background:#fff;color:#000;font-weight:700;font-size:1.1rem;border-radius:${radius};text-decoration:none;">${p['ctaText']}</a>` : ''}
  </div>
</section>`;
    }

    case 'features': {
      const items = (Array.isArray(p['items']) ? p['items'] : []) as FeatureItem[];
      return `
<section style="padding:5rem 3rem;background:#f8fafc;">
  <div style="max-width:64rem;margin:0 auto;">
    <h2 style="font-size:2.5rem;font-weight:800;text-align:center;color:#0f172a;margin-bottom:1rem;">${p['headline'] || ''}</h2>
    <p style="text-align:center;color:#64748b;font-size:1.1rem;margin-bottom:3rem;">${p['subheadline'] || ''}</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:2rem;">
      ${items.map((item: FeatureItem) => `
      <div style="background:#fff;padding:2rem;border-radius:${radius};border:1px solid #e2e8f0;">
        <h3 style="font-size:1.2rem;font-weight:700;color:#0f172a;margin-bottom:0.75rem;">${item.title || ''}</h3>
        <p style="color:#64748b;">${item.description || ''}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`;
    }

    case 'testimonials': {
      const items = (Array.isArray(p['items']) ? p['items'] : []) as TestimonialItem[];
      return `
<section style="padding:5rem 3rem;background:#fff;">
  <div style="max-width:64rem;margin:0 auto;">
    <h2 style="font-size:2.5rem;font-weight:800;text-align:center;color:#0f172a;margin-bottom:3rem;">${p['headline'] || ''}</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:2rem;">
      ${items.map((item: TestimonialItem) => `
      <div style="background:#f8fafc;padding:2rem;border-radius:${radius};border:1px solid #e2e8f0;">
        <p style="color:#334155;font-style:italic;margin-bottom:1.5rem;">"${item.text || ''}"</p>
        <div style="font-weight:700;color:#0f172a;">${item.name || ''}</div>
        ${item.role ? `<div style="color:#64748b;font-size:0.875rem;">${item.role}</div>` : ''}
      </div>`).join('')}
    </div>
  </div>
</section>`;
    }

    case 'pricing': {
      const plans = (Array.isArray(p['plans']) ? p['plans'] : []) as PricingPlan[];
      return `
<section style="padding:5rem 3rem;background:#fff;">
  <div style="max-width:64rem;margin:0 auto;">
    <h2 style="font-size:2.5rem;font-weight:800;text-align:center;color:#0f172a;margin-bottom:3rem;">${p['headline'] || ''}</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:2rem;align-items:end;">
      ${plans.map((plan: PricingPlan) => `
      <div style="background:#f8fafc;padding:2rem;border-radius:${radius};border:2px solid ${plan.popular ? 'var(--builder-primary)' : '#e2e8f0'};">
        <h3 style="font-size:1.5rem;font-weight:700;color:#0f172a;">${plan.name || ''}</h3>
        <div style="font-size:3rem;font-weight:800;color:#0f172a;margin:1.5rem 0;">${plan.price || ''}<span style="font-size:1rem;color:#64748b;font-weight:400;">${plan.period || ''}</span></div>
        <a href="#" style="display:block;text-align:center;padding:0.875rem;background:var(--builder-primary);color:#fff;font-weight:700;border-radius:${radius};margin-bottom:1.5rem;text-decoration:none;">${plan.ctaText || 'Get Started'}</a>
        <ul style="list-style:none;padding:0;margin:0;color:#475569;">
          ${(plan.features || []).map((f: string) => `<li style="padding:0.5rem 0;border-bottom:1px solid #e2e8f0;">✓ ${f}</li>`).join('')}
        </ul>
      </div>`).join('')}
    </div>
  </div>
</section>`;
    }

    case 'faq': {
      const items = (Array.isArray(p['items']) ? p['items'] : []) as FAQItem[];
      return `
<section style="padding:5rem 3rem;background:#f8fafc;">
  <div style="max-width:48rem;margin:0 auto;">
    <h2 style="font-size:2.5rem;font-weight:800;text-align:center;color:#0f172a;margin-bottom:3rem;">${p['headline'] || ''}</h2>
    <div>
      ${items.map((item: FAQItem, i: number) => `
      <details style="background:#fff;border:1px solid #e2e8f0;border-radius:${radius};margin-bottom:0.75rem;" ${i === 0 ? 'open' : ''}>
        <summary style="padding:1.5rem;font-weight:600;color:#0f172a;cursor:pointer;">${item.question || ''}</summary>
        <div style="padding:0 1.5rem 1.5rem;color:#475569;">${item.answer || ''}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;
    }

    case 'cta': {
      return `
<section style="padding:5rem 3rem;background:${p['bgColor'] || 'var(--builder-primary)'};">
  <div style="max-width:48rem;margin:0 auto;text-align:center;">
    <h2 style="font-size:2.75rem;font-weight:800;color:#fff;margin-bottom:1.5rem;">${p['headline'] || ''}</h2>
    <p style="color:rgba(255,255,255,0.85);font-size:1.2rem;margin-bottom:2.5rem;">${p['subheadline'] || ''}</p>
    ${p['ctaText'] ? `<a href="${p['ctaUrl'] || '#'}" style="display:inline-block;padding:1.25rem 3rem;background:#fff;color:#000;font-weight:800;font-size:1.1rem;border-radius:${radius};text-decoration:none;">${p['ctaText']}</a>` : ''}
  </div>
</section>`;
    }

    case 'vsl': {
      return `
<section style="padding:5rem 3rem;background:#0f172a;">
  <div style="max-width:56rem;margin:0 auto;text-align:center;">
    <h2 style="font-size:2.5rem;font-weight:800;color:#fff;margin-bottom:1rem;">${p['headline'] || ''}</h2>
    <p style="color:#94a3b8;margin-bottom:2.5rem;">${p['subheadline'] || ''}</p>
    ${p['videoUrl'] ? `
    <div style="position:relative;padding-bottom:56.25%;height:0;margin-bottom:2.5rem;border-radius:${radius};overflow:hidden;">
      <iframe src="${p['videoUrl']}" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allowfullscreen></iframe>
    </div>` : ''}
    ${p['ctaText'] ? `<a href="#" style="display:inline-block;padding:1.25rem 3rem;background:var(--builder-primary);color:#fff;font-weight:800;font-size:1.1rem;border-radius:${radius};text-decoration:none;">${p['ctaText']}</a>` : ''}
  </div>
</section>`;
    }

    case 'countdown': {
      return `
<section style="padding:3rem;background:${p['bgColor'] || '#1e293b'};" id="countdown-section">
  <div style="max-width:40rem;margin:0 auto;text-align:center;">
    <h3 style="color:#fff;font-size:1.75rem;font-weight:700;margin-bottom:1.5rem;">${p['headline'] || ''}</h3>
    <div id="countdown-timer" style="display:flex;justify-content:center;gap:1.5rem;color:#fff;font-size:3rem;font-weight:800;"></div>
  </div>
</section>
<script>
(function() {
  var target = new Date('${p['targetDate'] || ''}').getTime();
  function updateTimer() {
    var now = Date.now();
    var d = target - now;
    if (d < 0) { document.getElementById('countdown-timer').innerHTML = '<span>${p['expiredMessage'] || 'Offer expired'}</span>'; return; }
    var days = Math.floor(d / 86400000);
    var hours = Math.floor((d % 86400000) / 3600000);
    var mins = Math.floor((d % 3600000) / 60000);
    var secs = Math.floor((d % 60000) / 1000);
    document.getElementById('countdown-timer').innerHTML =
      '<div><div>' + String(days).padStart(2,'0') + '</div><div style="font-size:.75rem;opacity:.7">DAYS</div></div>' +
      '<div><div>' + String(hours).padStart(2,'0') + '</div><div style="font-size:.75rem;opacity:.7">HRS</div></div>' +
      '<div><div>' + String(mins).padStart(2,'0') + '</div><div style="font-size:.75rem;opacity:.7">MIN</div></div>' +
      '<div><div>' + String(secs).padStart(2,'0') + '</div><div style="font-size:.75rem;opacity:.7">SEC</div></div>';
  }
  updateTimer();
  setInterval(updateTimer, 1000);
})();
</script>`;
    }

    case 'webinar': {
      const bullets = (Array.isArray(p['bullets']) ? p['bullets'] : []) as string[];
      return `
<section style="padding:5rem 3rem;background:#0f172a;">
  <div style="max-width:64rem;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;">
    <div>
      <h2 style="font-size:2.5rem;font-weight:800;color:#fff;margin-bottom:1rem;">${p['headline'] || ''}</h2>
      <p style="color:#94a3b8;margin-bottom:2rem;">${p['subheadline'] || ''}</p>
      <div style="color:#fff;margin-bottom:2rem;">
        <strong>${p['date'] || ''}</strong> at <strong>${p['time'] || ''} ${p['timezone'] || ''}</strong>
      </div>
      <ul style="list-style:none;padding:0;color:#94a3b8;">
        ${bullets.map((b: string) => `<li style="padding:0.5rem 0;">✓ ${b}</li>`).join('')}
      </ul>
    </div>
    <div style="background:#fff;padding:2rem;border-radius:${radius};">
      <h3 style="color:#0f172a;margin-bottom:1.5rem;">Register Now</h3>
      <form>
        <input type="text" placeholder="Your Name" style="width:100%;padding:0.75rem;border:1px solid #e2e8f0;border-radius:0.5rem;margin-bottom:1rem;box-sizing:border-box;" /><br>
        <input type="email" placeholder="Your Email" style="width:100%;padding:0.75rem;border:1px solid #e2e8f0;border-radius:0.5rem;margin-bottom:1rem;box-sizing:border-box;" /><br>
        <button type="submit" style="width:100%;padding:1rem;background:var(--builder-primary);color:#fff;font-weight:700;border:none;border-radius:${radius};cursor:pointer;">Reserve My Seat →</button>
      </form>
    </div>
  </div>
</section>`;
    }

    case 'thank_you': {
      const nextSteps = (Array.isArray(p['nextSteps']) ? p['nextSteps'] : []) as NextStep[];
      return `
<section style="padding:5rem 3rem;background:#fff;">
  <div style="max-width:40rem;margin:0 auto;text-align:center;">
    <div style="width:5rem;height:5rem;background:#dcfce7;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 2rem;font-size:2rem;">✓</div>
    <h1 style="font-size:3rem;font-weight:800;color:#0f172a;margin-bottom:1rem;">${p['headline'] || ''}</h1>
    <p style="color:#475569;font-size:1.2rem;">${p['subheadline'] || ''}</p>
    ${nextSteps.length ? `
    <div style="margin-top:3rem;text-align:left;">
      ${nextSteps.map((s: NextStep) => `
      <div style="display:flex;gap:1rem;padding:1.25rem;background:#f8fafc;border-radius:${radius};margin-bottom:1rem;">
        <div style="width:2.5rem;height:2.5rem;background:var(--builder-primary);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;shrink:0;">${s.step}</div>
        <div><strong>${s.title}</strong><br><span style="color:#64748b;font-size:.875rem;">${s.description}</span></div>
      </div>`).join('')}
    </div>` : ''}
  </div>
</section>`;
    }

    case 'order_bump': {
      return `
<section style="padding:2rem 3rem;background:#fffbeb;">
  <div style="max-width:40rem;margin:0 auto;">
    <div style="border:2px dashed #f59e0b;padding:1.5rem;border-radius:${radius};background:#fff;">
      <div style="display:flex;gap:1rem;align-items:start;">
        <input type="checkbox" id="orderbump" style="margin-top:4px;" />
        <label for="orderbump">
          <span style="background:#fbbf24;color:#78350f;font-size:0.75rem;font-weight:700;padding:2px 8px;border-radius:999px;margin-right:8px;">SPECIAL ADD-ON</span>
          <span style="text-decoration:line-through;color:#94a3b8;">${p['originalPrice'] || ''}</span>
          <strong style="color:#16a34a;margin-left:8px;">${p['price'] || ''}</strong>
          <div style="font-weight:700;color:#0f172a;margin:0.5rem 0;">${p['headline'] || ''}</div>
          <div style="color:#64748b;font-size:0.875rem;">${p['description'] || ''}</div>
        </label>
      </div>
    </div>
  </div>
</section>`;
    }

    case 'upsell': {
      return `
<section style="padding:5rem 3rem;background:#0f172a;">
  <div style="max-width:40rem;margin:0 auto;text-align:center;">
    <h2 style="font-size:3rem;font-weight:800;color:#fff;margin-bottom:1rem;">${p['headline'] || ''}</h2>
    <p style="color:#94a3b8;font-size:1.2rem;margin-bottom:2rem;">${p['subheadline'] || ''}</p>
    <div style="font-size:3.5rem;font-weight:800;color:#fff;margin-bottom:2rem;">${p['price'] || ''}</div>
    <a href="#" style="display:block;padding:1.25rem;background:var(--builder-primary);color:#fff;font-weight:800;font-size:1.1rem;border-radius:${radius};text-decoration:none;margin-bottom:1.5rem;">${p['ctaText'] || ''}</a>
    <a href="#" style="color:#64748b;font-size:0.875rem;text-decoration:underline;">${p['declineText'] || ''}</a>
  </div>
</section>`;
    }

    case 'image_gallery': {
      const images = (Array.isArray(p['images']) ? p['images'] : []) as GalleryImage[];
      const cols = Number(p['columns']) || 3;
      return `
<section style="padding:5rem 3rem;background:#fff;">
  <div style="max-width:64rem;margin:0 auto;">
    ${p['headline'] ? `<h2 style="font-size:2.5rem;font-weight:800;text-align:center;color:#0f172a;margin-bottom:3rem;">${p['headline']}</h2>` : ''}
    <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:1rem;">
      ${images.map((img: GalleryImage) => img.url ? `<div style="aspect-ratio:1;overflow:hidden;border-radius:${radius};"><img src="${img.url}" alt="${img.alt || ''}" style="width:100%;height:100%;object-fit:cover;" /></div>` : '').join('')}
    </div>
  </div>
</section>`;
    }

    case 'testimonial_carousel': {
      const items = (Array.isArray(p['items']) ? p['items'] : []) as TestimonialItem[];
      return `
<section style="padding:5rem 3rem;background:#fff;">
  <div style="max-width:40rem;margin:0 auto;text-align:center;">
    <h2 style="font-size:2.5rem;font-weight:800;color:#0f172a;margin-bottom:3rem;">${p['headline'] || ''}</h2>
    ${items.map((item: TestimonialItem, i: number) => `
    <div style="${i > 0 ? 'display:none;' : ''}background:#f8fafc;padding:3rem;border-radius:${radius};margin-bottom:1rem;">
      <p style="font-size:1.25rem;font-style:italic;color:#334155;">"${item.text || ''}"</p>
      <div style="margin-top:1.5rem;font-weight:700;color:#0f172a;">${item.name || ''}</div>
    </div>`).join('')}
  </div>
</section>`;
    }

    case 'checkout': {
      const features = (Array.isArray(p['features']) ? p['features'] : []) as string[];
      return `
<section style="padding:5rem 3rem;background:#f8fafc;">
  <div style="max-width:56rem;margin:0 auto;">
    <h2 style="font-size:2.5rem;font-weight:800;text-align:center;color:#0f172a;margin-bottom:3rem;">${p['headline'] || ''}</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem;">
      <div style="background:#fff;padding:2rem;border-radius:${radius};border:1px solid #e2e8f0;">
        <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:1.5rem;">Order Summary</h3>
        <div style="display:flex;justify-content:space-between;padding:1rem 0;border-bottom:1px solid #e2e8f0;"><span>${p['productName'] || ''}</span><strong>${p['price'] || ''}</strong></div>
        <ul style="list-style:none;padding:0;margin-top:1rem;color:#475569;font-size:0.875rem;">
          ${features.map((f: string) => `<li style="padding:0.25rem 0;">✓ ${f}</li>`).join('')}
        </ul>
      </div>
      <div style="background:#fff;padding:2rem;border-radius:${radius};border:1px solid #e2e8f0;">
        <h3 style="font-size:1.25rem;font-weight:700;margin-bottom:1.5rem;">Payment</h3>
        <form>
          <input type="email" placeholder="Email" style="width:100%;padding:0.75rem;border:1px solid #e2e8f0;border-radius:0.5rem;margin-bottom:1rem;box-sizing:border-box;" /><br>
          <input type="text" placeholder="Card number" style="width:100%;padding:0.75rem;border:1px solid #e2e8f0;border-radius:0.5rem;margin-bottom:1rem;box-sizing:border-box;" /><br>
          <button type="submit" style="width:100%;padding:1rem;background:var(--builder-primary);color:#fff;font-weight:700;border:none;border-radius:${radius};cursor:pointer;">Complete Purchase – ${p['price'] || ''}</button>
        </form>
      </div>
    </div>
  </div>
</section>`;
    }

    default:
      return `<section style="padding:3rem;background:#f8fafc;text-align:center;"><h2>${type}</h2></section>`;
  }
}

export function exportPageAsHtml(page: Page, tokens: GlobalTokens): string {
  const sectionsHtml = page.sections.map(s => renderSectionHtml(s.type, s.props)).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.name}</title>
  <style>
    :root {
      --builder-primary: ${tokens.primaryColor};
      --builder-secondary: ${tokens.secondaryColor};
      --builder-accent: ${tokens.accentColor};
      --builder-font-heading: "${tokens.headingFont}", sans-serif;
      --builder-font-body: "${tokens.bodyFont}", sans-serif;
      --builder-radius: ${tokens.borderRadius};
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: var(--builder-font-body);
      line-height: 1.6;
      color: #0f172a;
      background: #fff;
    }
    h1, h2, h3, h4, h5, h6 { font-family: var(--builder-font-heading); line-height: 1.15; }
    img { max-width: 100%; height: auto; display: block; }
    @media (max-width: 768px) {
      section { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
      [style*="grid-template-columns:1fr 1fr"] { grid-template-columns: 1fr !important; }
    }
  </style>
</head>
<body>
${sectionsHtml}
</body>
</html>`.trim();
}
