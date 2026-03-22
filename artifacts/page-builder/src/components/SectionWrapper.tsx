import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Section } from '../types/builder';
import { SectionRenderer } from './sections/SectionRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { Trash2, Copy, ChevronUp, ChevronDown, GripVertical, Sparkles } from 'lucide-react';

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

  const isSelected = selectedSectionId === section.id;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
    opacity: isDragging ? 0.4 : 1,
  };

  const duplicateSection = useBuilderStore(s => s.duplicateSection);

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

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`relative group cursor-pointer border-2 transition-colors ${isSelected ? 'border-indigo-500' : 'border-transparent hover:border-indigo-500/30'}`}
      onClick={(e) => {
        e.stopPropagation();
        selectSection(section.id);
      }}
    >
      {/* Floating Toolbar (visible on hover or when selected) */}
      <div className={`absolute top-4 right-4 bg-slate-900 border border-slate-700 shadow-2xl rounded-lg p-1 flex items-center gap-1 z-50 transition-opacity duration-200 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        <div {...attributes} {...listeners} className="p-2 text-slate-400 hover:text-white cursor-grab hover:bg-slate-800 rounded">
          <GripVertical size={16} />
        </div>
        <div className="w-px h-4 bg-slate-700 mx-1"></div>
        <button onClick={handleMoveUp} disabled={index === 0} className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent hover:bg-slate-800 rounded">
          <ChevronUp size={16} />
        </button>
        <button onClick={handleMoveDown} disabled={index === totalSections - 1} className="p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent hover:bg-slate-800 rounded">
          <ChevronDown size={16} />
        </button>
        <div className="w-px h-4 bg-slate-700 mx-1"></div>
        <button onClick={handleDuplicate} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded" title="Duplicate">
          <Copy size={16} />
        </button>
        <button className="p-2 text-indigo-400 hover:text-indigo-300 hover:bg-slate-800 rounded relative group/ai" title="AI Edit (Phase 5)">
          <Sparkles size={16} />
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs text-slate-300 py-1 px-2 rounded opacity-0 group-hover/ai:opacity-100 pointer-events-none whitespace-nowrap">Phase 5</span>
        </button>
        <div className="w-px h-4 bg-slate-700 mx-1"></div>
        <button onClick={handleDelete} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded" title="Delete">
          <Trash2 size={16} />
        </button>
      </div>

      {/* Render the actual section content */}
      <div className={`pointer-events-none ${isDragging ? 'opacity-50' : ''}`}>
        <SectionRenderer section={section} />
      </div>
    </div>
  );
}
