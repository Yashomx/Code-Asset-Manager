import React, { useState, useEffect, useRef } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Section } from '../types/builder';
import { SectionRenderer } from './sections/SectionRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { Trash2, Copy, ChevronUp, ChevronDown, GripVertical, Sparkles, Bookmark, Check } from 'lucide-react';
import { saveBlock } from '../lib/savedBlocks';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';

interface ContextMenuState {
  x: number;
  y: number;
  visible: boolean;
}

interface Props {
  section: Section;
  index: number;
  totalSections: number;
}

export function SectionWrapper({ section, index, totalSections }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id });
  
  const selectedSectionId = useBuilderStore(s => s.selectedSectionId);
  const selectSection = useBuilderStore(s => s.selectSection);
  const removeSection = useBuilderStore(s => s.removeSection);
  const moveSection = useBuilderStore(s => s.moveSection);
  const duplicateSection = useBuilderStore(s => s.duplicateSection);

  const isSelected = selectedSectionId === section.id;
  const [savingName, setSavingName] = useState('');
  const [showSaveInput, setShowSaveInput] = useState(false);
  const [ctxMenu, setCtxMenu] = useState<ContextMenuState>({ x: 0, y: 0, visible: false });
  const ctxRef = useRef<HTMLDivElement>(null);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
    opacity: isDragging ? 0.4 : 1,
  };

  // Close context menu on outside click
  useEffect(() => {
    if (!ctxMenu.visible) return;
    const handler = (e: MouseEvent) => {
      if (ctxRef.current && !ctxRef.current.contains(e.target as Node)) {
        setCtxMenu(m => ({ ...m, visible: false }));
      }
    };
    window.addEventListener('mousedown', handler);
    return () => window.removeEventListener('mousedown', handler);
  }, [ctxMenu.visible]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    selectSection(section.id);
    const menuW = 200;
    const menuH = 200;
    const x = Math.min(e.clientX, window.innerWidth - menuW - 8);
    const y = Math.min(e.clientY, window.innerHeight - menuH - 8);
    setCtxMenu({ x, y, visible: true });
  };

  const closeCtx = () => setCtxMenu(m => ({ ...m, visible: false }));

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    duplicateSection(section.id);
  };

  const handleMoveUp = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index > 0) moveSection(index, index - 1);
  };

  const handleMoveDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index < totalSections - 1) moveSection(index, index + 1);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeSection(section.id);
  };

  const openSaveInput = () => {
    const defaultName = section.type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    setSavingName(defaultName);
    setShowSaveInput(true);
  };

  const handleSaveConfirm = (e?: React.MouseEvent | React.KeyboardEvent) => {
    e?.stopPropagation();
    const name = savingName.trim() || section.type;
    const ok = saveBlock({
      id: nanoid(),
      name,
      savedAt: new Date().toISOString(),
      section: {
        type: section.type,
        props: section.props as unknown as Record<string, unknown>,
      },
    });
    setShowSaveInput(false);
    setSavingName('');
    if (ok) {
      toast.success('Block saved!', { description: `"${name}" saved to My Saved in Template Library.` });
    } else {
      toast.error('Could not save block', { description: 'Storage may be full or unavailable.' });
    }
  };

  const handleSaveKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSaveConfirm(e);
    else if (e.key === 'Escape') setShowSaveInput(false);
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`relative group cursor-pointer border-2 transition-colors ${isSelected ? 'border-indigo-500' : 'border-transparent hover:border-indigo-500/30'}`}
      onClick={(e) => { e.stopPropagation(); selectSection(section.id); }}
      onContextMenu={handleContextMenu}
    >
      {/* Save name input popover (opened from context menu or toolbar) */}
      {showSaveInput && (
        <div
          className="absolute top-14 right-4 z-50 bg-slate-800 border border-slate-600 rounded-xl shadow-2xl p-3 flex items-center gap-2 min-w-[220px]"
          onClick={(e) => e.stopPropagation()}
        >
          <Bookmark size={14} className="text-indigo-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={savingName}
            onChange={(e) => setSavingName(e.target.value)}
            onKeyDown={handleSaveKeyDown}
            placeholder="Block name..."
            className="flex-1 bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-indigo-500 min-w-0"
          />
          <button
            onClick={handleSaveConfirm}
            className="p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
          >
            <Check size={13} />
          </button>
        </div>
      )}

      {/* Floating Toolbar (visible on hover or when selected) */}
      <div className={`absolute top-4 right-4 bg-slate-900 border border-slate-700 shadow-2xl rounded-lg p-1 flex items-center gap-1 z-40 transition-opacity duration-200 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        <div {...attributes} {...listeners} className="p-2 text-slate-400 hover:text-white cursor-grab hover:bg-slate-800 rounded">
          <GripVertical size={16} />
        </div>
        <div className="w-px h-4 bg-slate-700 mx-1" />
        <button onClick={handleMoveUp} disabled={index === 0} className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent hover:bg-slate-800 rounded">
          <ChevronUp size={16} />
        </button>
        <button onClick={handleMoveDown} disabled={index === totalSections - 1} className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent hover:bg-slate-800 rounded">
          <ChevronDown size={16} />
        </button>
        <div className="w-px h-4 bg-slate-700 mx-1" />
        <button onClick={handleDuplicate} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded" title="Duplicate">
          <Copy size={16} />
        </button>
        <button className="p-2 text-indigo-400 hover:text-indigo-300 hover:bg-slate-800 rounded relative group/ai" title="AI Edit (coming soon)">
          <Sparkles size={16} />
        </button>
        <div className="w-px h-4 bg-slate-700 mx-1" />
        <button onClick={handleDelete} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded" title="Delete">
          <Trash2 size={16} />
        </button>
      </div>

      {/* Right-click context menu */}
      {ctxMenu.visible && (
        <div
          ref={ctxRef}
          className="fixed bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1.5 min-w-[180px] z-[999]"
          style={{ left: ctxMenu.x, top: ctxMenu.y, transform: 'translateY(-8px)' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => { closeCtx(); openSaveInput(); }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:bg-indigo-600/20 hover:text-indigo-300 transition-colors"
          >
            <Bookmark size={14} className="text-indigo-400" />
            Save as Template…
          </button>
          <div className="h-px bg-slate-800 my-1" />
          <button
            onClick={() => { closeCtx(); duplicateSection(section.id); }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <Copy size={14} className="text-slate-400" />
            Duplicate Section
          </button>
          <button
            onClick={() => { closeCtx(); if (index > 0) moveSection(index, index - 1); }}
            disabled={index === 0}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronUp size={14} className="text-slate-400" />
            Move Up
          </button>
          <button
            onClick={() => { closeCtx(); if (index < totalSections - 1) moveSection(index, index + 1); }}
            disabled={index === totalSections - 1}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronDown size={14} className="text-slate-400" />
            Move Down
          </button>
          <div className="h-px bg-slate-800 my-1" />
          <button
            onClick={() => { closeCtx(); removeSection(section.id); }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-400 hover:bg-red-950/30 hover:text-red-300 transition-colors"
          >
            <Trash2 size={14} />
            Delete Section
          </button>
        </div>
      )}

      {/* Render the actual section content */}
      <div className={`pointer-events-none ${isDragging ? 'opacity-50' : ''}`}>
        <SectionRenderer section={section} />
      </div>
    </div>
  );
}
