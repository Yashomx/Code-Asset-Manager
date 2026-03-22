import React, { useState, useEffect } from 'react';
import type { CTAProps, CountdownProps, CheckoutProps } from '../../types/sectionProps';

const sectionWrapperClass = 'w-full overflow-hidden flex flex-col relative';

export const CTASection = ({ props }: { props: CTAProps }) => {
  const bgValue = props.bgColor || 'var(--builder-primary)';
  const isGradient = bgValue.startsWith('linear-gradient') || bgValue.startsWith('radial-gradient');
  const bgStyle = isGradient
    ? { backgroundImage: bgValue }
    : { backgroundColor: bgValue };
  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={bgStyle}>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{props.headline}</h2>
        <p className="text-xl text-white/80 mb-10">{props.subheadline}</p>
        <button className="px-10 py-5 bg-white text-slate-900 font-bold text-lg shadow-xl hover:-translate-y-1 transition-transform" style={{ borderRadius: 'var(--builder-radius)' }}>
          {props.ctaText}
        </button>
      </div>
    </div>
  );
};

interface TimeLeft {
  d: number;
  h: number;
  m: number;
  s: number;
}

export const CountdownSection = ({ props }: { props: CountdownProps }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ d: 0, h: 0, m: 0, s: 0 });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const target = new Date(props.targetDate || Date.now() + 86400000).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        clearInterval(interval);
        setExpired(true);
        return;
      }

      setTimeLeft({
        d: Math.floor(distance / (1000 * 60 * 60 * 24)),
        h: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [props.targetDate]);

  const blocks: { l: string; v: number }[] = [
    { l: 'DAYS', v: timeLeft.d },
    { l: 'HOURS', v: timeLeft.h },
    { l: 'MINS', v: timeLeft.m },
    { l: 'SECS', v: timeLeft.s }
  ];

  return (
    <div className={`${sectionWrapperClass} py-12 px-4`} style={{ backgroundColor: props.bgColor || '#1e293b' }}>
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl font-bold text-white mb-6">{props.headline}</h3>

        {expired ? (
          <div className="text-xl font-bold text-red-400">{props.expiredMessage}</div>
        ) : (
          <div className="flex justify-center gap-4 text-white">
            {blocks.map((block, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="bg-slate-900/50 border border-white/10 w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center text-2xl sm:text-4xl font-bold rounded-lg backdrop-blur shadow-xl">
                  {block.v.toString().padStart(2, '0')}
                </div>
                <span className="text-xs font-semibold tracking-wider mt-2 opacity-80">{block.l}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const CheckoutSection = ({ props }: { props: CheckoutProps }) => {
  const bg = props.bgColor || '#f8fafc';
  return (
    <div className={`${sectionWrapperClass} py-20 px-6 sm:px-12`} style={{ backgroundColor: bg }}>
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">{props.headline}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 border border-slate-200 shadow-sm" style={{ borderRadius: 'var(--builder-radius)' }}>
            <h3 className="text-xl font-bold mb-6 text-slate-900">Order Summary</h3>
            <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100">
              <span className="font-semibold text-slate-700">{props.productName}</span>
              <span className="font-bold text-xl text-slate-900">{props.price}</span>
            </div>
            <ul className="space-y-3 mb-6">
              {(props.features || []).map((f, i) => (
                <li key={i} className="flex items-center text-sm text-slate-600">
                  <svg className="w-4 h-4 text-green-500 mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {f}
                </li>
              ))}
            </ul>
            <div className="bg-slate-100 p-4 rounded text-sm text-center font-medium text-slate-700">
              🔒 100% Secure Encrypted Checkout
            </div>
          </div>

          <div className="bg-white p-8 border border-slate-200 shadow-sm" style={{ borderRadius: 'var(--builder-radius)' }}>
            <h3 className="text-xl font-bold mb-6 text-slate-900">Payment Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" disabled placeholder="jane@example.com" className="w-full px-4 py-2 border border-slate-300 rounded bg-slate-50 opacity-70" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Card Details</label>
                <div className="w-full px-4 py-3 border border-slate-300 rounded bg-slate-50 opacity-70 flex items-center justify-between text-slate-400">
                  <span>•••• •••• •••• ••••</span>
                  <div className="flex gap-2">
                    <span>MM/YY</span>
                    <span>CVC</span>
                  </div>
                </div>
              </div>
              <button disabled className="w-full mt-6 py-4 bg-indigo-600 text-white font-bold opacity-90 cursor-not-allowed flex justify-center items-center gap-2" style={{ borderRadius: 'var(--builder-radius)' }}>
                Complete Purchase - {props.price}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
