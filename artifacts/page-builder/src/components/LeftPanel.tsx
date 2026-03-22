import React, { useState, useEffect } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import type { SectionType, Section, Page } from '../types/builder';
import { SECTION_VARIANTS } from '../lib/sectionDefaults';
import { SECTION_DEFAULTS } from '../lib/sectionDefaults';
import { getSavedBlocks, deleteSavedBlock } from '../lib/savedBlocks';
import type { SavedBlock } from '../lib/savedBlocks';
import { Layers, LayoutTemplate, FileText, Plus, GripVertical, Trash2, Eye, Edit2, Check, X, Bookmark } from 'lucide-react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { nanoid } from 'nanoid';
import { toast } from 'sonner';

const BLOCKS: { category: string, items: { type: SectionType, label: string }[] }[] = [
  { category: 'Hero & Video', items: [
    { type: 'hero', label: 'Hero Section' },
    { type: 'vsl', label: 'Video Sales Letter' }
  ]},
  { category: 'Content', items: [
    { type: 'features', label: 'Features Grid' },
    { type: 'testimonials', label: 'Testimonials' },
    { type: 'faq', label: 'FAQ Accordion' },
    { type: 'testimonial_carousel', label: 'Testimonial Carousel' },
    { type: 'image_gallery', label: 'Image Gallery' }
  ]},
  { category: 'Conversion', items: [
    { type: 'cta', label: 'Call to Action' },
    { type: 'countdown', label: 'Countdown Timer' },
    { type: 'checkout', label: 'Checkout Form' },
    { type: 'order_bump', label: 'Order Bump' },
    { type: 'upsell', label: 'Upsell / OTO' }
  ]},
  { category: 'Page Templates', items: [
    { type: 'pricing', label: 'Pricing Table' },
    { type: 'thank_you', label: 'Thank You Page' },
    { type: 'webinar', label: 'Webinar Reg' }
  ]},
];

