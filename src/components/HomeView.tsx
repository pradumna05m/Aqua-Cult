import React, { useMemo, useRef, useState } from 'react';
import {
  BellRing,
  Bot,
  Clock,
  Droplets,
  FlaskConical,
  Lightbulb,
  Mic,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  ThermometerSun,
  Utensils,
  Waves,
  Wind,
} from 'lucide-react';
import type {
  FarmType,
  FeedCalcState,
  FeedLogEntry,
  HomeMode,
  Language,
  Pond,
} from '../types';
import type { Translations } from '../i18n';
import { formatRupees } from '../utils/ammonia';
import type { PrepareTaskId } from '../utils/cultureGuide';
import {
  predictLatestPondRisk,
  type TrainedForest,
} from '../utils/randomForest';
import { PondEmptyScene, SectionHeading } from './Icons';
import { PondCard } from './PondCard';
import { StartCultureView, type CultureSubTab } from './StartCultureView';

interface HomeViewProps {
  ponds: Pond[];
  farmType: FarmType;
  language: Language;
  homeMode: HomeMode;
  onChangeHomeMode: (mode: HomeMode) => void;
  culturePondId: string;
  onSelectCulturePondId: (id: string) => void;
  cultureSubTab: CultureSubTab;
  onSelectCultureSubTab: (tab: CultureSubTab) => void;
  onTogglePrepareTask: (pondId: string, taskId: PrepareTaskId) => void;
  onRequestStockPond: (pond: Pond) => void;
  onOpenAddPreparingPond: () => void;
  onUpdateFeedCalcState: (pondId: string, calc: FeedCalcState) => void;
  onLogTodayFeed: (pondId: string, entry: FeedLogEntry) => void;
  forest: TrainedForest | null;
  isLoading?: boolean;
  t: Translations;
  onOpenAddPond: () => void;
  onOpenReading: (pondId?: string) => void;
  onOpenVoiceEntry: () => void;
  onOpenAskAi: () => void;
  onSelectPond: (pond: Pond) => void;
}

function SkeletonCard() {
  return (
    <div className="glass-card p-4 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full skeleton-shimmer" />
          <div className="space-y-2">
            <div className="h-4 w-28 rounded-full skeleton-shimmer" />
            <div className="h-3 w-20 rounded-full skeleton-shimmer" />
          </div>
        </div>
        <div className="h-6 w-16 rounded-full skeleton-shimmer" />
      </div>
      <div className="flex items-end justify-between pt-2 border-t border-white/15">
        <div className="h-7 w-24 rounded-lg skeleton-shimmer" />
        <div className="h-8 w-16 rounded-lg skeleton-shimmer" />
      </div>
    </div>
  );
}

const TIP_ICONS = [ThermometerSun, Utensils, Clock, Waves, Wind] as const;
const STEP_ICONS = [FlaskConical, SlidersHorizontal, ShieldCheck, BellRing] as const;

