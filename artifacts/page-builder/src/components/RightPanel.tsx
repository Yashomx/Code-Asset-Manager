import React from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { SECTION_SCHEMAS, SECTION_VARIANTS } from '../lib/sectionDefaults';
import type { SectionSchemaField } from '../types/builder';
import { Settings, SlidersHorizontal, Sparkles, Layers } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';

type FieldValue = string | number | boolean | Record<string, unknown>[] | null | undefined;

function renderField(
  field: SectionSchemaField,
  value: FieldValue,
  onChange: (val: FieldValue) => void
): React.ReactNode {
  switch (field.type) {
    case 'text':
      return (
        <Input
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          className="bg-slate-950 border-slate-700 text-slate-200 focus-visible:ring-indigo-500"
        />
      );

    case 'textarea':
      return (
        <Textarea
          value={(value as string) || ''}
          onChange={(e) => onChange(e.target.value)}
          className="bg-slate-950 border-slate-700 text-slate-200 focus-visible:ring-indigo-500 h-24 resize-none"
        />
      );

    case 'color':
      return (
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={(value as string) || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent shrink-0"
          />
          <Input
            value={(value as string) || ''}
            onChange={(e) => onChange(e.target.value)}
            className="bg-slate-950 border-slate-700 text-slate-200 font-mono focus-visible:ring-indigo-500"
          />
        </div>
      );

    case 'select':
      return (
        <Select
          value={(value as string) || ''}
          onValueChange={(val) => onChange(val)}
        >
          <SelectTrigger className="bg-slate-950 border-slate-700 text-slate-200 focus:ring-indigo-500">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-900 border-slate-700">
            {field.options?.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="text-slate-200 focus:bg-indigo-600 focus:text-white"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );

    case 'image':
      return (
        <div className="space-y-2">
          <Input
            value={(value as string) || ''}
            placeholder="https://..."
            onChange={(e) => onChange(e.target.value)}
            className="bg-slate-950 border-slate-700 text-slate-200 focus-visible:ring-indigo-500"
          />
          <div className="w-full py-2 bg-slate-800/50 text-xs text-indigo-400/60 rounded flex justify-center items-center gap-1 border border-slate-700/50">
            <Sparkles size={12} /> AI Image Suggestions (Phase 4)
          </div>
        </div>
      );

    case 'boolean':
      return (
        <div className="flex items-center gap-3">
          <Switch
            checked={!!value}
            onCheckedChange={(checked) => onChange(checked)}
            className="data-[state=checked]:bg-indigo-600"
          />
          <span className="text-sm text-slate-400">{value ? 'Enabled' : 'Disabled'}</span>
        </div>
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

const selectClass = 'bg-slate-950 border-slate-700 text-slate-200 focus:ring-indigo-500';
const selectContentClass = 'bg-slate-900 border-slate-700';
const selectItemClass = 'text-slate-200 focus:bg-indigo-600 focus:text-white';

function GlobalDesignPanel() {
  const store = useBuilderStore();
  const { globalTokens } = store;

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
                className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent shrink-0"
              />
              <Input
                value={globalTokens.primaryColor}
                onChange={(e) => store.updateGlobalTokens({ primaryColor: e.target.value })}
                className="bg-slate-950 border-slate-700 text-slate-200 font-mono focus-visible:ring-indigo-500"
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
                className="w-8 h-8 rounded cursor-pointer border-0 p-0 bg-transparent shrink-0"
              />
              <Input
                value={globalTokens.accentColor}
                onChange={(e) => store.updateGlobalTokens({ accentColor: e.target.value })}
                className="bg-slate-950 border-slate-700 text-slate-200 font-mono focus-visible:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-5">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Typography</h4>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Heading Font</label>
            <Select value={globalTokens.headingFont} onValueChange={(v) => store.updateGlobalTokens({ headingFont: v })}>
              <SelectTrigger className={selectClass}><SelectValue /></SelectTrigger>
              <SelectContent className={selectContentClass}>
                <SelectItem value="Inter" className={selectItemClass}>Inter (Sans)</SelectItem>
                <SelectItem value="Playfair Display" className={selectItemClass}>Playfair (Serif)</SelectItem>
                <SelectItem value="Roboto Mono" className={selectItemClass}>Roboto (Mono)</SelectItem>
                <SelectItem value="Georgia" className={selectItemClass}>Georgia (Classic Serif)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Body Font</label>
            <Select value={globalTokens.bodyFont} onValueChange={(v) => store.updateGlobalTokens({ bodyFont: v })}>
              <SelectTrigger className={selectClass}><SelectValue /></SelectTrigger>
              <SelectContent className={selectContentClass}>
                <SelectItem value="Inter" className={selectItemClass}>Inter (Sans)</SelectItem>
                <SelectItem value="Roboto Mono" className={selectItemClass}>Roboto (Mono)</SelectItem>
                <SelectItem value="Georgia" className={selectItemClass}>Georgia (Serif)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-800 pt-5">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Shape & Style</h4>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Border Radius</label>
            <Select value={globalTokens.borderRadius} onValueChange={(v) => store.updateGlobalTokens({ borderRadius: v })}>
              <SelectTrigger className={selectClass}><SelectValue /></SelectTrigger>
              <SelectContent className={selectContentClass}>
                <SelectItem value="0" className={selectItemClass}>Sharp (0px)</SelectItem>
                <SelectItem value="0.25rem" className={selectItemClass}>Soft (4px)</SelectItem>
                <SelectItem value="0.5rem" className={selectItemClass}>Rounded (8px)</SelectItem>
                <SelectItem value="1rem" className={selectItemClass}>Rounder (16px)</SelectItem>
                <SelectItem value="9999px" className={selectItemClass}>Pill</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Button Style</label>
            <Select value={globalTokens.buttonStyle} onValueChange={(v) => store.updateGlobalTokens({ buttonStyle: v as 'filled' | 'outline' })}>
              <SelectTrigger className={selectClass}><SelectValue /></SelectTrigger>
              <SelectContent className={selectContentClass}>
                <SelectItem value="filled" className={selectItemClass}>Filled</SelectItem>
                <SelectItem value="outline" className={selectItemClass}>Outline</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Shadow Style</label>
            <Select value={globalTokens.shadowStyle} onValueChange={(v) => store.updateGlobalTokens({ shadowStyle: v as 'none' | 'sm' | 'md' | 'lg' })}>
              <SelectTrigger className={selectClass}><SelectValue /></SelectTrigger>
              <SelectContent className={selectContentClass}>
                <SelectItem value="none" className={selectItemClass}>None</SelectItem>
                <SelectItem value="sm" className={selectItemClass}>Subtle</SelectItem>
                <SelectItem value="md" className={selectItemClass}>Medium</SelectItem>
                <SelectItem value="lg" className={selectItemClass}>Bold</SelectItem>
              </SelectContent>
            </Select>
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
  const variants = selectedSection ? (SECTION_VARIANTS[selectedSection.type] ?? null) : null;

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

          {variants && variants.length > 0 && (
            <div className="p-4 border-b border-slate-800 bg-slate-900/60">
              <div className="flex items-center gap-2 mb-3">
                <Layers size={13} className="text-slate-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Layout Variants</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {variants.map(variant => {
                  const sectionProps = selectedSection.props as unknown as Record<string, FieldValue>;
                  const isActive = variant.props.layout
                    ? sectionProps.layout === variant.props.layout
                    : variant.props.bgColor
                    ? sectionProps.bgColor === variant.props.bgColor
                    : false;
                  return (
                    <button
                      key={variant.id}
                      onClick={() => store.updateSection(
                        selectedSection.id,
                        variant.props as Parameters<typeof store.updateSection>[1]
                      )}
                      className={`text-left p-2.5 rounded-lg border transition-all ${
                        isActive
                          ? 'border-indigo-500 bg-indigo-600/15 text-indigo-300'
                          : 'border-slate-700 bg-slate-800/40 text-slate-400 hover:border-slate-600 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-semibold leading-tight">{variant.label}</div>
                      <div className="text-[10px] mt-0.5 leading-snug opacity-70">{variant.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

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
