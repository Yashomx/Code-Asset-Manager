import React from 'react';
import type { HeroProps, FeaturesProps, PricingProps, FeatureItem, PricingPlan } from '../../types/sectionProps';

const sectionWrapperClass = 'w-full overflow-hidden flex flex-col relative';

export const HeroSection = ({ props }: { props: HeroProps }) => {
  const isSplit = props.layout === 'split';
  const isVideo = props.layout === 'video';
  const hasBgImage = props.backgroundType === 'image' && props.bgImage;
  const hasBgVideo = props.backgroundType === 'video' && props.bgVideoUrl;

  return (
    <div
      className={`${sectionWrapperClass} min-h-[500px] items-center justify-center py-20 px-6 sm:px-12 relative`}
      style={{
        backgroundColor: props.bgColor || 'var(--builder-primary)',
        backgroundImage: hasBgImage ? `url(${props.bgImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {hasBgVideo && (
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src={props.bgVideoUrl}
        />
      )}
      {(hasBgImage || hasBgVideo) && (
        <div
          className="absolute inset-0 bg-black z-[1]"
          style={{ opacity: (props.overlayOpacity || 50) / 100 }}
        />
      )}

      <div className={`relative z-10 w-full max-w-6xl mx-auto flex ${(isSplit || isVideo) ? 'flex-col md:flex-row text-left' : 'flex-col text-center items-center'} gap-12`}>
        <div className={`flex-1 flex flex-col ${(isSplit || isVideo) ? 'items-start' : 'items-center'} gap-6`}>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--builder-font-heading)' }}>
            {props.headline}
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl" style={{ fontFamily: 'var(--builder-font-body)' }}>
            {props.subheadline}
          </p>
          {props.ctaText && (
            <button className="mt-4 px-8 py-4 bg-white text-black font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1" style={{ borderRadius: 'var(--builder-radius)' }}>
              {props.ctaText}
            </button>
          )}
        </div>
        {(isSplit || isVideo) && (
          <div className="flex-1 w-full flex justify-center">
            {isVideo && props.heroVideoUrl ? (
              <div className="w-full max-w-lg aspect-video overflow-hidden shadow-2xl" style={{ borderRadius: 'var(--builder-radius)' }}>
                <iframe
                  src={props.heroVideoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="w-full max-w-md aspect-video bg-slate-800/50 rounded-xl border border-slate-700 backdrop-blur flex items-center justify-center">
                <span className="text-slate-400">{isVideo ? 'Add heroVideoUrl in settings' : 'Media Area'}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const FeaturesSection = ({ props }: { props: FeaturesProps }) => {
  const isList = props.layout === 'list';
  const isAlternating = props.layout === 'alternating';
  const items: FeatureItem[] = Array.isArray(props.items) ? props.items : [];
  const bg = props.bgColor || '#f8fafc';

  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">{props.headline}</h2>
          <p className="text-lg text-slate-600">{props.subheadline}</p>
        </div>

        {isAlternating ? (
          <div className="flex flex-col gap-16 max-w-4xl mx-auto">
            {items.map((item, i) => (
              <div key={i} className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={isList ? 'flex flex-col gap-8 max-w-3xl mx-auto' : 'grid grid-cols-1 md:grid-cols-3 gap-8'}>
            {items.map((item, i) => (
              <div key={i} className={`bg-white p-8 shadow-sm border border-slate-100 flex ${isList ? 'flex-row items-center gap-6' : 'flex-col items-center text-center'} hover:shadow-md transition-shadow`} style={{ borderRadius: 'var(--builder-radius)' }}>
                <div className="w-12 h-12 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const PricingSection = ({ props }: { props: PricingProps }) => {
  const plans: PricingPlan[] = Array.isArray(props.plans) ? props.plans : [];
  const bg = props.bgColor || '#ffffff';
  const layout = props.layout || 'cards';
  const isCompact = layout === 'compact';
  const isCentered = layout === 'centered';

  const FeatureList = ({ features }: { features: string[] }) => (
    <ul className="space-y-3">
      {(features || []).map((f, j) => (
        <li key={j} className="flex items-center text-slate-600">
          <svg className="w-5 h-5 text-indigo-500 mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          {f}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`${sectionWrapperClass} py-24 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-slate-900 mb-16">{props.headline}</h2>

        {isCompact ? (
          <div className="max-w-2xl mx-auto flex flex-col gap-4">
            {plans.map((plan, i) => (
              <div key={i} className={`flex items-center justify-between p-6 border ${plan.popular ? 'border-indigo-400 bg-indigo-50 shadow-md' : 'border-slate-200 bg-white shadow-sm'}`} style={{ borderRadius: 'var(--builder-radius)' }}>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    {plan.popular && <span className="bg-indigo-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">POPULAR</span>}
                  </div>
                  <div className="text-sm text-slate-500 mt-1">{(plan.features || []).slice(0, 2).join(' · ')}</div>
                </div>
                <div className="text-right shrink-0 ml-6">
                  <div className="text-3xl font-extrabold text-slate-900">{plan.price}<span className="text-sm font-normal text-slate-500">{plan.period}</span></div>
                  <button className={`mt-2 px-6 py-2 text-sm font-bold transition-all ${plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-200 text-slate-900 hover:bg-slate-300'}`} style={{ borderRadius: 'var(--builder-radius)' }}>
                    {plan.ctaText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : isCentered ? (
          <div className="flex flex-col items-center gap-8">
            {plans.filter(p => p.popular).slice(0, 1).concat(plans.filter(p => !p.popular)).slice(0, 1).map((plan, i) => (
              <div key={i} className="w-full max-w-md bg-white border-2 border-indigo-500 shadow-2xl p-10 text-center" style={{ borderRadius: 'var(--builder-radius)' }}>
                <div className="inline-block bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide mb-6">{plan.name}</div>
                <div className="flex items-baseline justify-center mb-8">
                  <span className="text-6xl font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 ml-2 text-lg">{plan.period}</span>
                </div>
                <FeatureList features={plan.features} />
                <button className="mt-8 w-full py-4 bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all" style={{ borderRadius: 'var(--builder-radius)' }}>
                  {plan.ctaText}
                </button>
                <p className="text-xs text-slate-500 mt-3">No credit card required</p>
              </div>
            ))}
            {plans.length > 1 && (
              <div className="flex flex-wrap gap-4 justify-center">
                {plans.filter(p => !p.popular).map((plan, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 px-6 py-4 rounded-lg text-center min-w-40">
                    <div className="font-semibold text-slate-700">{plan.name}</div>
                    <div className="text-2xl font-bold text-slate-900">{plan.price}<span className="text-sm font-normal text-slate-500">{plan.period}</span></div>
                    <button className="mt-2 text-sm text-indigo-600 hover:underline">{plan.ctaText}</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-end">
            {plans.map((plan, i) => (
              <div key={i} className={`relative bg-slate-50 p-8 border ${plan.popular ? 'border-indigo-500 shadow-xl md:-translate-y-4' : 'border-slate-200 shadow-sm'}`} style={{ borderRadius: 'var(--builder-radius)' }}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                <div className="my-6 flex items-baseline">
                  <span className="text-5xl font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 ml-2">{plan.period}</span>
                </div>
                <button className={`w-full py-3 font-bold mb-8 transition-all ${plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-200 text-slate-900 hover:bg-slate-300'}`} style={{ borderRadius: 'var(--builder-radius)' }}>
                  {plan.ctaText}
                </button>
                <FeatureList features={plan.features} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
