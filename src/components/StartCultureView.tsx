import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  ClipboardCheck,
  Clock,
  Droplets,
  Eye,
  FlaskConical,
  Info,
  Plus,
  ShieldAlert,
  Sparkles,
  Utensils,
  Waves,
  Wind,
} from 'lucide-react';
import type {
  FarmType,
  FeedCalcState,
  FeedLogEntry,
  Language,
  Pond,
  Species,
} from '../types';
import type { Translations } from '../i18n';
import {
  PREPARE_TASK_IDS,
  buildSevenDayFeedSeries,
  calculateDailyFeed,
  getPondPrepareProgress,
  type PrepareTaskId,
} from '../utils/cultureGuide';
import { getTodayDateInputValue } from '../utils/species';
import { SectionHeading, SpeciesIcon } from './Icons';

export type CultureSubTab = 'prepare' | 'feed' | 'ammonia' | 'watch';

interface StartCultureViewProps {
  ponds: Pond[];
  farmType: FarmType;
  language: Language;
  selectedPondId: string;
  onSelectPondId: (id: string) => void;
  activeSubTab: CultureSubTab;
  onSelectSubTab: (tab: CultureSubTab) => void;
  onTogglePrepareTask: (pondId: string, taskId: PrepareTaskId) => void;
  onRequestStockPond: (pond: Pond) => void;
  onOpenAddPreparingPond: () => void;
  onUpdateFeedCalcState: (pondId: string, calc: FeedCalcState) => void;
  onLogTodayFeed: (pondId: string, entry: FeedLogEntry) => void;
  onOpenReading: (pondId?: string) => void;
  t: Translations;
}

function ProgressRing({
  done,
  total,
  size = 52,
}: {
  done: number;
  total: number;
  size?: number;
}) {
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
  const offset = circumference * (1 - pct);

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={pct >= 1 ? '#2ee6a6' : '#19d3da'}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>
      <span className="absolute text-[11px] font-extrabold tabular-nums text-[#f2fbfd]">
        {done}/{total}
      </span>
    </div>
  );
}

const WARNING_ICONS = [Wind, Utensils, Waves, AlertTriangle] as const;

