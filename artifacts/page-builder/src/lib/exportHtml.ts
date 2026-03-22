import { Page, GlobalTokens } from '../types/builder';

export function exportPageAsHtml(page: Page, tokens: GlobalTokens): string {
  // In a real scenario, this would import ReactDomServer and render the sections to static markup.
  // For Phase 1, we generate a highly structured placeholder string that represents the export.
  
  const cssVars = `
    :root {
      --builder-primary: ${tokens.primaryColor};
      --builder-secondary: ${tokens.secondaryColor};
      --builder-accent: ${tokens.accentColor};
      --builder-font-heading: "${tokens.headingFont}", sans-serif;
      --builder-font-body: "${tokens.bodyFont}", sans-serif;
      --builder-radius: ${tokens.borderRadius};
    }
  `;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exported Page</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>${cssVars}</style>
    <style>
      body { font-family: var(--builder-font-body); }
      h1, h2, h3, h4, h5, h6 { font-family: var(--builder-font-heading); }
    </style>
</head>
<body class="bg-slate-50 text-slate-900">
    <div id="root">
        <!-- Rendered Sections: ${page.sections.length} -->
        ${page.sections.map(s => `
        <section id="${s.id}" data-type="${s.type}" class="py-16 px-4">
            <div class="max-w-6xl mx-auto text-center">
                <h2 class="text-4xl font-bold mb-4">${s.props.headline || ''}</h2>
                <p class="text-lg opacity-80">${s.props.subheadline || ''}</p>
            </div>
        </section>
        `).join('\n')}
    </div>
    <script>
      // Bundled interactive scripts would go here
      console.log('Page loaded');
    </script>
</body>
</html>
  `.trim();
}
