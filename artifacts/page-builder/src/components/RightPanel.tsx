import React from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { SECTION_SCHEMAS } from '../lib/sectionDefaults';
import { Settings, SlidersHorizontal, Sparkles } from 'lucide-react';

export function RightPanel() {
  const store = useBuilderStore();
  const activePage = store.pages.find(p => p.id === store.activePageId);
  const selectedSection = activePage?.sections.find(s => s.id === store.selectedSectionId);

  const handlePropChange = (key: string, value: any) => {
    if (selectedSection) {
      store.updateSection(selectedSection.id, { [key]: value });
    }
  };

  const renderField = (field: any, value: any, onChange: (val: any) => void) => {
    switch (field.type) {
      case 'text':
        return (
          <input 
            type="text" 
            value={value || ''} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        );
      case 'textarea':
        return (
          <textarea 
            value={value || ''} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500 h-24 resize-none"
          />
        );
      case 'color':
        return (
          <div className="flex items-center gap-2">
            <input 
              type="color" 
              value={value || '#000000'} 
              onChange={(e) => onChange(e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent"
            />
            <input 
              type="text" 
              value={value || ''} 
              onChange={(e) => onChange(e.target.value)}
              className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 font-mono"
            />
          </div>
        );
      case 'select':
        return (
          <select 
            value={value || ''} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            {field.options?.map((opt: any) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        );
      case 'image':
        return (
          <div className="space-y-2">
            <input 
              type="text" 
              value={value || ''} 
              placeholder="https://..."
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
            />
            <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-indigo-400 rounded flex justify-center items-center gap-1 border border-slate-700">
               <Sparkles size={12} /> AI Suggest Image (Phase 5)
            </button>
          </div>
        );
      case 'boolean':
        return (
          <label className="flex items-center cursor-pointer">
            <div className="relative">
              <input type="checkbox" className="sr-only" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
              <div className={`block w-10 h-6 rounded-full transition-colors ${value ? 'bg-indigo-500' : 'bg-slate-700'}`}></div>
              <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${value ? 'transform translate-x-4' : ''}`}></div>
            </div>
          </label>
        );
      case 'array':
        return (
          <div className="space-y-4">
            {(value || []).map((item: any, i: number) => (
              <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-lg relative group">
                <button 
                  onClick={() => {
                     const newArr = [...value];
                     newArr.splice(i, 1);
                     onChange(newArr);
                  }}
                  className="absolute top-2 right-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100"
                >✕</button>
                <div className="space-y-3">
                  {field.arraySchema?.map((subF: any) => (
                    <div key={subF.key}>
                      <label className="block text-[10px] uppercase text-slate-500 mb-1">{subF.label}</label>
                      {renderField(subF, item[subF.key], (val) => {
                        const newArr = [...value];
                        newArr[i] = { ...newArr[i], [subF.key]: val };
                        onChange(newArr);
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button 
              onClick={() => {
                const newItem: any = {};
                field.arraySchema?.forEach((s: any) => newItem[s.key] = '');
                onChange([...(value || []), newItem]);
              }}
              className="w-full py-2 border border-dashed border-slate-600 text-slate-400 rounded-lg text-sm hover:border-slate-400 hover:text-slate-300 transition-colors"
            >
              + Add Item
            </button>
          </div>
        );
      default:
        return <span>Unknown field type</span>;
    }
  };

  return (
    <div className="w-[300px] bg-slate-900 border-l border-slate-800 h-full overflow-y-auto shrink-0 custom-scrollbar">
      {selectedSection ? (
        <div>
          <div className="p-4 border-b border-slate-800 flex items-center gap-2 bg-slate-800/30 sticky top-0 z-10 backdrop-blur">
            <SlidersHorizontal size={18} className="text-indigo-400" />
            <h3 className="font-semibold text-slate-200 capitalize">{selectedSection.type.replace('_', ' ')} Settings</h3>
          </div>
          <div className="p-5 space-y-6">
            {(SECTION_SCHEMAS[selectedSection.type] || []).map(field => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-slate-400 mb-2">{field.label}</label>
                {renderField(field, selectedSection.props[field.key], (val) => handlePropChange(field.key, val))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="p-4 border-b border-slate-800 flex items-center gap-2 bg-slate-800/30 sticky top-0 z-10 backdrop-blur">
            <Settings size={18} className="text-slate-400" />
            <h3 className="font-semibold text-slate-200">Global Design</h3>
          </div>
          <div className="p-5 space-y-6">
            <p className="text-sm text-slate-500 pb-4 border-b border-slate-800">
              Select a section on the canvas to edit its properties, or customize global styles below.
            </p>
            
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Primary Color</label>
              <div className="flex gap-2">
                <input type="color" value={store.globalTokens.primaryColor} onChange={(e) => store.updateGlobalTokens({ primaryColor: e.target.value })} className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent" />
                <input type="text" value={store.globalTokens.primaryColor} onChange={(e) => store.updateGlobalTokens({ primaryColor: e.target.value })} className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 font-mono" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Heading Font</label>
              <select value={store.globalTokens.headingFont} onChange={(e) => store.updateGlobalTokens({ headingFont: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                <option value="Inter">Inter (Sans)</option>
                <option value="Playfair Display">Playfair (Serif)</option>
                <option value="Roboto Mono">Roboto (Mono)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-2">Border Radius</label>
              <select value={store.globalTokens.borderRadius} onChange={(e) => store.updateGlobalTokens({ borderRadius: e.target.value })} className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500">
                <option value="0">Sharp (0px)</option>
                <option value="0.25rem">Soft (4px)</option>
                <option value="0.5rem">Rounded (8px)</option>
                <option value="9999px">Pill</option>
              </select>
            </div>
            
            <div className="pt-4 border-t border-slate-800">
               <button onClick={() => {
                 localStorage.clear();
                 window.location.reload();
               }} className="w-full py-2 text-xs text-red-400 hover:text-red-300 border border-red-900/50 rounded-lg hover:bg-red-950/20">
                 Reset All Data
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
