import React, { useState, useCallback, useRef } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import {
  FunnelStepType,
  FUNNEL_STEP_LABELS,
  FUNNEL_STEP_COLORS,
  Funnel,
} from '../../types/builder';
import { FUNNEL_BLUEPRINTS } from '../../lib/funnelTemplates';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Plus, Trash2, Edit2, ArrowRight, Zap, FolderPlus, ChevronRight,
  Loader2, Check, AlertCircle, Sparkles, X, GitFork,
} from 'lucide-react';
import { toast } from 'sonner';
import { SECTION_DEFAULTS } from '../../lib/sectionDefaults';
import { FUNNEL_STEP_TEMPLATES } from '../../lib/funnelTemplates';
import type { Section } from '../../types/builder';
import { nanoid } from 'nanoid';

const STEP_TYPE_OPTIONS: FunnelStepType[] = [
  'optin', 'sales', 'order_bump', 'upsell', 'downsell',
  'thank_you', 'webinar_reg', 'checkout',
];

function StepTypeIcon({ type }: { type: FunnelStepType }) {
  const icons: Record<FunnelStepType, string> = {
    optin: '📧', sales: '💰', order_bump: '🛒', upsell: '⬆️',
    downsell: '⬇️', thank_you: '🎉', webinar_reg: '🎙️', checkout: '💳',
  };
  return <span className="text-lg">{icons[type]}</span>;
}

interface AddStepMenuProps {
  onAdd: (type: FunnelStepType) => void;
  onClose: () => void;
}

function AddStepMenu({ onAdd, onClose }: AddStepMenuProps) {
  return (
    <div
      className="absolute z-50 top-full mt-2 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-3 w-56"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2 px-1 font-bold">Add Step Type</div>
      {STEP_TYPE_OPTIONS.map((type) => (
        <button
          key={type}
          onClick={() => { onAdd(type); onClose(); }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 text-left transition-colors"
        >
          <div
            className="w-6 h-6 rounded-md flex items-center justify-center text-xs shrink-0"
            style={{ background: FUNNEL_STEP_COLORS[type] + '33', color: FUNNEL_STEP_COLORS[type] }}
          >
            <StepTypeIcon type={type} />
          </div>
          <span className="text-sm text-slate-200">{FUNNEL_STEP_LABELS[type]}</span>
        </button>
      ))}
    </div>
  );
}

interface StepCardProps {
  funnelId: string;
  stepId: string;
  type: FunnelStepType;
  name: string;
  conversionRate: number;
  index: number;
  onRemove: () => void;
  onOpen: () => void;
  onRename: (name: string) => void;
}

function StepCard({
  funnelId, stepId, type, name, conversionRate, index,
  onRemove, onOpen, onRename
}: StepCardProps) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(name);
  const color = FUNNEL_STEP_COLORS[type];

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stepId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleRename = () => {
    if (editVal.trim()) onRename(editVal.trim());
    setEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative shrink-0"
    >
      <div
        className="w-52 bg-slate-900 border border-slate-700 hover:border-slate-500 rounded-2xl overflow-hidden shadow-xl transition-all group cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <div
          className="h-1.5 w-full"
          style={{ background: color }}
        />

        <div
          className="relative h-28 flex items-center justify-center overflow-hidden cursor-pointer"
          style={{ background: color + '0a' }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onOpen(); }}
        >
          <div className="flex flex-col items-center gap-1.5 opacity-40">
            <div className="w-24 h-2 rounded-full bg-current" style={{ color }} />
            <div className="w-16 h-1.5 rounded-full bg-slate-600" />
            <div className="w-20 h-1.5 rounded-full bg-slate-600" />
            <div className="w-12 h-1.5 rounded-full bg-slate-600" />
            <div className="mt-1 w-14 h-4 rounded-md" style={{ background: color + '55' }} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div
              className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg backdrop-blur-sm"
              style={{ background: color + '33', color }}
            >
              Click to Edit
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0"
              style={{ background: color + '22', border: `1px solid ${color}44` }}
            >
              <StepTypeIcon type={type} />
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => { e.stopPropagation(); setEditing(true); setEditVal(name); }}
                className="p-1 text-slate-500 hover:text-slate-300 rounded"
              >
                <Edit2 size={12} />
              </button>
              <button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => { e.stopPropagation(); onRemove(); }}
                className="p-1 text-slate-500 hover:text-red-400 rounded"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>

          <div className="mb-1">
            <span
              className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md"
              style={{ color, background: color + '22' }}
            >
              {FUNNEL_STEP_LABELS[type]}
            </span>
          </div>

          {editing ? (
            <input
              autoFocus
              value={editVal}
              onChange={(e) => setEditVal(e.target.value)}
              onBlur={handleRename}
              onPointerDown={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRename();
                if (e.key === 'Escape') setEditing(false);
              }}
              className="w-full mt-1 text-sm font-semibold text-slate-100 bg-slate-800 border border-slate-600 rounded px-2 py-0.5 focus:outline-none focus:border-indigo-500"
            />
          ) : (
            <div className="text-sm font-semibold text-slate-100 mt-1 truncate">{name}</div>
          )}

          <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
            <div className="text-xs text-slate-500">
              Step <span className="text-slate-300 font-medium">{index + 1}</span>
            </div>
            <div className="flex items-center gap-1 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-emerald-400 font-medium">{conversionRate}%</span>
            </div>
          </div>

          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="mt-3"
          >
            <button
              onClick={(e) => { e.stopPropagation(); onOpen(); }}
              className="w-full py-2 text-xs font-semibold bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 rounded-lg transition-colors border border-indigo-600/30"
            >
              Edit Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InsertButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

