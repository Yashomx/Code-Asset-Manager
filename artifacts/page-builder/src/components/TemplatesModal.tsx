import React, { useState } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { PAGE_TEMPLATES, TEMPLATE_CATEGORIES } from '../lib/pageTemplates';
import type { PageTemplate } from '../lib/pageTemplates';
import { SECTION_DEFAULTS } from '../lib/sectionDefaults';
import { X, Search, LayoutTemplate, Layers, RefreshCw, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';
import type { Section, SectionType } from '../types/builder';

function SectionWireframe({ type }: { type: SectionType }) {
  const wireframes: Record<string, React.ReactNode> = {
    hero: (
      <div className="w-full h-10 bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5 px-2">
        <div className="w-16 h-1 bg-slate-400 rounded" />
        <div className="w-10 h-0.5 bg-slate-600 rounded mt-0.5" />
        <div className="w-8 h-1.5 bg-indigo-500 rounded mt-1" />
      </div>
    ),
    features: (
      <div className="w-full h-8 flex gap-1 items-center px-1">
        {[0, 1, 2].map(i => (
          <div key={i} className="flex-1 h-full bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5">
            <div className="w-2 h-2 bg-indigo-500 rounded" />
            <div className="w-4 h-0.5 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    pricing: (
      <div className="w-full h-8 flex gap-1 items-center px-1">
        <div className="flex-1 h-full bg-slate-700 rounded" />
        <div className="flex-1 h-full bg-indigo-700 rounded border border-indigo-400" />
        <div className="flex-1 h-full bg-slate-700 rounded" />
      </div>
    ),
    testimonials: (
      <div className="w-full h-8 flex gap-1 items-center px-1">
        {[0, 1].map(i => (
          <div key={i} className="flex-1 h-full bg-slate-700 rounded flex flex-col justify-end p-0.5">
            <div className="w-3 h-0.5 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    cta: (
      <div className="w-full h-6 bg-indigo-700 rounded flex items-center justify-center gap-1">
        <div className="w-8 h-0.5 bg-indigo-300 rounded" />
        <div className="w-5 h-2 bg-white/30 rounded" />
      </div>
    ),
    faq: (
      <div className="w-full h-8 flex flex-col gap-0.5 px-1">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-full h-2 bg-slate-700 rounded flex items-center justify-between px-0.5">
            <div className="w-8 h-0.5 bg-slate-500 rounded" />
            <div className="w-1 h-1 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    vsl: (
      <div className="w-full h-8 bg-slate-800 rounded flex items-center justify-center">
        <div className="w-3 h-3 border border-slate-400 rounded-full flex items-center justify-center">
          <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[4px] border-l-slate-400 ml-0.5" />
        </div>
      </div>
    ),
    countdown: (
      <div className="w-full h-6 bg-slate-700 rounded flex items-center justify-center gap-1">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="w-3 h-3 bg-slate-600 rounded text-[4px] text-slate-300 flex items-center justify-center font-mono">00</div>
        ))}
      </div>
    ),
    webinar: (
      <div className="w-full h-8 bg-slate-700 rounded flex items-center gap-1 px-1">
        <div className="w-5 h-5 bg-slate-600 rounded flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="w-10 h-0.5 bg-slate-500 rounded" />
          <div className="w-6 h-0.5 bg-slate-600 rounded" />
        </div>
      </div>
    ),
    image_gallery: (
      <div className="w-full h-8 grid grid-cols-3 gap-0.5 px-1">
        {[0, 1, 2].map(i => (
          <div key={i} className="bg-slate-600 rounded" />
        ))}
      </div>
    ),
    testimonial_carousel: (
      <div className="w-full h-6 bg-slate-700 rounded flex items-center justify-center gap-0.5">
        <div className="w-1 h-1 bg-slate-500 rounded-full" />
        <div className="w-14 h-4 bg-slate-600 rounded" />
        <div className="w-1 h-1 bg-slate-500 rounded-full" />
      </div>
    ),
    order_bump: (
      <div className="w-full h-6 bg-amber-900/40 border border-amber-700/40 rounded flex items-center gap-1 px-1">
        <div className="w-2 h-2 border border-amber-500 rounded" />
        <div className="w-12 h-0.5 bg-amber-700/50 rounded" />
      </div>
    ),
    upsell: (
      <div className="w-full h-8 bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5">
        <div className="w-12 h-0.5 bg-slate-400 rounded" />
        <div className="w-8 h-1.5 bg-indigo-500 rounded" />
      </div>
    ),
    thank_you: (
      <div className="w-full h-8 bg-emerald-900/30 rounded flex items-center justify-center gap-1">
        <div className="w-3 h-3 bg-emerald-600 rounded-full flex items-center justify-center text-[5px] text-white">✓</div>
        <div className="w-10 h-0.5 bg-emerald-700/50 rounded" />
      </div>
    ),
    checkout: (
      <div className="w-full h-8 bg-slate-700 rounded flex gap-1 px-1 items-center">
        <div className="flex-1 h-full bg-slate-600 rounded" />
        <div className="w-6 h-full bg-indigo-600 rounded" />
      </div>
    ),
  };
  return wireframes[type] ?? <div className="w-full h-6 bg-slate-700 rounded" />;
}

function TemplatePreview({ template }: { template: PageTemplate }) {
  return (
    <div className="flex flex-col gap-0.5 w-full">
      {template.sections.slice(0, 6).map((s, i) => (
        <SectionWireframe key={i} type={s.type} />
      ))}
      {template.sections.length > 6 && (
        <div className="w-full h-3 flex items-center justify-center">
          <div className="text-[8px] text-slate-600">+{template.sections.length - 6} more</div>
        </div>
      )}
    </div>
  );
}

export function TemplatesModal({ onClose }: { onClose: () => void }) {
  const store = useBuilderStore();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<PageTemplate | null>(null);
  const [confirmMode, setConfirmMode] = useState<'replace' | 'add' | null>(null);

  const filtered = PAGE_TEMPLATES.filter(t => {
    const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch = search === '' || t.name.toLowerCase().includes(search.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const applyTemplate = (mode: 'replace' | 'add') => {
    if (!selected) return;

    const sections: Section[] = selected.sections.map(s => {
      const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[s.type] ?? {})) as Record<string, unknown>;
      const merged = s.props ? { ...defaults, ...s.props } : defaults;
      return { id: nanoid(), type: s.type, props: merged as unknown as Section['props'] };
    });

    store.loadState({
      pages: store.pages.map(p =>
        p.id === store.activePageId
          ? { ...p, sections: mode === 'replace' ? sections : [...p.sections, ...sections] }
          : p
      ),
    });

    onClose();
    const verb = mode === 'replace' ? 'Page replaced' : 'Template added';
    toast.success(`${verb}!`, { description: `${sections.length} sections ${mode === 'replace' ? 'applied' : 'appended'}.` });
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600/20 rounded-xl flex items-center justify-center">
              <LayoutTemplate size={18} className="text-indigo-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Template Library</h2>
              <p className="text-xs text-slate-400">{PAGE_TEMPLATES.length} templates across {TEMPLATE_CATEGORIES.length - 1} categories</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates..."
                className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:border-indigo-500 w-48"
              />
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="w-44 shrink-0 border-r border-slate-800 p-3 flex flex-col gap-1 overflow-y-auto">
            {TEMPLATE_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-600/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {filtered.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-600 text-sm">No templates found</div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {filtered.map(template => (
                  <div
                    key={template.id}
                    onClick={() => setSelected(selected?.id === template.id ? null : template)}
                    className={`bg-slate-800/60 border rounded-xl overflow-hidden cursor-pointer group transition-all hover:shadow-lg ${
                      selected?.id === template.id
                        ? 'border-indigo-500 shadow-indigo-900/30 shadow-lg'
                        : 'border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <div className="p-3 bg-slate-900/80 min-h-[120px]">
                      <TemplatePreview template={template} />
                    </div>
                    <div className="p-3 border-t border-slate-700/50">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-slate-100 text-sm leading-tight">{template.name}</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{template.description}</p>
                        </div>
                        {selected?.id === template.id && (
                          <div className="w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                            <div className="w-2 h-2 bg-white rounded-full" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[10px] text-slate-500 bg-slate-700/50 px-1.5 py-0.5 rounded-md">{template.category}</span>
                        <span className="text-[10px] text-slate-600">{template.sections.length} sections</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {selected && (
          <div className="p-4 border-t border-slate-800 bg-slate-900/80 shrink-0">
            {confirmMode ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <span className="text-amber-400 font-medium">
                    {confirmMode === 'replace' ? '⚠️ This will replace your current page content.' : '✓ Sections will be appended to your page.'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setConfirmMode(null)}
                    className="px-4 py-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => applyTemplate(confirmMode)}
                    className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors ${
                      confirmMode === 'replace'
                        ? 'bg-amber-600 hover:bg-amber-500 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-100">{selected.name}</p>
                  <p className="text-xs text-slate-500">{selected.sections.length} sections · {selected.category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setConfirmMode('add')}
                    className="px-4 py-2 text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Plus size={15} />
                    Add to Page
                  </button>
                  <button
                    onClick={() => setConfirmMode('replace')}
                    className="px-4 py-2 text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <RefreshCw size={15} />
                    Replace Page
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