function VariantMiniWireframe({ type, variantId }: { type: SectionType; variantId: string }) {
  const key = `${type}__${variantId}`;
  const wireframes: Record<string, React.ReactNode> = {
    hero__centered: (
      <div className="w-full h-10 bg-slate-700 flex flex-col items-center justify-center gap-0.5 px-1">
        <div className="w-10 h-1 bg-slate-400 rounded" />
        <div className="w-7 h-0.5 bg-slate-600 rounded" />
        <div className="w-5 h-1.5 bg-indigo-500 rounded mt-0.5" />
      </div>
    ),
    hero__split: (
      <div className="w-full h-10 bg-slate-700 flex">
        <div className="flex-1 flex flex-col justify-center gap-0.5 px-1">
          <div className="w-full h-1 bg-slate-400 rounded" />
          <div className="w-4/5 h-0.5 bg-slate-600 rounded" />
          <div className="w-3 h-1.5 bg-indigo-500 rounded mt-0.5" />
        </div>
        <div className="w-2/5 bg-slate-600 flex items-center justify-center">
          <div className="w-3 h-3 bg-slate-500 rounded" />
        </div>
      </div>
    ),
    hero__video: (
      <div className="w-full h-10 bg-slate-700 flex flex-col items-center justify-center gap-0.5">
        <div className="w-4 h-4 border border-slate-400 rounded-full flex items-center justify-center">
          <div className="w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-slate-300 ml-0.5" />
        </div>
        <div className="w-8 h-0.5 bg-slate-500 rounded" />
      </div>
    ),
    'hero__image-bg': (
      <div className="w-full h-10 bg-slate-600 flex flex-col items-center justify-center gap-0.5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-500/30 to-slate-900/60" />
        <div className="relative w-8 h-1 bg-white/70 rounded" />
        <div className="relative w-4 h-1.5 bg-indigo-400 rounded mt-0.5" />
      </div>
    ),
    features__grid: (
      <div className="w-full h-10 flex gap-0.5 p-0.5">
        {[0,1,2].map(i => (
          <div key={i} className="flex-1 bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5">
            <div className="w-2 h-2 bg-indigo-500/70 rounded" />
            <div className="w-3 h-0.5 bg-slate-500 rounded" />
          </div>
        ))}
      </div>
    ),
    features__list: (
      <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-1">
        {[0,1,2].map(i => (
          <div key={i} className="flex items-center gap-1">
            <div className="w-2 h-2 bg-indigo-500/50 rounded shrink-0" />
            <div className="flex-1 h-0.5 bg-slate-600 rounded" />
          </div>
        ))}
      </div>
    ),
    features__alternating: (
      <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-0.5">
        <div className="flex gap-0.5">
          <div className="w-3 h-3 bg-slate-600 rounded" />
          <div className="flex-1 flex flex-col justify-center gap-0.5">
            <div className="w-full h-0.5 bg-slate-600 rounded" />
          </div>
        </div>
        <div className="flex gap-0.5">
          <div className="flex-1 flex flex-col justify-center gap-0.5">
            <div className="w-full h-0.5 bg-slate-600 rounded" />
          </div>
          <div className="w-3 h-3 bg-slate-600 rounded" />
        </div>
      </div>
    ),
    testimonials__grid: (
      <div className="w-full h-10 flex gap-0.5 p-0.5">
        {[0,1].map(i => (
          <div key={i} className="flex-1 bg-slate-700 rounded p-0.5 flex flex-col justify-between">
            <div className="w-full h-0.5 bg-slate-600 rounded" />
            <div className="flex items-center gap-0.5">
              <div className="w-2 h-2 bg-slate-500 rounded-full" />
              <div className="w-4 h-0.5 bg-slate-600 rounded" />
            </div>
          </div>
        ))}
      </div>
    ),
    testimonials__masonry: (
      <div className="w-full h-10 flex gap-0.5 p-0.5">
        <div className="w-2/5 flex flex-col gap-0.5">
          <div className="flex-1 bg-slate-700 rounded" />
          <div className="bg-slate-600 rounded h-2" />
        </div>
        <div className="w-3/5 flex flex-col gap-0.5">
          <div className="bg-slate-600 rounded h-2" />
          <div className="flex-1 bg-slate-700 rounded" />
        </div>
      </div>
    ),
    testimonials__wall: (
      <div className="w-full h-10 bg-slate-700 flex items-center justify-center">
        <div className="w-3/4 bg-slate-600 rounded flex flex-col items-center justify-center py-0.5 gap-0.5">
          <div className="w-8 h-0.5 bg-slate-400 rounded" />
          <div className="w-4 h-0.5 bg-slate-500 rounded" />
        </div>
      </div>
    ),
    cta__brand: (
      <div className="w-full h-10 bg-indigo-700/50 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-indigo-300/70 rounded" />
        <div className="w-5 h-1.5 bg-white/40 rounded" />
      </div>
    ),
    cta__dark: (
      <div className="w-full h-10 bg-slate-900 flex flex-col items-center justify-center gap-0.5 border border-slate-600">
        <div className="w-8 h-0.5 bg-slate-300/70 rounded" />
        <div className="w-5 h-1.5 bg-indigo-500/60 rounded" />
      </div>
    ),
    cta__light: (
      <div className="w-full h-10 bg-slate-200 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-slate-500/70 rounded" />
        <div className="w-5 h-1.5 bg-indigo-600/60 rounded" />
      </div>
    ),
    cta__gradient: (
      <div className="w-full h-10 bg-gradient-to-r from-indigo-700/60 to-purple-700/60 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-white/60 rounded" />
        <div className="w-5 h-1.5 bg-white/30 rounded" />
      </div>
    ),
    pricing__cards: (
      <div className="w-full h-10 flex gap-0.5 p-0.5">
        <div className="flex-1 bg-slate-700 rounded" />
        <div className="flex-1 bg-indigo-700/60 rounded border border-indigo-400/40" />
        <div className="flex-1 bg-slate-700 rounded" />
      </div>
    ),
    pricing__compact: (
      <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-1">
        {[0,1,2].map(i => (
          <div key={i} className="flex items-center justify-between py-0.5 border-b border-slate-600">
            <div className="w-8 h-0.5 bg-slate-500 rounded" />
            <div className="w-4 h-0.5 bg-indigo-400/60 rounded" />
          </div>
        ))}
      </div>
    ),
    pricing__centered: (
      <div className="w-full h-10 flex items-center justify-center">
        <div className="w-3/4 h-8 bg-indigo-700/30 border border-indigo-500/30 rounded flex flex-col items-center justify-center gap-0.5">
          <div className="w-5 h-0.5 bg-indigo-300/60 rounded" />
          <div className="w-3 h-1.5 bg-indigo-500 rounded" />
        </div>
      </div>
    ),
    faq__accordion: (
      <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-1">
        {[0,1,2].map(i => (
          <div key={i} className="flex items-center justify-between">
            <div className="w-8 h-0.5 bg-slate-500 rounded" />
            <div className="w-1.5 h-1.5 border border-slate-500 rounded-sm" />
          </div>
        ))}
      </div>
    ),
    faq__simple: (
      <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-1">
        {[0,1].map(i => (
          <div key={i} className="flex flex-col gap-0.5">
            <div className="w-8 h-0.5 bg-slate-400 rounded" />
            <div className="w-10 h-0.5 bg-slate-600 rounded" />
          </div>
        ))}
      </div>
    ),
    'faq__two-col': (
      <div className="w-full h-10 flex gap-1 p-0.5">
        <div className="flex-1 flex flex-col justify-center gap-0.5">
          {[0,1].map(i => <div key={i} className="w-full h-0.5 bg-slate-600 rounded" />)}
        </div>
        <div className="flex-1 flex flex-col justify-center gap-0.5">
          {[0,1].map(i => <div key={i} className="w-full h-0.5 bg-slate-600 rounded" />)}
        </div>
      </div>
    ),
    countdown__dark: (
      <div className="w-full h-10 bg-slate-800 flex items-center justify-center gap-0.5">
        {[0,1,2,3].map(i => (
          <div key={i} className="w-3.5 h-4 bg-slate-700 rounded text-[4px] text-slate-300 flex items-center justify-center font-mono">00</div>
        ))}
      </div>
    ),
    countdown__brand: (
      <div className="w-full h-10 bg-indigo-800/60 flex items-center justify-center gap-0.5">
        {[0,1,2,3].map(i => (
          <div key={i} className="w-3.5 h-4 bg-indigo-700/60 rounded text-[4px] text-indigo-200 flex items-center justify-center font-mono">00</div>
        ))}
      </div>
    ),
    countdown__red: (
      <div className="w-full h-10 bg-red-900/40 flex items-center justify-center gap-0.5">
        {[0,1,2,3].map(i => (
          <div key={i} className="w-3.5 h-4 bg-red-800/60 rounded text-[4px] text-red-200 flex items-center justify-center font-mono">00</div>
        ))}
      </div>
    ),
    vsl__dark: (
      <div className="w-full h-10 bg-slate-900 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-slate-400 rounded" />
        <div className="w-10 h-4 bg-slate-700 border border-slate-600 rounded flex items-center justify-center">
          <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[7px] border-l-slate-400" />
        </div>
      </div>
    ),
    vsl__light: (
      <div className="w-full h-10 bg-white flex flex-col items-center justify-center gap-0.5 border border-slate-200">
        <div className="w-8 h-0.5 bg-slate-400 rounded" />
        <div className="w-10 h-4 bg-slate-100 border border-slate-300 rounded flex items-center justify-center">
          <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[7px] border-l-slate-400" />
        </div>
      </div>
    ),
    vsl__brand: (
      <div className="w-full h-10 bg-indigo-700/50 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-indigo-200 rounded" />
        <div className="w-10 h-4 bg-indigo-900/60 border border-indigo-500/40 rounded flex items-center justify-center">
          <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[7px] border-l-indigo-200" />
        </div>
      </div>
    ),
    webinar__dark: (
      <div className="w-full h-10 bg-slate-900 flex items-center justify-center gap-1 px-1">
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-full h-0.5 bg-slate-400 rounded" />
          <div className="w-3/4 h-0.5 bg-slate-600 rounded" />
          <div className="w-5 h-1.5 bg-indigo-500 rounded mt-0.5" />
        </div>
        <div className="w-5 h-5 bg-slate-700 rounded-full border border-slate-600" />
      </div>
    ),
    webinar__light: (
      <div className="w-full h-10 bg-slate-100 flex items-center justify-center gap-1 px-1 border border-slate-200">
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-full h-0.5 bg-slate-500 rounded" />
          <div className="w-3/4 h-0.5 bg-slate-400 rounded" />
          <div className="w-5 h-1.5 bg-indigo-500 rounded mt-0.5" />
        </div>
        <div className="w-5 h-5 bg-slate-300 rounded-full border border-slate-400" />
      </div>
    ),
    webinar__brand: (
      <div className="w-full h-10 bg-indigo-700/50 flex items-center justify-center gap-1 px-1">
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-full h-0.5 bg-indigo-200 rounded" />
          <div className="w-3/4 h-0.5 bg-indigo-400/60 rounded" />
          <div className="w-5 h-1.5 bg-white/50 rounded mt-0.5" />
        </div>
        <div className="w-5 h-5 bg-indigo-500/40 rounded-full border border-indigo-300/40" />
      </div>
    ),
    image_gallery__white: (
      <div className="w-full h-10 bg-white flex gap-0.5 p-0.5 border border-slate-200">
        {[0,1,2].map(i => <div key={i} className="flex-1 bg-slate-200 rounded" />)}
      </div>
    ),
    image_gallery__dark: (
      <div className="w-full h-10 bg-slate-900 flex gap-0.5 p-0.5">
        {[0,1,2].map(i => <div key={i} className="flex-1 bg-slate-700 rounded" />)}
      </div>
    ),
    image_gallery__gray: (
      <div className="w-full h-10 bg-slate-100 flex gap-0.5 p-0.5">
        {[0,1,2].map(i => <div key={i} className="flex-1 bg-slate-300 rounded" />)}
      </div>
    ),
    testimonial_carousel__white: (
      <div className="w-full h-10 bg-white flex flex-col items-center justify-center border border-slate-200">
        <div className="flex items-center gap-1 px-1 w-full">
          <div className="w-1 h-3 bg-slate-300 rounded" />
          <div className="flex-1 bg-slate-100 border border-slate-200 rounded p-0.5 flex flex-col gap-0.5">
            <div className="w-8 h-0.5 bg-slate-400 rounded" />
            <div className="flex items-center gap-0.5">
              <div className="w-2 h-2 bg-slate-300 rounded-full" />
              <div className="w-4 h-0.5 bg-slate-300 rounded" />
            </div>
          </div>
          <div className="w-1 h-3 bg-slate-300 rounded" />
        </div>
      </div>
    ),
    testimonial_carousel__light: (
      <div className="w-full h-10 bg-slate-50 flex flex-col items-center justify-center">
        <div className="flex items-center gap-1 px-1 w-full">
          <div className="w-1 h-3 bg-slate-400 rounded" />
          <div className="flex-1 bg-white border border-slate-200 rounded p-0.5 flex flex-col gap-0.5">
            <div className="w-8 h-0.5 bg-slate-500 rounded" />
            <div className="flex items-center gap-0.5">
              <div className="w-2 h-2 bg-slate-400 rounded-full" />
              <div className="w-4 h-0.5 bg-slate-400 rounded" />
            </div>
          </div>
          <div className="w-1 h-3 bg-slate-400 rounded" />
        </div>
      </div>
    ),
    testimonial_carousel__dark: (
      <div className="w-full h-10 bg-slate-900 flex flex-col items-center justify-center">
        <div className="flex items-center gap-1 px-1 w-full">
          <div className="w-1 h-3 bg-slate-600 rounded" />
          <div className="flex-1 bg-slate-800 border border-slate-700 rounded p-0.5 flex flex-col gap-0.5">
            <div className="w-8 h-0.5 bg-slate-400 rounded" />
            <div className="flex items-center gap-0.5">
              <div className="w-2 h-2 bg-slate-600 rounded-full" />
              <div className="w-4 h-0.5 bg-slate-500 rounded" />
            </div>
          </div>
          <div className="w-1 h-3 bg-slate-600 rounded" />
        </div>
      </div>
    ),
    order_bump__amber: (
      <div className="w-full h-10 bg-amber-50 border border-amber-300 border-dashed flex items-center gap-1 px-1">
        <div className="w-2 h-2 border border-amber-400 rounded-sm shrink-0" />
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-8 h-0.5 bg-amber-600/60 rounded" />
          <div className="w-5 h-0.5 bg-amber-400/60 rounded" />
        </div>
        <div className="w-4 h-1.5 bg-amber-500/40 rounded text-[4px]" />
      </div>
    ),
    order_bump__white: (
      <div className="w-full h-10 bg-white border border-slate-300 border-dashed flex items-center gap-1 px-1">
        <div className="w-2 h-2 border border-slate-400 rounded-sm shrink-0" />
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-8 h-0.5 bg-slate-600/60 rounded" />
          <div className="w-5 h-0.5 bg-slate-400/60 rounded" />
        </div>
        <div className="w-4 h-1.5 bg-slate-400/40 rounded" />
      </div>
    ),
    order_bump__highlighted: (
      <div className="w-full h-10 bg-yellow-50 border-2 border-yellow-400 flex items-center gap-1 px-1">
        <div className="w-2 h-2 border border-yellow-500 rounded-sm shrink-0" />
        <div className="flex-1 flex flex-col gap-0.5">
          <div className="w-8 h-0.5 bg-yellow-700/60 rounded" />
          <div className="w-5 h-0.5 bg-yellow-500/60 rounded" />
        </div>
        <div className="w-4 h-1.5 bg-yellow-400/60 rounded" />
      </div>
    ),
    upsell__dark: (
      <div className="w-full h-10 bg-slate-900 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-red-400/60 rounded" />
        <div className="w-6 h-0.5 bg-slate-500 rounded" />
        <div className="w-10 h-1.5 bg-green-500/50 rounded" />
        <div className="w-7 h-0.5 bg-slate-700 rounded" />
      </div>
    ),
    upsell__brand: (
      <div className="w-full h-10 bg-indigo-700/50 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-red-300/60 rounded" />
        <div className="w-6 h-0.5 bg-indigo-200/60 rounded" />
        <div className="w-10 h-1.5 bg-white/30 rounded" />
      </div>
    ),
    upsell__red: (
      <div className="w-full h-10 bg-red-950/60 flex flex-col items-center justify-center gap-0.5">
        <div className="w-8 h-0.5 bg-red-300/70 rounded" />
        <div className="w-6 h-0.5 bg-red-400/50 rounded" />
        <div className="w-10 h-1.5 bg-green-500/50 rounded" />
      </div>
    ),
    checkout__light: (
      <div className="w-full h-10 bg-slate-100 flex gap-0.5 p-0.5">
        <div className="flex-1 bg-white border border-slate-200 rounded p-0.5 flex flex-col justify-center gap-0.5">
          <div className="w-6 h-0.5 bg-slate-500 rounded" />
          <div className="w-4 h-0.5 bg-slate-400 rounded" />
        </div>
        <div className="flex-1 bg-white border border-slate-200 rounded p-0.5 flex flex-col justify-between">
          <div className="w-6 h-0.5 bg-slate-500 rounded" />
          <div className="w-full h-1.5 bg-indigo-500/60 rounded" />
        </div>
      </div>
    ),
    checkout__white: (
      <div className="w-full h-10 bg-white border border-slate-200 flex gap-0.5 p-0.5">
        <div className="flex-1 bg-slate-50 border border-slate-100 rounded p-0.5 flex flex-col justify-center gap-0.5">
          <div className="w-6 h-0.5 bg-slate-500 rounded" />
          <div className="w-4 h-0.5 bg-slate-400 rounded" />
        </div>
        <div className="flex-1 bg-slate-50 border border-slate-100 rounded p-0.5 flex flex-col justify-between">
          <div className="w-6 h-0.5 bg-slate-500 rounded" />
          <div className="w-full h-1.5 bg-indigo-500/60 rounded" />
        </div>
      </div>
    ),
    checkout__dark: (
      <div className="w-full h-10 bg-slate-900 flex gap-0.5 p-0.5">
        <div className="flex-1 bg-slate-800 border border-slate-700 rounded p-0.5 flex flex-col justify-center gap-0.5">
          <div className="w-6 h-0.5 bg-slate-400 rounded" />
          <div className="w-4 h-0.5 bg-slate-500 rounded" />
        </div>
        <div className="flex-1 bg-slate-800 border border-slate-700 rounded p-0.5 flex flex-col justify-between">
          <div className="w-6 h-0.5 bg-slate-400 rounded" />
          <div className="w-full h-1.5 bg-indigo-500/60 rounded" />
        </div>
      </div>
    ),
    thank_you__white: (
      <div className="w-full h-10 bg-white flex flex-col items-center justify-center gap-0.5 border border-slate-200">
        <div className="w-3 h-3 bg-green-200 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1 border-b border-l border-green-600 rotate-[-45deg]" />
        </div>
        <div className="w-8 h-0.5 bg-slate-500 rounded" />
        <div className="w-5 h-0.5 bg-slate-300 rounded" />
      </div>
    ),
    thank_you__light: (
      <div className="w-full h-10 bg-slate-100 flex flex-col items-center justify-center gap-0.5">
        <div className="w-3 h-3 bg-green-200 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1 border-b border-l border-green-600 rotate-[-45deg]" />
        </div>
        <div className="w-8 h-0.5 bg-slate-500 rounded" />
        <div className="w-5 h-0.5 bg-slate-400 rounded" />
      </div>
    ),
    thank_you__brand: (
      <div className="w-full h-10 bg-indigo-700/50 flex flex-col items-center justify-center gap-0.5">
        <div className="w-3 h-3 bg-white/20 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1 border-b border-l border-white rotate-[-45deg]" />
        </div>
        <div className="w-8 h-0.5 bg-indigo-200 rounded" />
        <div className="w-5 h-0.5 bg-indigo-300/60 rounded" />
      </div>
    ),
  };

  return (
    <div className="w-full overflow-hidden rounded">
      {wireframes[key] ?? <div className="w-full h-10 bg-slate-700 rounded" />}
    </div>
  );
}

