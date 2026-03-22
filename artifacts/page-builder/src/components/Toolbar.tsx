import React, { useState } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { exportPageAsHtml } from '../lib/exportHtml';
import type { SectionType } from '../types/builder';
import { Undo2, Redo2, Monitor, Tablet, Smartphone, Download, Globe, LayoutTemplate, Check, X, GitFork, FileEdit } from 'lucide-react';
import { toast } from 'sonner';

function TemplatesModal({ onClose }: { onClose: () => void }) {
  const store = useBuilderStore();
  const templates: { name: string; desc: string; sections: SectionType[] }[] = [
    {
      name: 'Sales Funnel',
      desc: 'Hero + Features + Testimonials + CTA',
      sections: ['hero', 'features', 'testimonials', 'cta'],
    },
    {
      name: 'Lead Gen Page',
      desc: 'VSL + Countdown + Checkout',
      sections: ['vsl', 'countdown', 'checkout'],
    },
    {
      name: 'Webinar Funnel',
      desc: 'Hero + Webinar Registration + FAQ',
      sections: ['hero', 'webinar', 'faq'],
    },
    {
      name: 'Product Launch',
      desc: 'Hero + Features + Pricing + Testimonials + CTA',
      sections: ['hero', 'features', 'pricing', 'testimonials', 'cta'],
    },
  ];

  const applyTemplate = (sections: SectionType[]) => {
    sections.forEach(type => store.addSection(type));
    onClose();
    toast.success('Template applied!', { description: `${sections.length} sections added to your page.` });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Page Templates</h2>
            <p className="text-sm text-slate-400 mt-1">Choose a template to get started quickly</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 grid grid-cols-2 gap-4">
          {templates.map((tmpl) => (
            <div
              key={tmpl.name}
              className="bg-slate-800/60 border border-slate-700 hover:border-indigo-500/50 rounded-xl p-5 cursor-pointer group transition-all hover:bg-slate-800"
              onClick={() => applyTemplate(tmpl.sections)}
            >
              <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600/30 transition-colors">
                <LayoutTemplate size={20} className="text-indigo-400" />
              </div>
              <h3 className="font-bold text-slate-100 mb-1">{tmpl.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{tmpl.desc}</p>
              <div className="mt-3 text-xs text-slate-500">{tmpl.sections.length} sections</div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-500">More templates coming in future updates</p>
        </div>
      </div>
    </div>
  );
}

function PublishModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Publish Page</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-indigo-950/50 border border-indigo-800/50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Globe size={20} className="text-indigo-400" />
              <span className="font-semibold text-white">Live Hosting</span>
              <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-medium">Coming Soon</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Publishing will let you host your page on a custom subdomain with one click. This feature requires the backend integration in Phase 5.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-300">Available now:</h4>
            <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700">
              <Download size={16} className="text-emerald-400 shrink-0" />
              <div>
                <div className="text-sm font-medium text-slate-200">Export HTML</div>
                <div className="text-xs text-slate-500">Download a self-contained HTML file</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">
            Close
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm rounded-lg transition-colors"
          >
            Export HTML Instead
          </button>
        </div>
      </div>
    </div>
  );
}

export function Toolbar() {
  const store = useBuilderStore();
  const activePage = store.pages.find(p => p.id === store.activePageId);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showPublish, setShowPublish] = useState(false);
  const isFunnelMode = store.appMode === 'funnels';

  const handleExport = () => {
    if (!activePage) return;
    const html = exportPageAsHtml(activePage, store.globalTokens);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePage.name.toLowerCase().replace(/\s+/g, '-')}-export.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('HTML exported successfully');
  };

  return (
    <>
      <div className="h-14 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 z-50">
        <div className="flex items-center gap-3 w-1/3">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold tracking-tighter shrink-0">
            CF
          </div>

          <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-800">
            <button
              onClick={() => store.setAppMode('builder')}
              className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-all ${
                !isFunnelMode
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <FileEdit size={13} />
              Pages
            </button>
            <button
              onClick={() => store.setAppMode('funnels')}
              className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isFunnelMode
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <GitFork size={13} />
              Funnels
            </button>
          </div>

          {!isFunnelMode && (
            <>
              <input
                type="text"
                value={store.pageTitle}
                onChange={(e) => store.setPageTitle(e.target.value)}
                className="bg-transparent text-slate-200 font-medium text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 px-2 py-1 rounded hover:bg-slate-900 w-32 transition-colors"
              />
              {store.isSaving ? (
                <span className="text-[10px] text-slate-500 font-medium tracking-wide whitespace-nowrap">SAVING...</span>
              ) : (
                <span className="text-[10px] text-emerald-500 font-medium tracking-wide flex items-center gap-1 whitespace-nowrap">
                  <Check size={10} /> SAVED
                </span>
              )}
            </>
          )}
        </div>

        <div className="flex flex-1 justify-center items-center gap-6">
          {!isFunnelMode && (
            <>
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={store.undo}
                  disabled={store.history.past.length === 0}
                  className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 rounded hover:bg-slate-800"
                  title="Undo (Ctrl+Z)"
                >
                  <Undo2 size={16} />
                </button>
                <button
                  onClick={store.redo}
                  disabled={store.history.future.length === 0}
                  className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 rounded hover:bg-slate-800"
                  title="Redo (Ctrl+Shift+Z)"
                >
                  <Redo2 size={16} />
                </button>
              </div>

              <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => store.setPreviewMode('desktop')}
                  className={`p-1.5 rounded ${store.previewMode === 'desktop' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                  title="Desktop view"
                >
                  <Monitor size={16} />
                </button>
                <button
                  onClick={() => store.setPreviewMode('tablet')}
                  className={`p-1.5 rounded ${store.previewMode === 'tablet' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                  title="Tablet view"
                >
                  <Tablet size={16} />
                </button>
                <button
                  onClick={() => store.setPreviewMode('mobile')}
                  className={`p-1.5 rounded ${store.previewMode === 'mobile' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                  title="Mobile view"
                >
                  <Smartphone size={16} />
                </button>
              </div>
            </>
          )}

          {isFunnelMode && (
            <span className="text-sm text-slate-500 font-medium">Funnel Flow Editor</span>
          )}
        </div>

        <div className="flex justify-end items-center gap-2 w-1/3">
          {!isFunnelMode && (
            <>
              <button
                onClick={() => setShowTemplates(true)}
                className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg flex items-center gap-2 transition-colors"
              >
                <LayoutTemplate size={16} />
                Templates
              </button>
              <button
                onClick={handleExport}
                className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Download size={16} />
                Export HTML
              </button>
            </>
          )}
          <button
            onClick={() => setShowPublish(true)}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-indigo-900/20"
          >
            <Globe size={16} />
            Publish
          </button>
        </div>
      </div>

      {showTemplates && <TemplatesModal onClose={() => setShowTemplates(false)} />}
      {showPublish && <PublishModal onClose={() => setShowPublish(false)} />}
    </>
  );
}
