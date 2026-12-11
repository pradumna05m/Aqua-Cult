import React, { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { WalkthroughChecklist } from '../types';
import type { Translations } from '../i18n';
import { OnboardingSlideArt } from './Icons';

interface OnboardingCardProps {
  t: Translations;
  checklist: WalkthroughChecklist;
  onChecklistChange: (next: WalkthroughChecklist) => void;
  onCompleteIntro: () => void;
}

const TOTAL_SLIDES = 5;

export function OnboardingCard({
  t,
  checklist,
  onChecklistChange,
  onCompleteIntro,
}: OnboardingCardProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const goToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, idx));
    setSlideIndex(clamped);
    const el = trackRef.current;
    if (el) {
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== slideIndex && idx >= 0 && idx < TOTAL_SLIDES) {
      setSlideIndex(idx);
    }
  };

  const isLast = slideIndex === TOTAL_SLIDES - 1;

  const toggleItem = (key: keyof WalkthroughChecklist) => {
    onChecklistChange({
      ...checklist,
      [key]: !checklist[key],
    });
  };

  const checklistItems: Array<{ key: keyof WalkthroughChecklist; label: string }> = [
    { key: 'hasAmmoniaKit', label: t.onboarding.checklist.hasAmmoniaKit },
    { key: 'hasPhTest', label: t.onboarding.checklist.hasPhTest },
    { key: 'willGetSoon', label: t.onboarding.checklist.willGetSoon },
  ];

  return (
    <div className="animate-enter max-w-md mx-auto glass-card p-5">
      {/* Top slide counter & skip link */}
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold tabular-nums text-[#19d3da]">
          {slideIndex + 1} / {TOTAL_SLIDES}
        </span>
        <button
          type="button"
          onClick={onCompleteIntro}
          className="min-h-[44px] px-2 -mr-2 text-xs font-semibold text-[#cfeaf0] hover:text-[#f2fbfd] transition-colors cursor-pointer"
        >
          {t.onboarding.skip}
        </button>
      </div>

      {/* Horizontal 5-slide swipe track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
      >
        {t.onboarding.slides.map((slide, idx) => (
          <div
            key={idx}
            className="w-full shrink-0 snap-center flex flex-col items-center text-center px-2 pb-2"
          >
            <OnboardingSlideArt slide={idx as 0 | 1 | 2 | 3 | 4} />
            <h3 className="text-xl font-extrabold text-[#f2fbfd] mt-3 text-balance font-display">
              {slide.title}
            </h3>
            <p className="text-sm text-[#cfeaf0] mt-1.5 max-w-xs leading-relaxed">
              {slide.body}
            </p>

            {/* Slide 3 ("What you need"): 3 tick items */}
            {idx === 2 && (
              <div className="w-full mt-3.5 space-y-2 text-left">
                {checklistItems.map((item) => {
                  const checked = checklist[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleItem(item.key)}
                      className={`w-full min-h-[44px] px-3.5 py-2 rounded-2xl border flex items-center gap-3 text-xs font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer ${
                        checked
                          ? 'bg-[#19d3da]/18 border-[#19d3da] text-[#f2fbfd]'
                          : 'glass-subcard border-white/18 text-[#cfeaf0]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[#19d3da] border-[#19d3da] text-[#031a2b]'
                            : 'bg-white/10 border-white/30'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      </span>
                      <span className="leading-snug">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-1 mt-2">
        {[0, 1, 2, 3, 4].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToSlide(idx)}
            aria-label={`Slide ${idx + 1}`}
            className="min-h-[44px] min-w-[26px] flex items-center justify-center cursor-pointer"
          >
            <span
              className={`h-2 rounded-full transition-all duration-200 ${
                slideIndex === idx
                  ? 'w-6 bg-[#19d3da]'
                  : 'w-2 bg-white/30'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Next / Let's start button */}
      <button
        type="button"
        onClick={() => {
          if (isLast) {
            onCompleteIntro();
          } else {
            goToSlide(slideIndex + 1);
          }
        }}
        className="btn-primary-aqua w-full h-[56px] min-h-[56px] text-base inline-flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3da]"
      >
        <span>{isLast ? t.onboarding.letsStart : t.onboarding.next}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