function BlockCard({ type, label }: { type: SectionType; label: string }) {
  const store = useBuilderStore();
  const [hovered, setHovered] = useState(false);
  const [activeVariant, setActiveVariant] = useState<string | null>(null);
  const variants = SECTION_VARIANTS[type] ?? null;

  const addWithVariant = (e: React.MouseEvent, variantProps?: Record<string, unknown>) => {
    e.stopPropagation();
    if (variantProps) {
      const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[type] ?? {})) as Record<string, unknown>;
      const merged = { ...defaults, ...variantProps };
      const newSection: Section = {
        id: nanoid(),
        type,
        props: merged as unknown as Section['props'],
      };
      store.loadStateWithHistory({
        pages: store.pages.map(p =>
          p.id === store.activePageId
            ? { ...p, sections: [...p.sections, newSection] }
            : p
        ),
      });
    } else {
      store.addSection(type);
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setActiveVariant(null); }}
    >
      <button
        onClick={(e) => addWithVariant(e)}
        className={`w-full p-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-indigo-500/30 rounded-xl flex flex-col items-center justify-center text-center gap-2 transition-all ${
          hovered && variants ? 'rounded-b-none border-b-0' : 'hover:scale-[1.02]'
        }`}
      >
        <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-slate-400">
          <Plus size={16} />
        </div>
        <span className="text-[10px] leading-tight text-slate-300 font-medium">{label}</span>
      </button>

      {/* Visual variant thumbnails on hover */}
      {hovered && variants && variants.length > 0 && (
        <div className="bg-slate-800 border border-slate-700/50 border-t-0 rounded-b-xl p-1.5 space-y-1">
          {variants.slice(0, 4).map(v => (
            <button
              key={v.id}
              onClick={(e) => addWithVariant(e, v.props)}
              onMouseEnter={() => setActiveVariant(v.id)}
              onMouseLeave={() => setActiveVariant(null)}
              title={v.description}
              className={`w-full overflow-hidden rounded-lg border transition-all ${
                activeVariant === v.id
                  ? 'border-indigo-500 shadow-sm shadow-indigo-900/30'
                  : 'border-slate-600/30 hover:border-indigo-400/40'
              }`}
            >
              <VariantMiniWireframe type={type} variantId={v.id} />
              <div className={`px-1.5 py-1 text-[9px] font-semibold text-left transition-colors ${
                activeVariant === v.id ? 'bg-indigo-600/20 text-indigo-300' : 'bg-slate-700/50 text-slate-400'
              }`}>
                {v.label}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SortableLayerItem({ section, index }: { section: Section, index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: section.id });
  const selectSection = useBuilderStore(s => s.selectSection);
  const selectedSectionId = useBuilderStore(s => s.selectedSectionId);
  const removeSection = useBuilderStore(s => s.removeSection);

  const style = { transform: CSS.Transform.toString(transform), transition };
  const typeLabel = section.type.replace(/_/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center p-3 mb-2 rounded-lg border cursor-pointer ${selectedSectionId === section.id ? 'bg-indigo-950 border-indigo-500/50' : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800'}`}
      onClick={() => selectSection(section.id)}
    >
      <div {...attributes} {...listeners} className="text-slate-500 hover:text-white cursor-grab px-1 -ml-1">
        <GripVertical size={14} />
      </div>
      <div className="flex-1 ml-2 font-medium text-sm text-slate-200 truncate">
        {typeLabel}
      </div>
      <div className="flex items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
        <button className="p-1 hover:text-white" onClick={(e) => { e.stopPropagation(); selectSection(section.id); }}><Eye size={14} /></button>
        <button className="p-1 hover:text-red-400" onClick={(e) => { e.stopPropagation(); removeSection(section.id); }}><Trash2 size={14} /></button>
      </div>
    </div>
  );
}

function PageItem({ page, isActive }: { page: Page, isActive: boolean }) {
  const store = useBuilderStore();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(page.name);
  const canDelete = store.pages.length > 1;

  const confirmRename = () => {
    if (editName.trim()) store.renamePage(page.id, editName.trim());
    setEditing(false);
  };

  return (
    <div
      className={`group flex items-center p-3 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${isActive ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
      onClick={() => !editing && store.setActivePage(page.id)}
    >
      {editing ? (
        <div className="flex items-center gap-1 flex-1" onClick={(e) => e.stopPropagation()}>
          <input
            autoFocus
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') confirmRename(); if (e.key === 'Escape') setEditing(false); }}
            className="flex-1 bg-slate-900 border border-indigo-500 rounded px-2 py-0.5 text-white text-xs focus:outline-none"
          />
          <button onClick={confirmRename} className="p-0.5 hover:text-green-400"><Check size={12} /></button>
          <button onClick={() => setEditing(false)} className="p-0.5 hover:text-red-400"><X size={12} /></button>
        </div>
      ) : (
        <>
          <span className="flex-1 truncate">{page.name}</span>
          <div className={`flex items-center gap-1 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`}>
            <button
              onClick={(e) => { e.stopPropagation(); setEditing(true); setEditName(page.name); }}
              className={`p-1 rounded hover:bg-white/10 ${isActive ? 'text-white/70 hover:text-white' : 'text-slate-400 hover:text-white'}`}
              title="Rename page"
            >
              <Edit2 size={12} />
            </button>
            {canDelete && (
              <button
                onClick={(e) => { e.stopPropagation(); store.deletePage(page.id); }}
                className={`p-1 rounded hover:bg-white/10 ${isActive ? 'text-white/70 hover:text-red-300' : 'text-slate-400 hover:text-red-400'}`}
                title="Delete page"
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function SavedBlocksSection() {
  const store = useBuilderStore();
  const [savedBlocks, setSavedBlocks] = useState<SavedBlock[]>([]);

  useEffect(() => {
    setSavedBlocks(getSavedBlocks());

    const refresh = () => setSavedBlocks(getSavedBlocks());
    window.addEventListener('storage', refresh);
    window.addEventListener('savedBlocksChanged', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('savedBlocksChanged', refresh);
    };
  }, []);

  const addSavedBlock = (block: SavedBlock) => {
    const defaults = JSON.parse(JSON.stringify(SECTION_DEFAULTS[block.section.type] ?? {})) as Record<string, unknown>;
    const merged = { ...defaults, ...block.section.props };
    const newSection: Section = {
      id: nanoid(),
      type: block.section.type,
      props: merged as unknown as Section['props'],
    };
    store.loadStateWithHistory({
      pages: store.pages.map(p =>
        p.id === store.activePageId
          ? { ...p, sections: [...p.sections, newSection] }
          : p
      ),
    });
    toast.success(`"${block.name}" added to page`);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteSavedBlock(id);
    setSavedBlocks(getSavedBlocks());
  };

  if (savedBlocks.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Bookmark size={12} className="text-indigo-400" />
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Saved Blocks</h4>
        <span className="text-[9px] bg-indigo-600/20 text-indigo-300 px-1.5 py-0.5 rounded-full font-bold ml-auto">{savedBlocks.length}</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {savedBlocks.map(block => (
          <div
            key={block.id}
            className="group relative p-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-indigo-500/30 rounded-xl flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer"
            onClick={() => addSavedBlock(block)}
          >
            <div className="w-7 h-7 rounded bg-indigo-600/20 flex items-center justify-center text-indigo-400">
              <Bookmark size={12} />
            </div>
            <span className="text-[9px] leading-tight text-slate-300 font-medium line-clamp-2">{block.name}</span>
            <button
              onClick={(e) => handleDelete(block.id, e)}
              className="absolute top-1 right-1 p-0.5 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={10} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LeftPanel() {
  const [activeTab, setActiveTab] = useState<'blocks' | 'layers' | 'pages'>('blocks');
  const store = useBuilderStore();
  const activePage = store.pages.find(p => p.id === store.activePageId);
  const sections = activePage?.sections || [];

  const handleAddPage = () => {
    const name = `Page ${store.pages.length + 1}`;
    store.addPage(name);
  };

  return (
    <div className="w-[280px] bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0">
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('blocks')}
          className={`flex-1 py-4 flex flex-col items-center gap-1 text-xs font-medium border-b-2 transition-colors ${activeTab === 'blocks' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <LayoutTemplate size={18} /> Blocks
        </button>
        <button
          onClick={() => setActiveTab('layers')}
          className={`flex-1 py-4 flex flex-col items-center gap-1 text-xs font-medium border-b-2 transition-colors ${activeTab === 'layers' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Layers size={18} /> Layers
        </button>
        <button
          onClick={() => setActiveTab('pages')}
          className={`flex-1 py-4 flex flex-col items-center gap-1 text-xs font-medium border-b-2 transition-colors ${activeTab === 'pages' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <FileText size={18} /> Pages
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {activeTab === 'blocks' && (
          <div className="space-y-6">
            {BLOCKS.map(cat => (
              <div key={cat.category}>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">{cat.category}</h4>
                <div className="grid grid-cols-2 gap-2">
                  {cat.items.map(item => (
                    <BlockCard key={item.type} type={item.type} label={item.label} />
                  ))}
                </div>
              </div>
            ))}
            <SavedBlocksSection key="saved-blocks" />
          </div>
        )}

        {activeTab === 'layers' && (
          <div>
            {sections.length === 0 ? (
              <div className="text-center mt-12">
                <p className="text-slate-500 text-sm">No sections yet.</p>
                <p className="text-slate-600 text-xs mt-2">Click the Blocks tab to add sections.</p>
              </div>
            ) : (
              <DndContext collisionDetection={closestCenter} onDragEnd={(e) => {
                const { active, over } = e;
                if (!over || active.id === over.id) return;
                const oldIdx = sections.findIndex(s => s.id === active.id);
                const newIdx = sections.findIndex(s => s.id === over.id);
                if (oldIdx === -1 || newIdx === -1) return;
                store.moveSection(oldIdx, newIdx);
              }}>
                <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
                  {sections.map((s, i) => <SortableLayerItem key={s.id} section={s} index={i} />)}
                </SortableContext>
              </DndContext>
            )}
          </div>
        )}

        {activeTab === 'pages' && (
          <div className="space-y-2">
            <button
              onClick={handleAddPage}
              className="w-full py-2.5 bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20 rounded-lg text-sm font-medium border border-indigo-500/20 flex items-center justify-center gap-2 mb-4 transition-colors"
            >
              <Plus size={16} /> Add New Page
            </button>
            {store.pages.map(p => (
              <PageItem key={p.id} page={p} isActive={store.activePageId === p.id} />
            ))}
            <p className="text-xs text-slate-600 text-center mt-4">Click a page to switch. Hover for rename/delete.</p>
          </div>
        )}
      </div>
    </div>
  );
}
