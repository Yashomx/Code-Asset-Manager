import React from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { exportPageAsHtml } from '../lib/exportHtml';
import { Undo2, Redo2, Monitor, Tablet, Smartphone, Download, Globe, LayoutTemplate, Check } from 'lucide-react';
import { toast } from 'sonner';

export function Toolbar() {
  const store = useBuilderStore();
  const activePage = store.pages.find(p => p.id === store.activePageId);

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
    toast.success('HTML Exported successfully');
  };

  const handlePublish = () => {
    toast('Publishing coming in Phase 6', { description: 'Backend integration required for live hosting.' });
  };

  return (
    <div className="h-14 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 z-50">
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold tracking-tighter">
          CF
        </div>
        <input 
          type="text" 
          value={store.pageTitle}
          onChange={(e) => store.setPageTitle(e.target.value)}
          className="bg-transparent text-slate-200 font-medium text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 px-2 py-1 rounded hover:bg-slate-900 w-64 transition-colors"
        />
        {store.isSaving ? (
          <span className="text-[10px] text-slate-500 font-medium tracking-wide">SAVING...</span>
        ) : (
          <span className="text-[10px] text-emerald-500 font-medium tracking-wide flex items-center gap-1"><Check size={10}/> SAVED</span>
        )}
      </div>

      <div className="flex flex-1 justify-center items-center gap-6">
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button onClick={store.undo} disabled={store.history.past.length === 0} className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 rounded hover:bg-slate-800">
            <Undo2 size={16} />
          </button>
          <button onClick={store.redo} disabled={store.history.future.length === 0} className="p-1.5 text-slate-400 hover:text-white disabled:opacity-30 rounded hover:bg-slate-800">
            <Redo2 size={16} />
          </button>
        </div>

        <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button onClick={() => store.setPreviewMode('desktop')} className={`p-1.5 rounded ${store.previewMode === 'desktop' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}>
            <Monitor size={16} />
          </button>
          <button onClick={() => store.setPreviewMode('tablet')} className={`p-1.5 rounded ${store.previewMode === 'tablet' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}>
            <Tablet size={16} />
          </button>
          <button onClick={() => store.setPreviewMode('mobile')} className={`p-1.5 rounded ${store.previewMode === 'mobile' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-slate-300'}`}>
            <Smartphone size={16} />
          </button>
        </div>
      </div>

      <div className="flex justify-end items-center gap-2 w-1/3">
        <button className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg flex items-center gap-2 transition-colors">
          <LayoutTemplate size={16} />
          Templates
        </button>
        <button onClick={handleExport} className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg flex items-center gap-2 transition-colors">
          <Download size={16} />
          Export HTML
        </button>
        <button onClick={handlePublish} className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-indigo-900/20">
          <Globe size={16} />
          Publish
        </button>
      </div>
    </div>
  );
}