function InsertButton({ onClick, isOpen }: InsertButtonProps) {
  return (
    <div className="flex items-center shrink-0 gap-0 relative">
      <div className="w-8 h-px bg-slate-700" />
      <ArrowRight size={14} className="text-slate-600 -mx-1" />
      <div className="w-8 h-px bg-slate-700" />
      <div className="relative">
        <button
          onClick={onClick}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all border ${
            isOpen
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-slate-800 border-slate-600 text-slate-400 hover:bg-slate-700 hover:text-white hover:border-slate-500'
          }`}
        >
          <Plus size={14} />
        </button>
      </div>
      <div className="w-8 h-px bg-slate-700" />
      <ArrowRight size={14} className="text-slate-600 -mx-1" />
      <div className="w-8 h-px bg-slate-700" />
    </div>
  );
}

type GenerationStatus = 'idle' | 'generating' | 'done' | 'error';

interface GenerationState {
  status: GenerationStatus;
  currentStep: number;
  total: number;
  completedSteps: string[];
  error?: string;
}

interface AIGenerateModalProps {
  funnelId: string;
  onClose: () => void;
}

function AIGenerateModal({ funnelId, onClose }: AIGenerateModalProps) {
  const store = useBuilderStore();
  const funnel = store.funnels.find(f => f.id === funnelId);
  const [offer, setOffer] = useState('');
  const [selectedBlueprint, setSelectedBlueprint] = useState(0);
  const [genState, setGenState] = useState<GenerationState>({
    status: 'idle',
    currentStep: 0,
    total: 0,
    completedSteps: [],
  });

  const blueprint = FUNNEL_BLUEPRINTS[selectedBlueprint];

  const generate = useCallback(async () => {
    if (!offer.trim() || !funnel) return;

    const steps = blueprint.steps.map(type => ({
      type,
      name: FUNNEL_STEP_LABELS[type],
    }));

    setGenState({ status: 'generating', currentStep: 0, total: steps.length, completedSteps: [] });

    try {
      const response = await fetch(`/api/funnel/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ offer: offer.trim(), steps }),
      });

      if (!response.ok) {
        let errMsg = 'Failed to start generation';
        try {
          const body = await response.json() as { error?: string };
          if (body.error) errMsg = body.error;
        } catch { /* ignore parse errors */ }
        throw new Error(errMsg);
      }

      if (!response.body) {
        throw new Error('No response body from server');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const collectedSteps: Array<{ type: FunnelStepType; name: string; sections: Section[] }> = [];

      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          let event: Record<string, unknown>;
          try {
            event = JSON.parse(line.slice(6)) as Record<string, unknown>;
          } catch {
            continue;
          }

          if (event.type === 'step_start') {
            setGenState(prev => ({
              ...prev,
              currentStep: (event.index as number) + 1,
            }));
          } else if (event.type === 'step_complete') {
            const stepType = event.stepType as FunnelStepType;
            const sectionTypes = FUNNEL_STEP_TEMPLATES[stepType] || [];
            const copy = event.copy as Record<string, string>;

            const sections: Section[] = sectionTypes.map(sType => {
              const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[sType]));
              if (sType === 'hero' || sType === 'cta') {
                if (copy.headline) defaults.headline = copy.headline;
                if (copy.subheadline) defaults.subheadline = copy.subheadline;
                if (copy.ctaText) defaults.ctaText = copy.ctaText;
              }
              return { id: nanoid(), type: sType, props: defaults };
            });

            collectedSteps.push({ type: stepType, name: event.name as string, sections });

            setGenState(prev => ({
              ...prev,
              completedSteps: [...prev.completedSteps, event.name as string],
            }));
          } else if (event.type === 'done') {
            store.addFunnelStepPages(funnelId, collectedSteps, true);
            setGenState(prev => ({ ...prev, status: 'done' }));
            toast.success('Funnel generated!', { description: `${collectedSteps.length} pages created with AI copy.` });
          } else if (event.type === 'error') {
            throw new Error((event.message as string) || 'Generation failed');
          }
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Generation failed';
      setGenState(prev => ({ ...prev, status: 'error', error: msg }));
      toast.error('Generation failed', { description: msg });
    }
  }, [offer, blueprint, funnelId, store, funnel]);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-400" />
              Generate Entire Funnel with AI
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">
              Powered by Anthropic Claude — billed to your Replit credits
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {genState.status === 'idle' && (
            <>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Describe Your Offer</label>
                <textarea
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                  placeholder="e.g. A 6-week online course teaching freelance copywriters how to land $5k/mo clients using LinkedIn..."
                  className="w-full h-28 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-200 p-3 resize-none focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Funnel Blueprint</label>
                <div className="grid grid-cols-2 gap-2">
                  {FUNNEL_BLUEPRINTS.map((bp, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedBlueprint(i)}
                      className={`text-left p-3 rounded-xl border transition-all ${
                        selectedBlueprint === i
                          ? 'border-indigo-500 bg-indigo-600/10'
                          : 'border-slate-700 bg-slate-800/40 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-sm font-semibold text-slate-100 mb-1">{bp.name}</div>
                      <div className="text-[10px] text-slate-500 leading-relaxed">{bp.desc}</div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {bp.steps.map((s, j) => (
                          <span
                            key={j}
                            className="text-[9px] px-1.5 py-0.5 rounded font-medium"
                            style={{ background: FUNNEL_STEP_COLORS[s] + '33', color: FUNNEL_STEP_COLORS[s] }}
                          >
                            {FUNNEL_STEP_LABELS[s]}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {genState.status === 'generating' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-200">
                <Loader2 size={20} className="text-indigo-400 animate-spin" />
                <span className="font-medium">
                  Generating step {genState.currentStep} of {genState.total}...
                </span>
              </div>
              <div className="space-y-2">
                {blueprint.steps.map((stepType, i) => {
                  const stepName = FUNNEL_STEP_LABELS[stepType];
                  const isDone = genState.completedSteps.includes(stepName);
                  const isCurrent = i === genState.currentStep - 1;
                  return (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      isDone ? 'border-emerald-800/50 bg-emerald-950/20'
                        : isCurrent ? 'border-indigo-700/50 bg-indigo-950/20'
                        : 'border-slate-800 bg-slate-900/30'
                    }`}>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        isDone ? 'bg-emerald-600' : isCurrent ? 'bg-indigo-600' : 'bg-slate-700'
                      }`}>
                        {isDone ? <Check size={10} className="text-white" />
                          : isCurrent ? <Loader2 size={10} className="text-white animate-spin" />
                          : <span className="text-[9px] text-slate-400 font-bold">{i + 1}</span>}
                      </div>
                      <span className={`text-sm ${isDone ? 'text-emerald-400' : isCurrent ? 'text-indigo-300' : 'text-slate-500'}`}>
                        {stepName}
                      </span>
                      {isDone && <span className="text-xs text-emerald-500 ml-auto">Done</span>}
                      {isCurrent && <span className="text-xs text-indigo-400 ml-auto">Generating...</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {genState.status === 'done' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} className="text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Funnel Generated!</h3>
              <p className="text-sm text-slate-400">
                {genState.completedSteps.length} pages have been created with AI-written copy.
              </p>
            </div>
          )}

          {genState.status === 'error' && (
            <div className="flex items-start gap-3 p-4 bg-red-950/30 border border-red-800/50 rounded-xl">
              <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-red-300">Generation Failed</div>
                <div className="text-xs text-red-400 mt-1">{genState.error}</div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-800 flex justify-end gap-3">
          {genState.status === 'done' ? (
            <button
              onClick={onClose}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              View Funnel
            </button>
          ) : genState.status === 'generating' ? (
            <button disabled className="px-5 py-2 bg-slate-700 text-slate-400 text-sm rounded-xl cursor-not-allowed flex items-center gap-2">
              <Loader2 size={14} className="animate-spin" /> Generating...
            </button>
          ) : (
            <>
              <button onClick={onClose} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">
                Cancel
              </button>
              <button
                onClick={generate}
                disabled={!offer.trim()}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-colors flex items-center gap-2"
              >
                <Sparkles size={14} />
                Generate Funnel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface FunnelFlowProps {
  funnel: Funnel;
}

function FunnelFlow({ funnel }: FunnelFlowProps) {
  const store = useBuilderStore();
  const [openInsertAt, setOpenInsertAt] = useState<number | null>(null);
  const [showAIModal, setShowAIModal] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const fromIndex = funnel.steps.findIndex(s => s.id === active.id);
    const toIndex = funnel.steps.findIndex(s => s.id === over.id);
    if (fromIndex !== -1 && toIndex !== -1) {
      store.reorderFunnelSteps(funnel.id, fromIndex, toIndex);
    }
  }, [funnel, store]);

  const handleAddStep = useCallback((type: FunnelStepType, afterIndex?: number) => {
    store.addFunnelStep(funnel.id, type, afterIndex);
    toast.success(`${FUNNEL_STEP_LABELS[type]} step added`);
  }, [funnel.id, store]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100">{funnel.name}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{funnel.steps.length} steps</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAIModal(true)}
            className="flex items-center gap-2 px-3 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-600/40 text-indigo-400 text-sm font-semibold rounded-xl transition-colors"
          >
            <Sparkles size={14} />
            Generate with AI
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-auto">
        <div className="min-h-full flex items-center p-8">
          {funnel.steps.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
              <div className="w-24 h-24 rounded-2xl bg-indigo-600/10 border border-indigo-600/20 flex items-center justify-center">
                <GitFork size={40} className="text-indigo-500" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-200 mb-2">Build Your Funnel</h3>
                <p className="text-slate-500 text-sm max-w-xs">
                  Add steps to create your conversion funnel, or use AI to generate the whole thing.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAIModal(true)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <Sparkles size={14} />
                  Generate with AI
                </button>
                <div className="relative">
                  <button
                    onClick={() => setOpenInsertAt(openInsertAt === -1 ? null : -1)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold rounded-xl transition-colors border border-slate-700"
                  >
                    <Plus size={14} />
                    Add Step
                  </button>
                  {openInsertAt === -1 && (
                    <AddStepMenu
                      onAdd={(type) => handleAddStep(type)}
                      onClose={() => setOpenInsertAt(null)}
                    />
                  )}
                </div>
              </div>
            </div>
          ) : (
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={funnel.steps.map(s => s.id)} strategy={horizontalListSortingStrategy}>
                <div className="flex items-center gap-0">
                  {funnel.steps.map((step, i) => (
                    <React.Fragment key={step.id}>
                      <StepCard
                        funnelId={funnel.id}
                        stepId={step.id}
                        type={step.type}
                        name={step.name}
                        conversionRate={step.conversionRate}
                        index={i}
                        onRemove={() => {
                          store.removeFunnelStep(funnel.id, step.id);
                          toast.success('Step removed');
                        }}
                        onOpen={() => store.openFunnelStep(funnel.id, step.id)}
                        onRename={(name) => store.updateFunnelStep(funnel.id, step.id, { name })}
                      />
                      {i < funnel.steps.length - 1 && (
                        <div className="relative" key={`insert-${i}`}>
                          <InsertButton
                            onClick={() => setOpenInsertAt(openInsertAt === i ? null : i)}
                            isOpen={openInsertAt === i}
                          />
                          {openInsertAt === i && (
                            <AddStepMenu
                              onAdd={(type) => { handleAddStep(type, i); setOpenInsertAt(null); }}
                              onClose={() => setOpenInsertAt(null)}
                            />
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  ))}

                  <div className="flex items-center shrink-0 ml-2 relative">
                    <div className="w-8 h-px bg-slate-700" />
                    <ArrowRight size={14} className="text-slate-600 -mx-1" />
                    <div className="w-8 h-px bg-slate-700" />
                    <div className="relative">
                      <button
                        onClick={() => setOpenInsertAt(openInsertAt === 999 ? null : 999)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border ${
                          openInsertAt === 999
                            ? 'bg-indigo-600 border-indigo-500 text-white'
                            : 'bg-slate-800 border-slate-600 text-slate-400 hover:bg-slate-700 hover:text-white'
                        }`}
                      >
                        <Plus size={16} />
                      </button>
                      {openInsertAt === 999 && (
                        <AddStepMenu
                          onAdd={(type) => { handleAddStep(type); setOpenInsertAt(null); }}
                          onClose={() => setOpenInsertAt(null)}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>

      {showAIModal && (
        <AIGenerateModal funnelId={funnel.id} onClose={() => setShowAIModal(false)} />
      )}
    </div>
  );
}

export function FunnelView() {
  const store = useBuilderStore();
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const escapedRef = useRef(false);

  const activeFunnel = store.funnels.find(f => f.id === store.activeFunnelId);

  const handleCreate = () => {
    if (escapedRef.current) {
      escapedRef.current = false;
      return;
    }
    const name = newName.trim() || 'My Funnel';
    store.createFunnel(name);
    setNewName('');
    setIsCreating(false);
    toast.success(`"${name}" created`);
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-56 shrink-0 border-r border-slate-800 flex flex-col overflow-hidden bg-slate-950/50">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Funnels</h3>
            <button
              onClick={() => setIsCreating(true)}
              className="p-1 text-slate-500 hover:text-indigo-400 hover:bg-slate-800 rounded transition-colors"
              title="New funnel"
            >
              <FolderPlus size={14} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {store.funnels.map((funnel) => (
            <div
              key={funnel.id}
              className={`group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                funnel.id === store.activeFunnelId
                  ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-600/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
              }`}
              onClick={() => store.setActiveFunnel(funnel.id)}
            >
              {editingId === funnel.id ? (
                <input
                  autoFocus
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => {
                    if (!escapedRef.current && editingName.trim()) {
                      store.renameFunnel(funnel.id, editingName.trim());
                    }
                    escapedRef.current = false;
                    setEditingId(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (editingName.trim()) store.renameFunnel(funnel.id, editingName.trim());
                      setEditingId(null);
                    }
                    if (e.key === 'Escape') {
                      escapedRef.current = true;
                      setEditingId(null);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 bg-slate-800 text-slate-200 text-xs rounded px-1 py-0.5 focus:outline-none border border-indigo-500"
                />
              ) : (
                <span className="text-xs font-medium truncate">{funnel.name}</span>
              )}
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-1 shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); setEditingId(funnel.id); setEditingName(funnel.name); }}
                  className="p-0.5 hover:text-white"
                >
                  <Edit2 size={10} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); store.deleteFunnel(funnel.id); }}
                  className="p-0.5 hover:text-red-400"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            </div>
          ))}

          {isCreating && (
            <div className="p-2">
              <input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Funnel name..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreate();
                  if (e.key === 'Escape') {
                    escapedRef.current = true;
                    setIsCreating(false);
                    setNewName('');
                  }
                }}
                onBlur={handleCreate}
                className="w-full bg-slate-800 border border-indigo-500 rounded-lg text-xs text-slate-200 px-3 py-2 focus:outline-none"
              />
            </div>
          )}

          {store.funnels.length === 0 && !isCreating && (
            <div className="text-center py-8 px-3">
              <Zap size={24} className="text-slate-700 mx-auto mb-2" />
              <p className="text-xs text-slate-600">No funnels yet</p>
              <button
                onClick={() => setIsCreating(true)}
                className="mt-3 text-xs text-indigo-400 hover:text-indigo-300 underline"
              >
                Create your first funnel
              </button>
            </div>
          )}
        </div>

        <div className="p-3 border-t border-slate-800">
          <button
            onClick={() => store.setAppMode('builder')}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ChevronRight size={12} className="rotate-180" />
            Back to Page Builder
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {activeFunnel ? (
          <FunnelFlow funnel={activeFunnel} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-slate-500">
            <GitFork size={48} className="text-slate-700" />
            <div className="text-center">
              <h3 className="text-lg font-semibold text-slate-400 mb-2">No funnel selected</h3>
              <p className="text-sm">Create a funnel from the sidebar to get started</p>
            </div>
            <button
              onClick={() => setIsCreating(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Create Funnel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
