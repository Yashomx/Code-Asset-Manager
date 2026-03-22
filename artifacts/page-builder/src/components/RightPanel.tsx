import React from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { SECTION_SCHEMAS } from '../lib/sectionDefaults';
import { SectionSchemaField } from '../types/builder';
import { Settings, SlidersHorizontal, Sparkles } from 'lucide-react';

type FieldValue = string | number | boolean | Record<string, unknown>[] | null | undefined;

function renderField(
  field: SectionSchemaField,
  value: FieldValue,
  onChange: (val: FieldValue) => void
): React.ReactNode {
  const inputBase = 'w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500';

  switch (field.type) {
    case 'text':
      return (
        <input
          type="text"
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          className={inputBase}
        />
      );

    case 'textarea':
      return (
        <textarea
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputBase} h-24 resize-none`}
        />
      );

    case 'color':
      return (
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={(value as string) || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent"
          />
          <input
            type="text"
            value={(value as string) || ''}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 font-mono"
          />
        </div>
      );

    case 'select':
      return (
        <select
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          className={inputBase}
        >
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      );

    case 'image':
      return (
        <div className="space-y-2">
          <input
            type="text"
            value={(value as string) || ''}
            placeholder="https://..."
            onChange={(e) => onChange(e.target.value)}
            className={inputBase}
          />
          <div className="w-full py-2 bg-slate-800/50 text-xs text-indigo-400/60 rounded flex justify-center items-center gap-1 border border-slate-700/50">
            <Sparkles size={12} /> AI Image Suggestions (Phase 4)
          </div>
        </div>
      );

    case 'boolean':
      return (
        <label className="flex items-center cursor-pointer gap-3">
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={!!value}
              onChange={(e) => onChange(e.target.checked)}
            />
            <div className={`block w-10 h-6 rounded-full transition-colors ${value ? 'bg-indigo-500' : 'bg-slate-700'}`} />
            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${value ? 'translate-x-4' : ''}`} />
          </div>
          <span className="text-sm text-slate-400">{value ? 'Enabled' : 'Disabled'}</span>
        </label>
      );

    case 'array': {
      const arrayVal = (value as Record<string, unknown>[]) || [];
      return (
        <div className="space-y-4">
          {arrayVal.map((item, i) => (
            <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-lg relative group">
              <button
                onClick={() => {
                  const next = [...arrayVal];
                  next.splice(i, 1);
                  onChange(next);
                }}
                className="absolute top-2 right-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 text-sm"
              >
                ✕
              </button>
              <div className="space-y-3">
                {field.arraySchema?.map((subField) => (
                  <div key={subField.key}>
                    <label className="block text-[10px] uppercase text-slate-500 mb-1">{subField.label}</label>
                    {renderField(subField, item[subField.key] as FieldValue, (val) => {
                      const next = [...arrayVal];
                      next[i] = { ...next[i], [subField.key]: val };
                      onChange(next);
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={() => {
              const newItem: Record<string, unknown> = {};
              field.arraySchema?.forEach((subField) => { newItem[subField.key] = ''; });
              onChange([...arrayVal, newItem]);
            }}
            className="w-full py-2 border border-dashed border-slate-600 text-slate-400 rounded-lg text-sm hover:border-slate-400 hover:text-slate-300 transition-colors"
          >
            + Add Item
          </button>
        </div>
      );
    }

    default:
      return <span className="text-xs text-slate-500">Unsupported field type</span>;
  }
}

function GlobalDesignPanel() {
  const store = useBuilderStore();
  const { globalTokens } = store;

  const inputBase = 'w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500';

  return (
    <div>
      <div className="p-4 border-b border-slate-800 flex items-center gap-2 bg-slate-800/30 sticky top-0 z-10 backdrop-blur">
        <Settings size={18} className="text-slate-400" />
        <h3 className="font-semibold text-slate-200">Global Design</h3>
      </div>

      <div className="p-5 space-y-6">
        <p className="text-sm text-slate-500 pb-4 border-b border-slate-800">
          Select a section on the canvas to edit its properties, or customize global styles below.
        </p>

        <div className="space-y-1">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Colors</h4>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Primary Color</label>
            <div className="flex gap-2">
              <input
                type="color"
                value={globalTokens.primaryColor}
                onChange={(e) => store.updateGlobalTokens({ primaryColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent"
              />
              <input
                type="text"
                value={globalTokens.primaryColor}
                onChange={(e) => store.updateGlobalTokens({ primaryColor: e.target.value })}
                className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 font-mono"
              />
            </div>
          </div>
          <div className="pt-2">
            <label className="block text-xs font-medium text-slate-400 mb-2">Accent Color</label>
            <div className="flex gap-2">
              <input
                type="color"
                value={globalTokens.accentColor}
                onChange={(e) => store.updateGlobalTokens({ accentColor: e.target.value })}
                className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent"
              />
              <input
                type="text"
                value={globalTokens.accentColor}
                onChange={(e) => store.updateGlobalTokens({ accentColor: e.target.value })}
                className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-200 font-mono"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-5">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Typography</h4>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Heading Font</label>
            <select
              value={globalTokens.headingFont}
              onChange={(e) => store.updateGlobalTokens({ headingFont: e.target.value })}
              className={inputBase}
            >
              <option value="Inter">Inter (Sans)</option>
              <option value="Playfair Display">Playfair (Serif)</option>
              <option value="Roboto Mono">Roboto (Mono)</option>
              <option value="Georgia">Georgia (Classic Serif)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Body Font</label>
            <select
              value={globalTokens.bodyFont}
              onChange={(e) => store.updateGlobalTokens({ bodyFont: e.target.value })}
              className={inputBase}
            >
              <option value="Inter">Inter (Sans)</option>
              <option value="Roboto Mono">Roboto (Mono)</option>
              <option value="Georgia">Georgia (Serif)</option>
            </select>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-5">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Shape & Style</h4>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Border Radius</label>
            <select
              value={globalTokens.borderRadius}
              onChange={(e) => store.updateGlobalTokens({ borderRadius: e.target.value })}
              className={inputBase}
            >
              <option value="0">Sharp (0px)</option>
              <option value="0.25rem">Soft (4px)</option>
              <option value="0.5rem">Rounded (8px)</option>
              <option value="1rem">Rounder (16px)</option>
              <option value="9999px">Pill</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Button Style</label>
            <select
              value={globalTokens.buttonStyle}
              onChange={(e) => store.updateGlobalTokens({ buttonStyle: e.target.value as 'filled' | 'outline' })}
              className={inputBase}
            >
              <option value="filled">Filled</option>
              <option value="outline">Outline</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Shadow Style</label>
            <select
              value={globalTokens.shadowStyle}
              onChange={(e) => store.updateGlobalTokens({ shadowStyle: e.target.value as 'none' | 'sm' | 'md' | 'lg' })}
              className={inputBase}
            >
              <option value="none">None</option>
              <option value="sm">Subtle</option>
              <option value="md">Medium</option>
              <option value="lg">Bold</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="w-full py-2 text-xs text-red-400 hover:text-red-300 border border-red-900/50 rounded-lg hover:bg-red-950/20 transition-colors"
          >
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
}

export function RightPanel() {
  const store = useBuilderStore();
  const activePage = store.pages.find(p => p.id === store.activePageId);
  const selectedSection = activePage?.sections.find(s => s.id === store.selectedSectionId);

  return (
    <div className="w-[300px] bg-slate-900 border-l border-slate-800 h-full overflow-y-auto shrink-0 custom-scrollbar">
      {selectedSection ? (
        <div>
          <div className="p-4 border-b border-slate-800 flex items-center gap-2 bg-slate-800/30 sticky top-0 z-10 backdrop-blur">
            <SlidersHorizontal size={18} className="text-indigo-400" />
            <h3 className="font-semibold text-slate-200 capitalize">
              {selectedSection.type.replace(/_/g, ' ')} Settings
            </h3>
          </div>
          <div className="p-5 space-y-6">
            {(SECTION_SCHEMAS[selectedSection.type] || []).map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-slate-400 mb-2">{field.label}</label>
                {renderField(
                  field,
                  (selectedSection.props as unknown as Record<string, FieldValue>)[field.key],
                  (val) => store.updateSection(selectedSection.id, { [field.key]: val } as Parameters<typeof store.updateSection>[1])
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <GlobalDesignPanel />
      )}
    </div>
  );
}
