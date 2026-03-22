import React, { useState } from 'react';
import type {
  TestimonialsProps,
  FAQProps,
  VSLProps,
  TestimonialCarouselProps,
  ImageGalleryProps,
  OrderBumpProps,
  UpsellProps,
  ThankYouProps,
  WebinarProps,
  TestimonialItem,
  FAQItem,
  GalleryImage,
  NextStep,
} from '../../types/sectionProps';

const sectionWrapperClass = 'w-full overflow-hidden flex flex-col relative';

export const TestimonialsSection = ({ props }: { props: TestimonialsProps }) => {
  const items: TestimonialItem[] = Array.isArray(props.items) ? props.items : [];
  const isMasonry = props.layout === 'masonry';
  const isWall = props.layout === 'wall';
  const bg = props.bgColor || '#ffffff';

  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-slate-900 mb-16">{props.headline}</h2>
        <div className={`grid ${isWall ? 'gap-4' : 'gap-8'} ${isMasonry || isWall ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
          {items.map((item, i) => (
            <div key={i} className={`bg-slate-50 border border-slate-100 ${isWall ? 'p-5' : 'p-8'} shadow-sm hover:shadow-md transition-shadow`} style={{ borderRadius: 'var(--builder-radius)' }}>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              <p className="text-slate-700 text-lg italic leading-relaxed mb-6">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                  {(item.name || '?').charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{item.name}</div>
                  {item.role && <div className="text-sm text-slate-500">{item.role}</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const FAQSection = ({ props }: { props: FAQProps }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items: FAQItem[] = Array.isArray(props.items) ? props.items : [];
  const isTwoCol = props.layout === 'two-col';
  const isSimple = props.layout === 'simple';
  const bg = props.bgColor || '#f8fafc';

  const AccordionItem = ({ item, i }: { item: FAQItem; i: number }) => (
    <div className="bg-white border border-slate-200 overflow-hidden shadow-sm" style={{ borderRadius: 'var(--builder-radius)' }}>
      {isSimple ? (
        <div className="p-6">
          <h4 className="font-semibold text-slate-900 mb-2">{item.question}</h4>
          <p className="text-slate-600 leading-relaxed">{item.answer}</p>
        </div>
      ) : (
        <>
          <button
            className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span className="font-semibold text-slate-900 pr-4">{item.question}</span>
            <svg className={`w-5 h-5 text-indigo-500 shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {openIndex === i && (
            <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{item.answer}</div>
          )}
        </>
      )}
    </div>
  );

  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">{props.headline}</h2>
        {isTwoCol ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item, i) => <AccordionItem key={i} item={item} i={i} />)}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-3">
            {items.map((item, i) => <AccordionItem key={i} item={item} i={i} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export const VSLSection = ({ props }: { props: VSLProps }) => {
  const bg = props.bgColor || '#0f172a';
  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-4xl mx-auto w-full text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{props.headline}</h2>
        <p className="text-slate-300 text-lg mb-10">{props.subheadline}</p>

        <div className="aspect-video bg-black w-full mb-10 shadow-2xl overflow-hidden" style={{ borderRadius: 'var(--builder-radius)' }}>
          {props.videoUrl ? (
            <iframe
              src={props.videoUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-400">
              <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">Enter a video embed URL in the settings panel</p>
            </div>
          )}
        </div>

        {props.ctaText && (
          <button className="px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xl shadow-xl shadow-indigo-900/30 hover:-translate-y-1 transition-all" style={{ borderRadius: 'var(--builder-radius)' }}>
            {props.ctaText}
          </button>
        )}
      </div>
    </div>
  );
};

export const TestimonialCarouselSection = ({ props }: { props: TestimonialCarouselProps }) => {
  const [current, setCurrent] = useState(0);
  const items: TestimonialItem[] = Array.isArray(props.items) ? props.items : [];

  const prev = () => setCurrent((c) => (c - 1 + items.length) % items.length);
  const next = () => setCurrent((c) => (c + 1) % items.length);

  if (items.length === 0) {
    return (
      <div className={`${sectionWrapperClass} py-16 text-center text-slate-400`} style={{ backgroundColor: props.bgColor || '#ffffff' }}>No testimonials added.</div>
    );
  }

  const item = items[current];
  const bg = props.bgColor || '#ffffff';

  return (
    <div className={`${sectionWrapperClass} py-20 px-6`} style={{ backgroundColor: bg }}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">{props.headline}</h2>

        <div className="relative bg-slate-50 border border-slate-100 p-10 shadow-sm" style={{ borderRadius: 'var(--builder-radius)' }}>
          <div className="flex gap-1 justify-center mb-6">
            {Array.from({ length: 5 }).map((_, j) => (
              <svg key={j} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>

          <p className="text-slate-700 text-xl italic leading-relaxed mb-8">"{item.text}"</p>

          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold">
              {(item.name || '?').charAt(0)}
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-900">{item.name}</div>
              {item.role && <div className="text-sm text-slate-500">{item.role}</div>}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={prev} className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
            <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-indigo-600' : 'bg-slate-300'}`} />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
            <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export const ImageGallerySection = ({ props }: { props: ImageGalleryProps }) => {
  const images: GalleryImage[] = Array.isArray(props.images) ? props.images : [];
  const cols = Number(props.columns) || 3;
  const bg = props.bgColor || '#ffffff';

  const gridCols: Record<number, string> = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  };

  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-6xl mx-auto w-full">
        {props.headline && (
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">{props.headline}</h2>
        )}
        <div className={`grid gap-4 ${gridCols[cols] ?? 'grid-cols-3'}`}>
          {images.map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden bg-slate-100 shadow-sm hover:shadow-md transition-shadow" style={{ borderRadius: 'var(--builder-radius)' }}>
              {img.url ? (
                <img src={img.url} alt={img.alt || ''} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">No image</div>
              )}
            </div>
          ))}
          {images.length === 0 && (
            <div className="col-span-3 text-center text-slate-400 py-12">Add images in the settings panel.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const OrderBumpSection = ({ props }: { props: OrderBumpProps }) => {
  const [checked, setChecked] = useState(false);
  const bg = props.bgColor || (props.style === 'minimal' ? '#ffffff' : props.style === 'highlighted' ? '#fef3c7' : '#fffbeb');

  return (
    <div className={`${sectionWrapperClass} py-8 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-3xl mx-auto w-full">
        <div
          className={`border-2 p-6 cursor-pointer transition-all ${checked ? 'border-indigo-500 bg-indigo-50' : 'border-dashed border-amber-400 bg-white'}`}
          style={{ borderRadius: 'var(--builder-radius)' }}
          onClick={() => setChecked(!checked)}
        >
          <div className="flex items-start gap-4">
            <div className={`w-6 h-6 shrink-0 rounded border-2 mt-0.5 flex items-center justify-center transition-colors ${checked ? 'bg-indigo-600 border-indigo-600' : 'border-slate-400 bg-white'}`}>
              {checked && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Special Add-On</span>
                <span className="text-slate-500 text-sm line-through">{props.originalPrice}</span>
                <span className="text-green-600 font-bold text-lg">{props.price}</span>
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-1">{props.headline}</h4>
              <p className="text-slate-600 text-sm">{props.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const UpsellSection = ({ props }: { props: UpsellProps }) => {
  const bg = props.bgColor || '#0f172a';
  return (
    <div className={`${sectionWrapperClass} py-24 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-3xl mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-red-500/30 mb-8">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          One-Time Offer — This page will not repeat
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{props.headline}</h2>
        <p className="text-slate-300 text-xl leading-relaxed mb-12">{props.subheadline}</p>

        <div className="text-5xl font-extrabold text-white mb-10">{props.price}</div>

        <div className="space-y-4 max-w-sm mx-auto">
          <button className="w-full px-8 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg shadow-xl shadow-indigo-900/40 transition-all hover:-translate-y-1" style={{ borderRadius: 'var(--builder-radius)' }}>
            {props.ctaText}
          </button>
          <button className="w-full text-slate-500 text-sm hover:text-slate-400 transition-colors underline underline-offset-2">
            {props.declineText}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ThankYouSection = ({ props }: { props: ThankYouProps }) => {
  const nextSteps: NextStep[] = Array.isArray(props.nextSteps) ? props.nextSteps : [];
  const bg = props.bgColor || '#ffffff';

  return (
    <div className={`${sectionWrapperClass} py-24 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-3xl mx-auto w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{props.headline}</h1>
        <p className="text-xl text-slate-600 mb-16">{props.subheadline}</p>

        {nextSteps.length > 0 && (
          <div className="text-left space-y-4 mb-12">
            <h3 className="text-xl font-bold text-slate-900 text-center mb-8">What happens next?</h3>
            {nextSteps.map((step, i) => (
              <div key={i} className="flex items-start gap-5 p-5 bg-slate-50 border border-slate-100" style={{ borderRadius: 'var(--builder-radius)' }}>
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-lg shrink-0">
                  {step.step}
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">{step.title}</div>
                  <div className="text-slate-600">{step.description}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {props.socialShare && (
          <div className="border border-slate-200 p-6" style={{ borderRadius: 'var(--builder-radius)' }}>
            <p className="font-medium text-slate-700 mb-4">Share your excitement!</p>
            <div className="flex justify-center gap-3">
              {['Twitter', 'Facebook', 'LinkedIn'].map(s => (
                <button key={s} className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors" style={{ borderRadius: 'var(--builder-radius)' }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const WebinarSection = ({ props }: { props: WebinarProps }) => {
  const bullets: string[] = Array.isArray(props.bullets) ? props.bullets : [];
  const bg = props.bgColor || '#0f172a';

  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-red-500/20 mb-6">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              Free Live Webinar
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{props.headline}</h2>
            <p className="text-slate-300 text-lg mb-8">{props.subheadline}</p>

            <div className="flex gap-6 mb-8 text-white">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <span className="font-medium">{props.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span className="font-medium">{props.time} {props.timezone}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 shadow-2xl" style={{ borderRadius: 'var(--builder-radius)' }}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-2xl">
                {(props.hostName || 'H').charAt(0)}
              </div>
              <div className="font-bold text-slate-900 text-lg">{props.hostName}</div>
              <div className="text-slate-500 text-sm">{props.hostBio}</div>
            </div>

            <div className="space-y-3">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-none focus:border-indigo-500" />
              <input type="email" placeholder="Your Email" className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 text-sm focus:outline-none focus:border-indigo-500" />
              <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors" style={{ borderRadius: 'var(--builder-radius)' }}>
                Reserve My Seat →
              </button>
            </div>
            <p className="text-center text-xs text-slate-400 mt-4">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