export function StartCultureView({
  ponds,
  farmType,
  language,
  selectedPondId,
  onSelectPondId,
  activeSubTab,
  onSelectSubTab,
  onTogglePrepareTask,
  onRequestStockPond,
  onOpenAddPreparingPond,
  onUpdateFeedCalcState,
  onLogTodayFeed,
  onOpenReading,
  t,
}: StartCultureViewProps) {
  const preparingPonds = useMemo(
    () => ponds.filter((p) => p.stage === 'preparing'),
    [ponds]
  );

  const activePond = useMemo(() => {
    const exact = ponds.find((p) => p.id === selectedPondId);
    if (exact) return exact;
    return preparingPonds[0] ?? ponds[0] ?? null;
  }, [ponds, preparingPonds, selectedPondId]);

  const fallbackSpecies: Species =
    activePond?.species ?? (farmType === 'fish' ? 'fish' : 'shrimp');

  // Feed calculator local input text state synced with selected pond
  const [animalCountStr, setAnimalCountStr] = useState('50000');
  const [avgWeightStr, setAvgWeightStr] = useState(
    fallbackSpecies === 'shrimp' ? '3' : '40'
  );
  const [survivalStr, setSurvivalStr] = useState('85');
  const [feedLoggedNotice, setFeedLoggedNotice] = useState(false);

  useEffect(() => {
    const sp: Species = activePond?.species ?? (farmType === 'fish' ? 'fish' : 'shrimp');
    const savedCalc = activePond?.feedCalcState;
    const countVal =
      savedCalc?.animalCount ?? activePond?.animalCount ?? (sp === 'shrimp' ? 50000 : 5000);
    const weightVal =
      savedCalc?.avgWeightG ?? (sp === 'shrimp' ? 3 : 40);
    const survivalVal = savedCalc?.survivalPct ?? 85;

    setAnimalCountStr(String(countVal));
    setAvgWeightStr(String(weightVal));
    setSurvivalStr(String(survivalVal));
    setFeedLoggedNotice(false);
  }, [activePond?.id, farmType]);

  const numericAnimals = Math.max(0, Number(animalCountStr) || 0);
  const numericWeight = Math.max(0, Number(avgWeightStr) || 0);
  const numericSurvival = Math.min(100, Math.max(1, Number(survivalStr) || 85));

  const feedResult = useMemo(
    () =>
      calculateDailyFeed(
        fallbackSpecies,
        numericAnimals,
        numericWeight,
        numericSurvival
      ),
    [fallbackSpecies, numericAnimals, numericWeight, numericSurvival]
  );

  const locale =
    language === 'hi' ? 'hi-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';

  const sevenDaySeries = useMemo(
    () => buildSevenDayFeedSeries(activePond?.feedLogs, locale),
    [activePond?.feedLogs, locale]
  );

  const persistCalcInputs = (
    nextAnimals: string,
    nextWeight: string,
    nextSurvival: string
  ) => {
    if (!activePond) return;
    const a = Number(nextAnimals);
    const w = Number(nextWeight);
    const s = Number(nextSurvival);
    onUpdateFeedCalcState(activePond.id, {
      animalCount: Number.isFinite(a) && a > 0 ? Math.round(a) : undefined,
      avgWeightG: Number.isFinite(w) && w > 0 ? w : undefined,
      survivalPct:
        Number.isFinite(s) && s >= 1 && s <= 100 ? s : undefined,
    });
  };

  const handleLogTodayFeed = () => {
    if (!activePond) return;
    const entry: FeedLogEntry = {
      date: getTodayDateInputValue(),
      kg: Number(feedResult.totalFeedKg.toFixed(2)),
      animalCount: Math.round(numericAnimals),
      avgWeightG: numericWeight,
      survivalPct: numericSurvival,
      updatedAt: Date.now(),
    };
    onLogTodayFeed(activePond.id, entry);
    setFeedLoggedNotice(true);
    window.setTimeout(() => setFeedLoggedNotice(false), 2200);
  };

  const subTabs: Array<{
    id: CultureSubTab;
    label: string;
    Icon: typeof ClipboardCheck;
  }> = [
    { id: 'prepare', label: t.culture.tabs.prepare, Icon: ClipboardCheck },
    { id: 'feed', label: t.culture.tabs.feed, Icon: Utensils },
    { id: 'ammonia', label: t.culture.tabs.ammonia, Icon: FlaskConical },
    { id: 'watch', label: t.culture.tabs.watch, Icon: Eye },
  ];

  const activeProgress = getPondPrepareProgress(activePond?.prepChecklist);
  const maxFeedBar = Math.max(
    1,
    ...sevenDaySeries.map((b) => b.kg ?? 0)
  );
  const hasAnyFeedLog = sevenDaySeries.some((b) => b.kg !== null && b.kg > 0);

  return (
    <div className="stagger-children space-y-5">
      {/* 1. Home in "Start new culture" mode: Preparing ponds with next 3 tasks & Ready to stock */}
      <section className="space-y-3">
        <SectionHeading
          title={t.culture.preparingPondsTitle}
          rightSlot={
            <button
              type="button"
              onClick={onOpenAddPreparingPond}
              className="min-h-[44px] px-3.5 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#4fd8e8] text-xs font-bold inline-flex items-center gap-1 hover:bg-[#19d3da]/28 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.home.addPond.replace(/^\+\s*/, '')}</span>
            </button>
          }
        />

        {preparingPonds.length === 0 ? (
          <div className="glass-card p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-[#f2fbfd]">
                {t.culture.noPreparingTitle}
              </h3>
              <p className="text-xs text-[#cfeaf0] leading-relaxed max-w-md">
                {t.culture.noPreparingBody}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAddPreparingPond}
              className="btn-primary-aqua h-[48px] min-h-[48px] px-4 text-xs inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer active:scale-[0.97]"
            >
              <span>{t.culture.addPreparingPond}</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5">
            {preparingPonds.map((pond) => {
              const prog = getPondPrepareProgress(pond.prepChecklist);
              const nextThree = prog.remainingIds.slice(0, 3);
              const isSelected = activePond?.id === pond.id;
              const speciesLabel = pond.speciesId
                ? t.speciesCatalog.pondDisplay[pond.speciesId]
                : t.species[pond.species];
              const placeName =
                pond.locationLabel?.trim() ||
                [pond.village, pond.district, pond.state].filter(Boolean).join(', ');

              return (
                <article
                  key={pond.id}
                  className={`glass-card p-4 space-y-3.5 transition-all ${
                    isSelected ? 'ring-2 ring-[#19d3da]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#4fd8e8] flex items-center justify-center shrink-0">
                        <SpeciesIcon species={pond.species} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-[#f2fbfd] truncate">
                          {pond.name}
                        </h3>
                        <p className="text-xs text-[#cfeaf0] truncate">
                          {[speciesLabel, placeName].filter(Boolean).join(' · ')}
                        </p>
                      </div>
                    </div>

                    <ProgressRing done={prog.completedCount} total={prog.totalCount} />
                  </div>

                  {/* Next 3 tasks */}
                  <div className="glass-subcard rounded-2xl p-3 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#4fd8e8]">
                      {t.culture.nextThreeTasks}
                    </div>
                    {nextThree.length === 0 ? (
                      <p className="text-xs font-semibold text-[#6ef2c4] flex items-center gap-1.5">
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.culture.allTasksDone}</span>
                      </p>
                    ) : (
                      <ul className="space-y-1.5">
                        {nextThree.map((taskId) => (
                          <li key={taskId}>
                            <button
                              type="button"
                              onClick={() => onTogglePrepareTask(pond.id, taskId)}
                              className="w-full min-h-[44px] text-left flex items-center gap-2.5 text-xs text-[#f2fbfd] hover:text-[#4fd8e8] cursor-pointer py-1"
                            >
                              <span className="w-4 h-4 rounded border border-white/35 bg-white/10 shrink-0" />
                              <span className="leading-snug">
                                {t.culture.prepare.tasks[taskId]}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Actions: Open guide + Ready to stock */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPondId(pond.id);
                        onSelectSubTab('prepare');
                      }}
                      className="min-h-[46px] rounded-[18px] border border-white/25 text-xs font-bold text-[#f2fbfd] hover:bg-white/10 cursor-pointer px-3"
                    >
                      {t.culture.openGuide}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestStockPond(pond)}
                      className="btn-primary-aqua min-h-[46px] text-xs inline-flex items-center justify-center gap-1.5 active:scale-[0.97] cursor-pointer px-3"
                    >
                      <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.culture.readyToStock}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Pond selector when multiple ponds exist */}
      {ponds.length > 0 && activePond && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-xs font-semibold text-[#cfeaf0] shrink-0">
            {t.culture.selectPondLabel}:
          </span>
          {ponds.map((p) => {
            const selected = p.id === activePond.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPondId(p.id)}
                className={`min-h-[44px] px-3.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#19d3da] text-[#031a2b] border-[#19d3da] font-bold shadow-xs'
                    : 'glass-subcard text-[#f2fbfd] hover:border-white/35'
                }`}
              >
                <SpeciesIcon species={p.species} className="w-3.5 h-3.5 shrink-0" />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Four Sub-tabs Strip */}
      <div
        role="tablist"
        aria-label={t.culture.modeSwitch.startCulture}
        className="glass-card grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-[22px]"
      >
        {subTabs.map(({ id, label, Icon }) => {
          const active = activeSubTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectSubTab(id)}
              className={`min-h-[44px] px-2.5 py-2 rounded-[16px] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer ${
                active
                  ? 'bg-[linear-gradient(135deg,#19d3da_0%,#1b8fd6_100%)] text-[#031a2b] shadow-sm'
                  : 'text-[#cfeaf0] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PREPARE */}
      {activeSubTab === 'prepare' && (
        <section className="glass-card animate-enter p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#f2fbfd]">
                {t.culture.prepare.title}
              </h3>
              <p className="text-xs text-[#cfeaf0] mt-0.5">
                {t.culture.prepare.subtitle}
              </p>
              {activePond && (
                <span className="inline-block mt-1.5 text-xs font-bold text-[#4fd8e8]">
                  {activePond.name} ·{' '}
                  {t.culture.prepare.progressLabel(
                    activeProgress.completedCount,
                    activeProgress.totalCount
                  )}
                </span>
              )}
            </div>
            {activePond && (
              <ProgressRing
                done={activeProgress.completedCount}
                total={activeProgress.totalCount}
                size={58}
              />
            )}
          </div>

          {!activePond && (
            <div className="glass-subcard rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-[#f2fbfd]">
              <span>{t.culture.noPreparingBody}</span>
              <button
                type="button"
                onClick={onOpenAddPreparingPond}
                className="min-h-[44px] text-xs font-bold text-[#4fd8e8] underline shrink-0 cursor-pointer"
              >
                {t.home.addPond}
              </button>
            </div>
          )}

          <ul className="space-y-2">
            {PREPARE_TASK_IDS.map((taskId, index) => {
              const checked = Boolean(activePond?.prepChecklist?.[taskId]);
              return (
                <li key={taskId}>
                  <button
                    type="button"
                    disabled={!activePond}
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => {
                      if (activePond) onTogglePrepareTask(activePond.id, taskId);
                    }}
                    className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border text-left flex items-start gap-3 transition-all duration-150 ${
                      activePond ? 'cursor-pointer active:scale-[0.99]' : 'opacity-65 cursor-not-allowed'
                    } ${
                      checked
                        ? 'bg-[#2ee6a6]/16 border-[#2ee6a6]/45 text-[#f2fbfd]'
                        : 'glass-subcard text-[#f2fbfd]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#2ee6a6] border-[#2ee6a6] text-[#031a2b]'
                          : 'bg-white/10 border-white/30'
                      }`}
                    >
                      {checked ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <span className="text-[10px] font-bold text-[#cfeaf0]">
                          {index + 1}
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-xs sm:text-sm leading-snug ${
                        checked ? 'line-through opacity-80' : 'font-medium'
                      }`}
                    >
                      {t.culture.prepare.tasks[taskId]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {activePond && activePond.stage === 'preparing' && (
            <button
              type="button"
              onClick={() => onRequestStockPond(activePond)}
              className="btn-primary-aqua w-full h-[54px] min-h-[54px] text-sm inline-flex items-center justify-center gap-2 active:scale-[0.97] cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{t.culture.iveStockedButton}</span>
            </button>
          )}
        </section>
      )}

      {/* TAB 2: FEED CALCULATOR */}
      {activeSubTab === 'feed' && (
        <section className="animate-enter space-y-4">
          <div className="glass-card p-4 sm:p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#f2fbfd]">
                  {t.culture.feed.title}
                </h3>
                <p className="text-xs text-[#cfeaf0] mt-0.5">
                  {t.culture.feed.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#4fd8e8] text-xs font-bold shrink-0">
                <SpeciesIcon species={fallbackSpecies} className="w-3.5 h-3.5" />
                <span>{t.species[fallbackSpecies]}</span>
              </span>
            </div>

            {/* 3 Inputs: Animals, Avg Weight (g), Survival % */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="feed-animals-input"
                  className="block text-xs font-semibold text-[#cfeaf0] mb-1"
                >
                  {t.culture.feed.animalsLabel}
                </label>
                <input
                  id="feed-animals-input"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  value={animalCountStr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAnimalCountStr(v);
                    persistCalcInputs(v, avgWeightStr, survivalStr);
                  }}
                  className="glass-input w-full min-h-[48px] px-3.5 rounded-2xl text-base font-bold tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="feed-weight-input"
                  className="block text-xs font-semibold text-[#cfeaf0] mb-1"
                >
                  {t.culture.feed.avgWeightLabel}
                </label>
                <input
                  id="feed-weight-input"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={avgWeightStr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAvgWeightStr(v);
                    persistCalcInputs(animalCountStr, v, survivalStr);
                  }}
                  className="glass-input w-full min-h-[48px] px-3.5 rounded-2xl text-base font-bold tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="feed-survival-input"
                  className="block text-xs font-semibold text-[#cfeaf0] mb-1"
                >
                  {t.culture.feed.survivalLabel}
                </label>
                <input
                  id="feed-survival-input"
                  type="number"
                  inputMode="decimal"
                  min={1}
                  max={100}
                  step={1}
                  value={survivalStr}
                  onChange={(e) => {
                    const v = e.target.value;
                    setSurvivalStr(v);
                    persistCalcInputs(animalCountStr, avgWeightStr, v);
                  }}
                  className="glass-input w-full min-h-[48px] px-3.5 rounded-2xl text-base font-bold tabular-nums"
                />
              </div>
            </div>

            {/* Feed Rate Info Strip */}
            <div className="rounded-2xl bg-[#19d3da]/16 border border-[#19d3da]/30 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#f2fbfd]">
              <span>
                {t.culture.feed.rateRangeLabel(
                  feedResult.spec.minPct,
                  feedResult.spec.maxPct,
                  feedResult.spec.midpointPct
                )}
              </span>
              <span>
                {t.culture.feed.mealsRangeLabel(feedResult.spec.mealsRangeLabel)}
              </span>
            </div>

            {/* Output Stat Cards: Total feed/day (kg) & Grams per meal */}
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-subcard rounded-2xl p-3.5">
                <div className="text-[11px] font-semibold text-[#cfeaf0]">
                  {t.culture.feed.totalFeedLabel}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#4fd8e8]">
                    {feedResult.totalFeedKg.toFixed(2)}
                  </span>
                  <span className="text-xs font-bold text-[#cfeaf0]">
                    {t.culture.feed.kgUnit}
                  </span>
                </div>
                <div className="text-[11px] text-[#cfeaf0] mt-1 tabular-nums">
                  {t.culture.feed.biomassLabel}: {feedResult.biomassKg.toFixed(1)}{' '}
                  {t.culture.feed.kgUnit}
                </div>
              </div>

              <div className="glass-subcard rounded-2xl p-3.5">
                <div className="text-[11px] font-semibold text-[#cfeaf0]">
                  {t.culture.feed.gramsPerMealLabel}
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#f2fbfd]">
                    {Math.round(feedResult.gramsPerMeal).toLocaleString(locale)}
                  </span>
                  <span className="text-xs font-bold text-[#cfeaf0]">
                    {t.culture.feed.gUnit}
                  </span>
                </div>
                <div className="text-[11px] text-[#cfeaf0] mt-1">
                  × {feedResult.spec.mealsPerDay} / day
                </div>
              </div>
            </div>

            {/* Suggested daily timetable */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#f2fbfd]">
                <Clock className="w-4 h-4 text-[#4fd8e8]" aria-hidden="true" />
                <span>{t.culture.feed.timetableTitle}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {feedResult.spec.scheduleTimes.map((timeStr, idx) => (
                  <div
                    key={timeStr}
                    className="glass-subcard rounded-xl px-3 py-2"
                  >
                    <div className="text-[11px] font-semibold text-[#cfeaf0]">
                      {t.culture.feed.mealLabel(idx + 1)} · {timeStr}
                    </div>
                    <div className="text-sm font-extrabold tabular-nums text-[#f2fbfd] mt-0.5">
                      {Math.round(feedResult.gramsPerMeal).toLocaleString(locale)}{' '}
                      {t.culture.feed.gUnit}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reminder */}
            <div className="rounded-2xl bg-[#ffb84d]/16 border border-[#ffb84d]/35 px-3.5 py-3 flex items-start gap-2.5 text-xs font-medium text-[#f2fbfd]">
              <Info className="w-4 h-4 text-[#ffd07b] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-relaxed">{t.culture.feed.reminderText}</span>
            </div>

            {/* Log today's feed button */}
            <button
              type="button"
              disabled={!activePond || feedResult.totalFeedKg <= 0}
              onClick={handleLogTodayFeed}
              className="btn-primary-aqua w-full h-[54px] min-h-[54px] text-sm inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.97] disabled:opacity-50 cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>
                {feedLoggedNotice
                  ? t.culture.feed.loggedTodayDone
                  : t.culture.feed.logTodayButton}
              </span>
            </button>
          </div>

          {/* 7-day feed chart per pond */}
          <div className="glass-card p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-sm font-bold text-[#f2fbfd]">
                {t.culture.feed.chartTitle}
              </h4>
              {activePond && (
                <span className="text-xs font-semibold text-[#cfeaf0]">
                  {activePond.name}
                </span>
              )}
            </div>

            {!hasAnyFeedLog ? (
              <p className="text-xs text-[#cfeaf0] py-6 text-center">
                {t.culture.feed.chartEmpty}
              </p>
            ) : (
              <div className="glass-subcard rounded-2xl p-3">
                <svg
                  viewBox="0 0 320 130"
                  className="w-full h-36 overflow-visible"
                  role="img"
                  aria-label={t.culture.feed.chartTitle}
                >
                  {sevenDaySeries.map((bar, i) => {
                    const colW = 320 / 7;
                    const barW = 24;
                    const x = i * colW + (colW - barW) / 2;
                    const val = bar.kg ?? 0;
                    const maxBarH = 78;
                    const barH = val > 0 ? Math.max(8, (val / maxFeedBar) * maxBarH) : 4;
                    const y = 96 - barH;
                    const hasData = bar.kg !== null && bar.kg > 0;

                    return (
                      <g key={bar.date}>
                        {hasData && (
                          <text
                            x={x + barW / 2}
                            y={y - 5}
                            textAnchor="middle"
                            className="fill-[#f2fbfd] text-[10px] font-bold"
                          >
                            {val >= 10 ? val.toFixed(1) : val.toFixed(2)}
                          </text>
                        )}
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={barH}
                          rx={6}
                          fill={hasData ? '#19d3da' : 'rgba(255,255,255,0.2)'}
                        />
                        <text
                          x={x + barW / 2}
                          y={116}
                          textAnchor="middle"
                          className="fill-[#cfeaf0] text-[10px] font-semibold"
                        >
                          {bar.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: KEEP AMMONIA LOW */}
      {activeSubTab === 'ammonia' && (
        <section className="animate-enter space-y-3.5">
          <div className="px-1">
            <h3 className="font-display text-base font-extrabold text-[#f2fbfd]">
              {t.culture.keepAmmonia.title}
            </h3>
            <p className="text-xs text-[#cfeaf0] mt-0.5">
              {t.culture.keepAmmonia.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {t.culture.keepAmmonia.weeks.map((week, idx) => (
              <article key={idx} className="glass-card p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#4fd8e8] flex items-center justify-center shrink-0">
                      <CalendarClock className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-sm sm:text-base font-extrabold text-[#f2fbfd] truncate">
                      {week.title}
                    </h4>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-bold text-[#cfeaf0] shrink-0">
                    {week.badge}
                  </span>
                </div>

                <ul className="space-y-2">
                  {week.actions.map((action, aIdx) => (
                    <li
                      key={aIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#f2fbfd]"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#4fd8e8] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{action}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenReading(activePond?.id)}
                    className="min-h-[44px] px-4 rounded-[14px] bg-[#19d3da]/18 border border-[#19d3da]/35 hover:bg-[#19d3da]/28 text-[#4fd8e8] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.culture.keepAmmonia.testNow}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: WHAT TO WATCH */}
      {activeSubTab === 'watch' && (
        <section className="animate-enter space-y-4">
          {/* Safe ranges card for selected pond's group */}
          <div className="glass-card p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-extrabold text-[#f2fbfd]">
                {t.culture.whatToWatch.safeRangesTitle}
              </h3>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#4fd8e8] text-xs font-bold">
                <SpeciesIcon species={fallbackSpecies} className="w-3.5 h-3.5" />
                <span>{t.culture.whatToWatch.groupLabel(t.species[fallbackSpecies])}</span>
              </span>
            </div>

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

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#f2fbfd]">
                <span>{t.species[fallbackSpecies]}</span>
                <span className="text-[11px] font-medium text-[#cfeaf0]">
                  NH₃ ({t.safeRanges.unit})
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 h-4 rounded-full overflow-hidden">
                <div className="bg-[#2ee6a6]" />
                <div className="bg-[#ffb84d]" />
                <div className="bg-[#ff5d5d]" />
              </div>
              <div className="grid grid-cols-3 text-xs font-bold tabular-nums text-[#f2fbfd] text-center">
                <span>
                  {fallbackSpecies === 'shrimp'
                    ? t.safeRanges.shrimpRange1
                    : t.safeRanges.fishRange1}
                </span>
                <span>
                  {fallbackSpecies === 'shrimp'
                    ? t.safeRanges.shrimpRange2
                    : t.safeRanges.fishRange2}
                </span>
                <span>
                  {fallbackSpecies === 'shrimp'
                    ? t.safeRanges.shrimpRange3
                    : t.safeRanges.fishRange3}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#cfeaf0] pt-2 border-t border-white/15">
              {t.safeRanges.note}
            </p>
          </div>

          {/* Warning signs card */}
          <div className="glass-card p-4 sm:p-5 space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#ff9494]" aria-hidden="true" />
                <h3 className="font-display text-base font-extrabold text-[#f2fbfd]">
                  {t.culture.whatToWatch.warningTitle}
                </h3>
              </div>
              <p className="text-xs text-[#cfeaf0] mt-1">
                {t.culture.whatToWatch.warningSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.culture.whatToWatch.signs.map((sign, idx) => {
                const SignIcon = WARNING_ICONS[idx] ?? AlertTriangle;
                return (
                  <div
                    key={idx}
                    className="glass-subcard rounded-2xl p-3.5 flex items-start gap-3"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#ff5d5d]/16 border border-[#ff5d5d]/35 text-[#ff9494] flex items-center justify-center shrink-0">
                      <SignIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[#f2fbfd]">
                        {sign.title}
                      </div>
                      <p className="text-xs text-[#cfeaf0] mt-0.5 leading-snug">
                        {sign.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenReading(activePond?.id)}
              className="btn-primary-aqua w-full h-[52px] min-h-[52px] text-sm inline-flex items-center justify-center gap-2 active:scale-[0.97] cursor-pointer"
            >
              <Droplets className="w-4 h-4" aria-hidden="true" />
              <span>{t.culture.whatToWatch.testNow}</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
