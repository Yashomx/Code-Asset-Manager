import React from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useBuilderStore } from '../store/useBuilderStore';
import { SectionWrapper } from './SectionWrapper';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Section } from '../types/builder';

export function Canvas() {
  const store = useBuilderStore();
  const activePage = store.pages.find(p => p.id === store.activePageId);
  const sections: Section[] = activePage?.sections || [];

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = sections.findIndex(s => s.id === active.id);
    const newIndex = sections.findIndex(s => s.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    store.moveSection(oldIndex, newIndex);
  };

  let containerWidthClass = 'max-w-full';
  let wrapperClass = 'w-full min-h-full flex flex-col bg-slate-900';

  if (store.previewMode === 'mobile') {
    containerWidthClass = 'w-[375px] shrink-0';
    wrapperClass = 'w-full min-h-full flex items-start justify-center bg-slate-950 py-16';
  } else if (store.previewMode === 'tablet') {
    containerWidthClass = 'w-[768px] shrink-0';
    wrapperClass = 'w-full min-h-full flex items-start justify-center bg-slate-950 py-12';
  }

  return (
    <div
      className="flex-1 overflow-y-auto overflow-x-hidden relative"
      onClick={() => store.selectSection(null)}
    >
      <div className={wrapperClass}>
        <div className={`${containerWidthClass} bg-white shadow-2xl relative transition-all duration-300 origin-top`}>

          {store.previewMode === 'mobile' && (
            <div className="absolute -inset-5 border-[14px] border-slate-700 rounded-[3.5rem] pointer-events-none z-50 shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-700 rounded-b-2xl flex items-center justify-center">
                <div className="w-12 h-1.5 bg-slate-600 rounded-full"></div>
              </div>
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-20 h-1 bg-slate-600 rounded-full"></div>
            </div>
          )}

          {store.previewMode === 'tablet' && (
            <div className="absolute -inset-6 border-[18px] border-slate-700 rounded-[2rem] pointer-events-none z-50 shadow-2xl">
              <div className="absolute top-1/2 -left-3.5 -translate-y-1/2 w-1 h-8 bg-slate-600 rounded-full"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-3 w-10 h-10 border-2 border-slate-600 rounded-full bg-slate-700"></div>
            </div>
          )}

          <div
            className="w-full min-h-[80vh] flex flex-col bg-white overflow-hidden relative z-10"
            style={{
              borderRadius: store.previewMode === 'mobile'
                ? '2.5rem'
                : store.previewMode === 'tablet'
                ? '1rem'
                : '0'
            }}
          >
            <AnimatePresence mode="wait">
              {sections.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center text-slate-500 h-full py-24"
                >
                  <div className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center mb-6">
                    <ArrowRight size={32} className="text-slate-300" />
                  </div>
                  <h3 className="text-xl font-medium text-slate-900">Your page is empty</h3>
                  <p className="mt-2 text-slate-400">Drag or click sections from the Blocks panel to begin.</p>
                </motion.div>
              ) : (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
                    <AnimatePresence>
                      {sections.map((section, index) => (
                        <motion.div
                          key={section.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                        >
                          <SectionWrapper
                            section={section}
                            index={index}
                            totalSections={sections.length}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </SortableContext>
                </DndContext>
              )}
            </AnimatePresence>

            {sections.length >= 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-indigo-50 border border-indigo-100 p-4 m-8 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">💡</span>
                  <p className="text-indigo-900 font-medium">Pages with testimonials convert 34% better.</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); store.addSection('testimonials'); }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700"
                >
                  Add Testimonials
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
