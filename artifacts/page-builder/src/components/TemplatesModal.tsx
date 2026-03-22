import React, { useState, useEffect } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { PAGE_TEMPLATES, TEMPLATE_CATEGORIES } from '../lib/pageTemplates';
import type { PageTemplate } from '../lib/pageTemplates';
import { SECTION_DEFAULTS } from '../lib/sectionDefaults';
import { getSavedBlocks, deleteSavedBlock } from '../lib/savedBlocks';
import type { SavedBlock } from '../lib/savedBlocks';
import { X, Search, LayoutTemplate, RefreshCw, Plus, Bookmark, Trash2, ArrowLeft, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';
import type { Section, SectionType } from '../types/builder';

export function SectionWireframe({ type, compact = false }: { type: SectionType; compact?: boolean }) {
  const h = compact ? 'h-6' : 'h-10';
  const sh = compact ? 'h-5' : 'h-8';
  const wireframes: Record<string, React.ReactNode> = {
    hero: (
      <div className={`w-full ${h} bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5 px-2`}>
        <div className="w-16 h-1 bg-slate-400 rounded" />
        <div className="w-10 h-0.5 bg-slate-600 rounded mt-0.5" />
        <div className="w-8 h-1.5 bg-indigo-500 rounded mt-1" />
      </div>
    ),
    features: (
      <div className={`w-full ${sh} flex gap-1 items-center px-1`}>
        {[0, 1, 2].map(i => (
          <div key={i} className="flex-1 h-full bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5">
            <div className="w-2 h-2 bg-indigo-500 rounded" />
            <div className="w-4 h-0.5 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    pricing: (
      <div className={`w-full ${sh} flex gap-1 items-center px-1`}>
        <div className="flex-1 h-full bg-slate-700 rounded" />
        <div className="flex-1 h-full bg-indigo-700 rounded border border-indigo-400" />
        <div className="flex-1 h-full bg-slate-700 rounded" />
      </div>
    ),
    testimonials: (
      <div className={`w-full ${sh} flex gap-1 items-center px-1`}>
        {[0, 1].map(i => (
          <div key={i} className="flex-1 h-full bg-slate-700 rounded flex flex-col justify-end p-0.5">
            <div className="w-3 h-0.5 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    cta: (
      <div className={`w-full ${compact ? 'h-5' : 'h-6'} bg-indigo-700 rounded flex items-center justify-center gap-1`}>
        <div className="w-8 h-0.5 bg-indigo-300 rounded" />
        <div className="w-5 h-2 bg-white/30 rounded" />
      </div>
    ),
    faq: (
      <div className={`w-full ${sh} flex flex-col gap-0.5 px-1`}>
        {[0, 1, 2].map(i => (
          <div key={i} className="w-full h-2 bg-slate-700 rounded flex items-center justify-between px-0.5">
            <div className="w-8 h-0.5 bg-slate-500 rounded" />
            <div className="w-1 h-1 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    vsl: (
      <div className={`w-full ${sh} bg-slate-800 rounded flex items-center justify-center`}>
        <div className="w-3 h-3 border border-slate-400 rounded-full flex items-center justify-center">
          <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[4px] border-l-slate-400 ml-0.5" />
        </div>
      </div>
    ),
    countdown: (
      <div className={`w-full ${compact ? 'h-5' : 'h-6'} bg-slate-700 rounded flex items-center justify-center gap-1`}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="w-3 h-3 bg-slate-600 rounded text-[4px] text-slate-300 flex items-center justify-center font-mono">00</div>
        ))}
      </div>
    ),
    webinar: (
      <div className={`w-full ${sh} bg-slate-700 rounded flex items-center gap-1 px-1`}>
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
      <div className={`w-full ${sh} grid grid-cols-3 gap-0.5 px-1`}>
        {[0, 1, 2].map(i => <div key={i} className="bg-slate-600 rounded" />)}
      </div>
    ),
    testimonial_carousel: (
      <div className={`w-full ${compact ? 'h-5' : 'h-6'} bg-slate-700 rounded flex items-center justify-center gap-0.5`}>
        <div className="w-1 h-1 bg-slate-500 rounded-full" />
        <div className="w-14 h-4 bg-slate-600 rounded" />
        <div className="w-1 h-1 bg-slate-500 rounded-full" />
      </div>
    ),
    order_bump: (
      <div className={`w-full ${compact ? 'h-5' : 'h-6'} bg-amber-900/40 border border-amber-700/40 rounded flex items-center gap-1 px-1`}>
        <div className="w-2 h-2 border border-amber-500 rounded" />
        <div className="w-12 h-0.5 bg-amber-700/50 rounded" />
      </div>
    ),
    upsell: (
      <div className={`w-full ${sh} bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5`}>
        <div className="w-12 h-0.5 bg-slate-400 rounded" />
        <div className="w-8 h-1.5 bg-indigo-500 rounded" />
      </div>
    ),
    thank_you: (
      <div className={`w-full ${sh} bg-emerald-900/30 rounded flex items-center justify-center gap-1`}>
        <div className="w-3 h-3 bg-emerald-600 rounded-full flex items-center justify-center text-[5px] text-white">✓</div>
        <div className="w-10 h-0.5 bg-emerald-700/50 rounded" />
      </div>
    ),
    checkout: (
      <div className={`w-full ${sh} bg-slate-700 rounded flex gap-1 px-1 items-center`}>
        <div className="flex-1 h-full bg-slate-600 rounded" />
        <div className="w-6 h-full bg-indigo-600 rounded" />
      </div>
    ),
  };
  return <>{wireframes[type] ?? <div className={`w-full ${compact ? 'h-5' : 'h-6'} bg-slate-700 rounded`} />}</>;
}

function TemplateCard({ template, isSelected, onClick }: {
  template: PageTemplate;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-800/60 border rounded-xl overflow-hidden cursor-pointer group transition-all hover:shadow-lg ${
        isSelected ? 'border-indigo-500 shadow-indigo-900/30 shadow-lg' : 'border-slate-700 hover:border-indigo-500/50'
      }`}
    >
      <div className="p-3 bg-slate-900/80 min-h-[120px] flex flex-col gap-0.5">
        {template.sections.slice(0, 6).map((s, i) => (
          <SectionWireframe key={i} type={s.type} />
        ))}
        {template.sections.length > 6 && (
          <div className="text-center text-[8px] text-slate-600 mt-0.5">+{template.sections.length - 6} more</div>
        )}
      </div>
      <div className="p-3 border-t border-slate-700/50">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-slate-100 text-sm leading-tight truncate">{template.name}</h3>
            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{template.description}</p>
          </div>
          {isSelected && <div className="w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center shrink-0"><div className="w-2 h-2 bg-white rounded-full" /></div>}
        </div>
        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          <span className="text-[10px] text-slate-600">{template.sections.length} sections</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ml-auto ${
            template.tier === 'pro' ? 'bg-amber-500/15 text-amber-400' : 'bg-emerald-500/10 text-emerald-500'
          }`}>
            {template.tier === 'pro' ? '⭐ Pro' : '🆓 Free'}
          </span>
          <span className="text-[10px] text-slate-600">{template.theme === 'dark' ? '🌙' : '☀️'}</span>
        </div>
      </div>
    </div>
  );
}

function TemplatePreviewPane({ template, onClose, onApply }: {
  template: PageTemplate;
  onClose: () => void;
  onApply: (mode: 'replace' | 'add') => void;
}) {
  const sectionTypeLabels: Record<string, string> = {
    hero: 'Hero', features: 'Features', pricing: 'Pricing', testimonials: 'Testimonials',
    faq: 'FAQ', cta: 'Call to Action', countdown: 'Countdown', vsl: 'Video Sales Letter',
    testimonial_carousel: 'Testimonial Carousel', image_gallery: 'Image Gallery',
    order_bump: 'Order Bump', upsell: 'Upsell', thank_you: 'Thank You', webinar: 'Webinar', checkout: 'Checkout',
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Large wireframe preview */}
      <div className="flex-1 bg-slate-950 overflow-y-auto p-8 flex flex-col items-center">
        <div className="w-full max-w-sm space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-600 text-center mb-4">Page Preview</div>
          {template.sections.map((s, i) => (
            <div key={i} className="relative group/section">
              <SectionWireframe type={s.type} />
              <span className="absolute left-1 top-1 text-[8px] text-slate-600 opacity-0 group-hover/section:opacity-100 transition-opacity bg-slate-900/80 px-1 rounded">
                {sectionTypeLabels[s.type] || s.type}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Template info panel */}
      <div className="w-80 shrink-0 border-l border-slate-800 flex flex-col overflow-y-auto">
        <div className="p-6 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[11px] px-2 py-0.5 rounded-md font-semibold ${
              template.tier === 'pro' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
            }`}>
              {template.tier === 'pro' ? '⭐ Pro Template' : '🆓 Free Template'}
            </span>
            <span className="text-[11px] text-slate-600">{template.theme === 'dark' ? '🌙 Dark' : '☀️ Light'}</span>
          </div>

          <h2 className="text-xl font-bold text-white mt-3">{template.name}</h2>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">{template.description}</p>

          <div className="mt-5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-3">Sections included</div>
            <div className="space-y-2">
              {template.sections.map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0" />
                  {sectionTypeLabels[s.type] || s.type}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {template.tags.map(tag => (
              <span key={tag} className="text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-md">{tag}</span>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="p-6 border-t border-slate-800 space-y-3">
          <button
            onClick={() => onApply('replace')}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors text-sm shadow-lg shadow-indigo-900/20"
          >
            <Eye size={16} />
            Use This Template
          </button>
          <button
            onClick={() => onApply('add')}
            className="w-full py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
          >
            <Plus size={16} />
            Add Sections to Page
          </button>
          <button
            onClick={onClose}
            className="w-full py-2 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            ← Back to Library
          </button>
        </div>
      </div>
    </div>
  );
}

export function TemplatesModal({ onClose }: { onClose: () => void }) {
  const store = useBuilderStore();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<PageTemplate | null>(null);
  const previewTemplateId = (previewTemplate as PageTemplate | null)?.id ?? null;
  const [confirmMode, setConfirmMode] = useState<'replace' | 'add' | null>(null);
  const [pendingSavedBlock, setPendingSavedBlock] = useState<SavedBlock | null>(null);
  const [tierFilter, setTierFilter] = useState<'all' | 'free' | 'pro'>('all');
  const [themeFilter, setThemeFilter] = useState<'all' | 'dark' | 'light'>('all');
  const [savedBlocks, setSavedBlocks] = useState<SavedBlock[]>([]);

  useEffect(() => {
    setSavedBlocks(getSavedBlocks());
    const refresh = () => setSavedBlocks(getSavedBlocks());
    window.addEventListener('savedBlocksChanged', refresh);
    return () => window.removeEventListener('savedBlocksChanged', refresh);
  }, []);

  const isViewingSaved = activeCategory === 'My Saved';

  const filtered = PAGE_TEMPLATES.filter(t => {
    const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch = search === '' ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    const matchesTier = tierFilter === 'all' || t.tier === tierFilter;
    const matchesTheme = themeFilter === 'all' || t.theme === themeFilter;
    return matchesCategory && matchesSearch && matchesTier && matchesTheme;
  });

  const filteredSaved = savedBlocks.filter(b =>
    search === '' || b.name.toLowerCase().includes(search.toLowerCase())
  );

  const buildSections = (template: PageTemplate): Section[] =>
    template.sections.map(s => {
      const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[s.type] ?? {})) as Record<string, unknown>;
      const merged = s.props ? { ...defaults, ...s.props } : defaults;
      return { id: nanoid(), type: s.type, props: merged as unknown as Section['props'] };
    });

  const applyTemplate = (template: PageTemplate, mode: 'replace' | 'add') => {
    const sections = buildSections(template);
    store.loadStateWithHistory({
      pages: store.pages.map(p =>
        p.id === store.activePageId
          ? { ...p, sections: mode === 'replace' ? sections : [...p.sections, ...sections] }
          : p
      ),
    });
    onClose();
    toast.success(mode === 'replace' ? 'Template applied!' : 'Sections added!', {
      description: `${sections.length} sections ${mode === 'replace' ? 'applied' : 'appended'}.`,
    });
  };

  const handleApplyConfirm = (mode: 'replace' | 'add') => {
    if (!previewTemplate) return;
    if (mode === 'replace' && store.pages.find(p => p.id === store.activePageId)?.sections.length) {
      setConfirmMode(mode);
    } else {
      applyTemplate(previewTemplate, mode);
    }
  };

  const doApplySavedBlock = (block: SavedBlock, mode: 'replace' | 'add') => {
    const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[block.section.type] ?? {})) as Record<string, unknown>;
    const merged = { ...defaults, ...block.section.props };
    const newSection: Section = { id: nanoid(), type: block.section.type, props: merged as unknown as Section['props'] };
    store.loadStateWithHistory({
      pages: store.pages.map(p =>
        p.id === store.activePageId
          ? { ...p, sections: mode === 'replace' ? [newSection] : [...p.sections, newSection] }
          : p
      ),
    });
    setPendingSavedBlock(null);
    onClose();
    toast.success(mode === 'replace' ? 'Page replaced!' : 'Block added!', { description: `"${block.name}" ${mode === 'replace' ? 'replaced your page.' : 'added to your page.'}` });
  };

  const applySavedBlock = (block: SavedBlock, mode: 'replace' | 'add') => {
    if (mode === 'replace' && store.pages.find(p => p.id === store.activePageId)?.sections.length) {
      setPendingSavedBlock(block);
    } else {
      doApplySavedBlock(block, mode);
    }
  };

  const handleDeleteSaved = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const ok = deleteSavedBlock(id);
    if (ok) {
      toast.success('Block deleted');
    } else {
      toast.error('Could not delete block', { description: 'Storage may be unavailable.' });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex flex-col" onClick={onClose}>
      <div
        className="bg-slate-900 flex flex-col w-full h-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Saved-block replace confirmation overlay */}
        {pendingSavedBlock && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-md w-full mx-4 text-center">
              <div className="text-4xl mb-4">⚠️</div>
              <h3 className="text-xl font-bold text-white mb-2">Replace current page?</h3>
              <p className="text-slate-400 text-sm mb-6">
                This will remove all existing sections and replace them with the saved block <strong className="text-white">"{pendingSavedBlock.name}"</strong>.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setPendingSavedBlock(null)}
                  className="flex-1 py-2.5 text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => doApplySavedBlock(pendingSavedBlock, 'replace')}
                  className="flex-1 py-2.5 text-sm font-semibold bg-amber-600 hover:bg-amber-500 text-white rounded-xl transition-colors"
                >
                  Yes, Replace
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-900">
          <div className="flex items-center gap-3">
            {previewTemplate ? (
              <button
                onClick={() => { setPreviewTemplate(null); setConfirmMode(null); }}
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
              >
                <ArrowLeft size={16} />
                Back to Library
              </button>
            ) : (
              <>
                <div className="w-9 h-9 bg-indigo-600/20 rounded-xl flex items-center justify-center">
                  <LayoutTemplate size={18} className="text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Template Library</h2>
                  <p className="text-xs text-slate-400">{PAGE_TEMPLATES.length} templates · {savedBlocks.length} saved blocks</p>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {!previewTemplate && (
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search templates..."
                  className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:border-indigo-500 w-52"
                />
              </div>
            )}
            {previewTemplate && (
              <span className="text-sm font-semibold text-slate-200">{previewTemplate.name}</span>
            )}
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>

        {previewTemplate ? (
          // Full-page preview mode
          confirmMode ? (
            <div className="flex-1 flex items-center justify-center bg-slate-950">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-md w-full mx-4 text-center">
                <div className="text-4xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-white mb-2">Replace current page?</h3>
                <p className="text-slate-400 text-sm mb-6">
                  This will remove all existing sections and replace them with the <strong className="text-white">"{previewTemplate.name}"</strong> template ({previewTemplate.sections.length} sections).
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setConfirmMode(null)}
                    className="flex-1 py-2.5 text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => applyTemplate(previewTemplate, 'replace')}
                    className="flex-1 py-2.5 text-sm font-semibold bg-amber-600 hover:bg-amber-500 text-white rounded-xl transition-colors"
                  >
                    Yes, Replace
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <TemplatePreviewPane
              template={previewTemplate}
              onClose={() => setPreviewTemplate(null)}
              onApply={handleApplyConfirm}
            />
          )
        ) : (
          // Grid browse mode
          <>
            {/* Filter bar */}
            {!isViewingSaved && (
              <div className="px-6 py-2.5 border-b border-slate-800 flex items-center gap-3 bg-slate-900/60 shrink-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 mr-1">Filter:</span>
                <div className="flex items-center gap-1">
                  {(['all', 'free', 'pro'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setTierFilter(t)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                        tierFilter === t
                          ? t === 'pro' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800 border border-transparent'
                      }`}
                    >
                      {t === 'all' ? 'All Tiers' : t === 'free' ? '🆓 Free' : '⭐ Pro'}
                    </button>
                  ))}
                </div>
                <div className="w-px h-4 bg-slate-700" />
                <div className="flex items-center gap-1">
                  {(['all', 'dark', 'light'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setThemeFilter(t)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                        themeFilter === t ? 'bg-slate-700 text-slate-100 border border-slate-500'
                          : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800 border border-transparent'
                      }`}
                    >
                      {t === 'all' ? 'All Themes' : t === 'dark' ? '🌙 Dark' : '☀️ Light'}
                    </button>
                  ))}
                </div>
                <div className="ml-auto text-xs text-slate-600">{filtered.length} templates</div>
              </div>
            )}

            <div className="flex flex-1 overflow-hidden">
              {/* Category sidebar */}
              <div className="w-48 shrink-0 border-r border-slate-800 py-4 flex flex-col gap-1 overflow-y-auto">
                {TEMPLATE_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); }}
                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-all flex items-center gap-2 ${
                      activeCategory === cat
                        ? 'bg-indigo-600/15 text-indigo-300 border-r-2 border-indigo-500'
                        : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                    }`}
                  >
                    {cat === 'My Saved' && <Bookmark size={12} />}
                    {cat}
                    {cat === 'My Saved' && savedBlocks.length > 0 && (
                      <span className="ml-auto text-[9px] bg-indigo-600/30 text-indigo-300 px-1.5 py-0.5 rounded-full font-bold">
                        {savedBlocks.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Template/Saved grid */}
              <div className="flex-1 overflow-y-auto p-6">
                {isViewingSaved ? (
                  filteredSaved.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                      <Bookmark size={40} className="text-slate-700" />
                      <p className="text-slate-400 font-semibold">No saved blocks yet</p>
                      <p className="text-slate-600 text-sm max-w-xs">Right-click any section on the canvas and choose "Save as Template" to save it here.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-4 gap-4">
                      {filteredSaved.map(block => (
                        <div key={block.id} className="bg-slate-800/60 border border-slate-700 hover:border-slate-500 rounded-xl overflow-hidden cursor-pointer group transition-all hover:shadow-lg">
                          <div className="p-3 bg-slate-900/80 min-h-[80px] flex items-center">
                            <div className="w-full">
                              <SectionWireframe type={block.section.type} />
                            </div>
                          </div>
                          <div className="p-3 border-t border-slate-700/50">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-semibold text-slate-100 text-sm leading-tight">{block.name}</h3>
                                <p className="text-[11px] text-slate-500 mt-0.5">{block.section.type.replace(/_/g, ' ')}</p>
                              </div>
                              <button onClick={(e) => handleDeleteSaved(block.id, e)} className="p-1 text-slate-600 hover:text-red-400 transition-colors" title="Delete">
                                <Trash2 size={12} />
                              </button>
                            </div>
                            <div className="flex gap-2 mt-3">
                              <button onClick={() => applySavedBlock(block, 'add')} className="flex-1 py-1.5 text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg flex items-center justify-center gap-1.5 transition-colors">
                                <Plus size={11} /> Add
                              </button>
                              <button onClick={() => applySavedBlock(block, 'replace')} className="flex-1 py-1.5 text-xs font-semibold bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 rounded-lg flex items-center justify-center gap-1.5 transition-colors">
                                <RefreshCw size={11} /> Replace
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                ) : filtered.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-slate-600 text-sm">No templates match your filters</div>
                ) : (
                  <div className="grid grid-cols-4 gap-4">
                    {filtered.map(template => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        isSelected={previewTemplateId === template.id}
                        onClick={() => setPreviewTemplate(template)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