export function HomeView({
  ponds,
  farmType,
  language,
  homeMode,
  onChangeHomeMode,
  culturePondId,
  onSelectCulturePondId,
  cultureSubTab,
  onSelectCultureSubTab,
  onTogglePrepareTask,
  onRequestStockPond,
  onOpenAddPreparingPond,
  onUpdateFeedCalcState,
  onLogTodayFeed,
  forest,
  isLoading = false,
  t,
  onOpenAddPond,
  onOpenReading,
  onOpenVoiceEntry,
  onOpenAskAi,
  onSelectPond,
}: HomeViewProps) {
  const [activeTip, setActiveTip] = useState(0);
  const tipsTrackRef = useRef<HTMLDivElement | null>(null);

  const monitorPonds = useMemo(
    () => ponds.filter((p) => p.stage !== 'preparing'),
    [ponds]
  );

  const preparingPonds = useMemo(
    () => ponds.filter((p) => p.stage === 'preparing'),
    [ponds]
  );

  // If there are no growing ponds yet but there are preparing ponds, still list them so tapping opens the guide
  const visibleMonitorList = useMemo(() => {
    const baseList = monitorPonds.length > 0 ? monitorPonds : preparingPonds;
    const priority: Record<'danger' | 'watch' | 'safe' | 'nodata', number> = {
      danger: 0,
      watch: 1,
      safe: 2,
      nodata: 3,
    };

    return [...baseList].sort((a, b) => {
      const pa = predictLatestPondRisk(forest, a);
      const pb = predictLatestPondRisk(forest, b);
      const sa = pa ? pa.status : 'nodata';
      const sb = pb ? pb.status : 'nodata';
      return priority[sa] - priority[sb];
    });
  }, [monitorPonds, preparingPonds, forest]);

  const hasAttentionNeeded = useMemo(
    () =>
      visibleMonitorList.some((pond) => {
        const pred = predictLatestPondRisk(forest, pond);
        return pred?.status === 'danger' || pred?.status === 'watch';
      }),
    [visibleMonitorList, forest]
  );

  const farmStats = useMemo(() => {
    const weekAgo = Date.now() - 7 * 86_400_000;
    let totalStock = 0;
    let weeklyTests = 0;

    for (const pond of monitorPonds) {
      totalStock += Number.isFinite(pond.stockValueInr) ? pond.stockValueInr : 0;
      for (const r of pond.readings) {
        if (r.time >= weekAgo) weeklyTests += 1;
      }
    }

    return {
      pondsCount: monitorPonds.length,
      totalStock,
      weeklyTests,
    };
  }, [monitorPonds]);

  const handleTipsScroll = () => {
    const el = tipsTrackRef.current;
    if (!el || !el.firstElementChild) return;
    const cardEl = el.firstElementChild as HTMLElement;
    const step = cardEl.offsetWidth + 12;
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    const clamped = Math.max(0, Math.min(4, idx));
    if (clamped !== activeTip) setActiveTip(clamped);
  };

  const scrollToTip = (idx: number) => {
    setActiveTip(idx);
    const el = tipsTrackRef.current;
    if (!el || !el.firstElementChild) return;
    const cardEl = el.firstElementChild as HTMLElement;
    const step = cardEl.offsetWidth + 12;
    el.scrollTo({ left: idx * step, behavior: 'smooth' });
  };

  const quickActions = [
    {
      key: 'log',
      label: t.quickActions.logReading,
      Icon: Droplets,
      onClick: () => onOpenReading(),
    },
    {
      key: 'voice',
      label: t.quickActions.voiceEntry,
      Icon: Mic,
      onClick: onOpenVoiceEntry,
    },
    {
      key: 'add',
      label: t.quickActions.addPond,
      Icon: Plus,
      onClick: onOpenAddPond,
    },
    {
      key: 'ai',
      label: t.quickActions.askAi,
      Icon: Bot,
      onClick: onOpenAskAi,
    },
  ];

  return (
    <div className="-mt-7 relative z-10 space-y-5">
      {/* Top Segmented Switch: Monitor | Start new culture */}
      <div className="animate-enter">
        <div
          role="tablist"
          aria-label="Mode"
          className="glass-card grid grid-cols-2 gap-1.5 p-1.5 rounded-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={homeMode === 'monitor'}
            onClick={() => onChangeHomeMode('monitor')}
            className={`min-h-[44px] px-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer flex items-center justify-center gap-1.5 ${
              homeMode === 'monitor'
                ? 'bg-[linear-gradient(135deg,#19d3da_0%,#1b8fd6_100%)] text-[#031a2b] shadow-sm'
                : 'text-[#cfeaf0] hover:text-white'
            }`}
          >
            <span className="truncate">{t.culture.modeSwitch.monitor}</span>
            {monitorPonds.length > 0 && (
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full tabular-nums ${
                  homeMode === 'monitor'
                    ? 'bg-[#031a2b]/20 text-[#031a2b]'
                    : 'bg-white/15 text-[#f2fbfd]'
                }`}
              >
                {monitorPonds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={homeMode === 'culture'}
            onClick={() => onChangeHomeMode('culture')}
            className={`min-h-[44px] px-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer flex items-center justify-center gap-1.5 ${
              homeMode === 'culture'
                ? 'bg-[linear-gradient(135deg,#19d3da_0%,#1b8fd6_100%)] text-[#031a2b] shadow-sm'
                : 'text-[#cfeaf0] hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.culture.modeSwitch.startCulture}</span>
            {preparingPonds.length > 0 && (
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full tabular-nums ${
                  homeMode === 'culture'
                    ? 'bg-[#031a2b]/20 text-[#031a2b]'
                    : 'bg-[#19d3da]/20 text-[#4fd8e8]'
                }`}
              >
                {preparingPonds.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {homeMode === 'culture' ? (
        <StartCultureView
          ponds={ponds}
          farmType={farmType}
          language={language}
          selectedPondId={culturePondId}
          onSelectPondId={onSelectCulturePondId}
          activeSubTab={cultureSubTab}
          onSelectSubTab={onSelectCultureSubTab}
          onTogglePrepareTask={onTogglePrepareTask}
          onRequestStockPond={onRequestStockPond}
          onOpenAddPreparingPond={onOpenAddPreparingPond}
          onUpdateFeedCalcState={onUpdateFeedCalcState}
          onLogTodayFeed={onLogTodayFeed}
          onOpenReading={onOpenReading}
          t={t}
        />
      ) : (
        <div className="stagger-children space-y-6">
          {/* 2. Quick Actions Row (4 round glass buttons with line icons and labels) */}
          <section>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {quickActions.map(({ key, label, Icon, onClick }) => (
                <button
                  key={key}
                  type="button"
                  onClick={onClick}
                  className="group flex flex-col items-center gap-1.5 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3da]"
                >
                  <span className="glass-card w-14 h-14 rounded-full flex items-center justify-center text-[#4fd8e8] group-hover:border-[#19d3da] transition-transform duration-150 group-active:scale-[0.94]">
                    <Icon className="w-6 h-6 stroke-[1.9]" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-[#f2fbfd] drop-shadow-[0_1px_3px_rgba(3,26,43,0.75)] text-center leading-tight line-clamp-2">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Farm Summary Strip (3 glass stat cards, large numbers) */}
          <section className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="glass-card p-3.5 sm:p-4 text-center">
              <div className="font-display text-xl sm:text-2xl font-extrabold tabular-nums text-[#f2fbfd] leading-tight">
                {farmStats.pondsCount}
              </div>
              <div className="text-[11px] font-semibold text-[#cfeaf0] mt-1 leading-tight">
                {t.summary.pondsMonitored}
              </div>
            </div>

            <div className="glass-card p-3.5 sm:p-4 text-center min-w-0">
              <div className="font-display text-lg sm:text-2xl font-extrabold tabular-nums text-[#4fd8e8] leading-tight truncate">
                {formatRupees(farmStats.totalStock)}
              </div>
              <div className="text-[11px] font-semibold text-[#cfeaf0] mt-1 leading-tight">
                {t.summary.stockWatched}
              </div>
            </div>

            <div className="glass-card p-3.5 sm:p-4 text-center">
              <div className="font-display text-xl sm:text-2xl font-extrabold tabular-nums text-[#f2fbfd] leading-tight">
                {farmStats.weeklyTests}
              </div>
              <div className="text-[11px] font-semibold text-[#cfeaf0] mt-1 leading-tight">
                {t.summary.testsThisWeek}
              </div>
            </div>
          </section>

          {/* 4. Needs Attention / Your Ponds Section */}
          <section className="space-y-3">
            <SectionHeading
              title={hasAttentionNeeded ? t.home.needsAttention : t.home.myPonds}
              rightSlot={
                visibleMonitorList.length > 0 ? (
                  <span className="text-xs font-semibold tabular-nums text-[#cfeaf0]">
                    {visibleMonitorList.length}
                  </span>
                ) : undefined
              }
            />

            {isLoading ? (
              <div className="grid grid-cols-1 gap-3.5" aria-busy="true">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : visibleMonitorList.length === 0 ? (
              <div className="glass-card animate-enter p-6 text-center flex flex-col items-center">
                <PondEmptyScene className="w-56 h-34" />
                <h3 className="font-display text-lg font-extrabold text-[#f2fbfd] mt-2">
                  {t.home.emptyTitle}
                </h3>
                <p className="text-sm text-[#cfeaf0] mt-1 max-w-xs">
                  {t.home.emptyBody}
                </p>
                <button
                  type="button"
                  onClick={onOpenAddPond}
                  className="btn-primary-aqua mt-5 w-full sm:w-auto h-[56px] min-h-[56px] px-8 text-base inline-flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3da]"
                >
                  <Plus className="w-5 h-5" aria-hidden="true" />
                  <span>{t.home.addFirstPond}</span>
                </button>
              </div>
            ) : (
              <div className="stagger-children grid grid-cols-1 gap-3.5">
                {visibleMonitorList.map((pond) => (
                  <PondCard
                    key={pond.id}
                    pond={pond}
                    forest={forest}
                    t={t}
                    onSelect={onSelectPond}
                  />
                ))}
              </div>
            )}
          </section>

          {/* 5. Did You Know? Horizontal Carousel */}
          <section className="space-y-3">
            <SectionHeading title={t.didYouKnow.title} />

            <div
              ref={tipsTrackRef}
              onScroll={handleTipsScroll}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-1 no-scrollbar scroll-smooth"
            >
              {t.didYouKnow.tips.map((tip, idx) => {
                const TipIcon = TIP_ICONS[idx] ?? Lightbulb;
                return (
                  <article
                    key={idx}
                    className="glass-card snap-center shrink-0 w-[86%] sm:w-[320px] p-4 flex items-start gap-3.5"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/30 text-[#4fd8e8] flex items-center justify-center shrink-0">
                      <TipIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-[#f2fbfd] leading-relaxed">
                      {tip}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-1">
              {t.didYouKnow.tips.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToTip(idx)}
                  aria-label={`Tip ${idx + 1}`}
                  className="min-h-[44px] min-w-[26px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`h-2 rounded-full transition-all duration-200 ${
                      activeTip === idx
                        ? 'w-5 bg-[#19d3da]'
                        : 'w-2 bg-white/30'
                    }`}
                  />
                </button>
              ))}
            </div>
          </section>

          {/* 6. Safe Ranges Reference Card */}
          <section className="space-y-3">
            <SectionHeading title={t.safeRanges.title} />

            <div className="glass-card p-4 sm:p-5 space-y-4">
              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#cfeaf0]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#2ee6a6]" aria-hidden="true" />
                  <span>{t.safeRanges.safe}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#ffb84d]" aria-hidden="true" />
                  <span>{t.safeRanges.watch}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#ff5d5d]" aria-hidden="true" />
                  <span>{t.safeRanges.danger}</span>
                </span>
              </div>

              {/* Shrimp bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#f2fbfd]">
                  <span>{t.species.shrimp}</span>
                  <span className="text-[11px] font-medium text-[#cfeaf0]">
                    NH₃ ({t.safeRanges.unit})
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 h-3 rounded-full overflow-hidden">
                  <div className="bg-[#2ee6a6]" />
                  <div className="bg-[#ffb84d]" />
                  <div className="bg-[#ff5d5d]" />
                </div>
                <div className="grid grid-cols-3 text-[11px] font-semibold tabular-nums text-[#cfeaf0] text-center">
                  <span>{t.safeRanges.shrimpRange1}</span>
                  <span>{t.safeRanges.shrimpRange2}</span>
                  <span>{t.safeRanges.shrimpRange3}</span>
                </div>
              </div>

              {/* Fish bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#f2fbfd]">
                  <span>{t.species.fish}</span>
                  <span className="text-[11px] font-medium text-[#cfeaf0]">
                    NH₃ ({t.safeRanges.unit})
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 h-3 rounded-full overflow-hidden">
                  <div className="bg-[#2ee6a6]" />
                  <div className="bg-[#ffb84d]" />
                  <div className="bg-[#ff5d5d]" />
                </div>
                <div className="grid grid-cols-3 text-[11px] font-semibold tabular-nums text-[#cfeaf0] text-center">
                  <span>{t.safeRanges.fishRange1}</span>
                  <span>{t.safeRanges.fishRange2}</span>
                  <span>{t.safeRanges.fishRange3}</span>
                </div>
              </div>

              <p className="text-xs text-[#cfeaf0] pt-2 border-t border-white/15">
                {t.safeRanges.note}
              </p>
            </div>
          </section>

          {/* 7. How Aqua-Cult Works Strip */}
          <section className="space-y-3">
            <SectionHeading title={t.howItWorks.title} />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {t.howItWorks.steps.map((stepLabel, idx) => {
                const StepIcon = STEP_ICONS[idx] ?? FlaskConical;
                return (
                  <div
                    key={idx}
                    className="glass-card p-4 flex flex-col items-start gap-2.5"
                  >
                    <div className="w-full flex items-center justify-between">
                      <span className="w-9 h-9 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/30 text-[#4fd8e8] flex items-center justify-center">
                        <StepIcon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-extrabold tabular-nums text-[#4fd8e8]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#f2fbfd] leading-snug">
                      {stepLabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
