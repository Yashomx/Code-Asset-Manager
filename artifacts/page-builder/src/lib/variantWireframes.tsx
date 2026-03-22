import React from 'react';
import type { SectionType } from '../types/builder';

const WIREFRAME_MAP: Record<string, React.ReactNode> = {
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
      {[0, 1, 2].map(i => (
        <div key={i} className="flex-1 bg-slate-700 rounded flex flex-col items-center justify-center gap-0.5">
          <div className="w-2 h-2 bg-indigo-500/70 rounded" />
          <div className="w-3 h-0.5 bg-slate-500 rounded" />
        </div>
      ))}
    </div>
  ),
  features__list: (
    <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-1">
      {[0, 1, 2].map(i => (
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
      {[0, 1].map(i => (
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
      {[0, 1, 2].map(i => (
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
      {[0, 1, 2].map(i => (
        <div key={i} className="flex items-center justify-between">
          <div className="w-8 h-0.5 bg-slate-500 rounded" />
          <div className="w-1.5 h-1.5 border border-slate-500 rounded-sm" />
        </div>
      ))}
    </div>
  ),
  faq__simple: (
    <div className="w-full h-10 flex flex-col justify-center gap-0.5 px-1">
      {[0, 1].map(i => (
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
        {[0, 1].map(i => <div key={i} className="w-full h-0.5 bg-slate-600 rounded" />)}
      </div>
      <div className="flex-1 flex flex-col justify-center gap-0.5">
        {[0, 1].map(i => <div key={i} className="w-full h-0.5 bg-slate-600 rounded" />)}
      </div>
    </div>
  ),
  countdown__dark: (
    <div className="w-full h-10 bg-slate-800 flex items-center justify-center gap-0.5">
      {[0, 1, 2, 3].map(i => (
        <div key={i} className="w-3.5 h-4 bg-slate-700 rounded text-[4px] text-slate-300 flex items-center justify-center font-mono">00</div>
      ))}
    </div>
  ),
  countdown__brand: (
    <div className="w-full h-10 bg-indigo-800/60 flex items-center justify-center gap-0.5">
      {[0, 1, 2, 3].map(i => (
        <div key={i} className="w-3.5 h-4 bg-indigo-700/60 rounded text-[4px] text-indigo-200 flex items-center justify-center font-mono">00</div>
      ))}
    </div>
  ),
  countdown__red: (
    <div className="w-full h-10 bg-red-900/40 flex items-center justify-center gap-0.5">
      {[0, 1, 2, 3].map(i => (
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
      {[0, 1, 2].map(i => <div key={i} className="flex-1 bg-slate-200 rounded" />)}
    </div>
  ),
  image_gallery__dark: (
    <div className="w-full h-10 bg-slate-900 flex gap-0.5 p-0.5">
      {[0, 1, 2].map(i => <div key={i} className="flex-1 bg-slate-700 rounded" />)}
    </div>
  ),
  image_gallery__gray: (
    <div className="w-full h-10 bg-slate-100 flex gap-0.5 p-0.5">
      {[0, 1, 2].map(i => <div key={i} className="flex-1 bg-slate-300 rounded" />)}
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

export function VariantMiniWireframe({ type, variantId }: { type: SectionType; variantId: string }) {
  const key = `${type}__${variantId}`;
  return (
    <div className="w-full overflow-hidden rounded">
      {WIREFRAME_MAP[key] ?? <div className="w-full h-10 bg-slate-700 rounded" />}
    </div>
  );
}
