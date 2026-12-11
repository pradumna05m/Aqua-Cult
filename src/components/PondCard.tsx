import React, { useEffect, useState } from 'react';
import type { Pond } from '../types';
import type { Translations } from '../i18n';
import { formatTimeSince } from '../i18n';
import { getPondLatestState } from '../utils/ammonia';
import { calculatePondAgeDays } from '../utils/species';
import {
  predictLatestPondRisk,
  type TrainedForest,
} from '../utils/randomForest';
import {
  SpeciesIcon,
  StatusPill,
  TrendSparkline,
  type VisualPondStatus,
} from './Icons';

interface PondCardProps {
  pond: Pond;
  forest: TrainedForest | null;
  t: Translations;
  onSelect: (pond: Pond) => void;
}

export function PondCard({ pond, forest, t, onSelect }: PondCardProps) {
  const { latestReading, nh3, nh3Series } = getPondLatestState(pond);
  const prediction = predictLatestPondRisk(forest, pond);
  const visualStatus: VisualPondStatus = prediction ? prediction.status : 'nodata';
  const timeText = formatTimeSince(latestReading ? latestReading.time : null, t);

  // Count-up NH3 animation when card mounts or reading updates
  const [displayNh3, setDisplayNh3] = useState(latestReading ? nh3 : 0);

  useEffect(() => {
    if (!latestReading) {
      setDisplayNh3(0);
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayNh3(nh3);
      return;
    }

    let rafId = 0;
    const duration = 560;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayNh3(nh3 * eased);
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [nh3, latestReading?.time]);

  const speciesLabel = pond.speciesId
    ? t.speciesCatalog.pondDisplay[pond.speciesId]
    : t.species[pond.species];
  const ageDays = calculatePondAgeDays(pond.stockingDate);
  const stageOrAge =
    pond.stage === 'preparing'
      ? t.home.preparingStage
      : ageDays !== null
      ? t.home.ageDays(ageDays)
      : '';
  const speciesAndAge = stageOrAge ? `${speciesLabel}, ${stageOrAge}` : speciesLabel;
  const placeName =
    pond.locationLabel?.trim() ||
    [pond.village, pond.district, pond.state].filter(Boolean).join(', ');
  const subtitleParts = [
    speciesAndAge,
    placeName,
    latestReading ? `${t.home.testedPrefix} ${timeText}` : timeText,
  ].filter(Boolean);
  const subtitle = subtitleParts.join(' · ');

  const iconRingStyle: Record<VisualPondStatus, string> = {
    safe: 'bg-[#2ee6a6]/16 text-[#6ef2c4] ring-2 ring-[#2ee6a6]/65 shadow-[0_0_16px_rgba(46,230,166,0.38)]',
    watch: 'bg-[#ffb84d]/16 text-[#ffd07b] ring-2 ring-[#ffb84d]/65 shadow-[0_0_16px_rgba(255,184,77,0.38)]',
    danger: 'bg-[#ff5d5d]/16 text-[#ff9494] ring-2 ring-[#ff5d5d]/75 shadow-[0_0_18px_rgba(255,93,93,0.48)]',
    nodata: 'bg-white/12 text-[#cfeaf0] ring-1 ring-white/30',
  };

  const waveFillColor: Record<VisualPondStatus, string> = {
    safe: '#2ee6a6',
    watch: '#ffb84d',
    danger: '#ff5d5d',
    nodata: '#4fd8e8',
  };

  const actionLine: Record<VisualPondStatus, string> = {
    danger: t.home.actionDanger,
    watch: t.home.actionWatch,
    safe: t.home.actionSafe,
    nodata: t.home.actionNoData,
  };

  const actionTone: Record<VisualPondStatus, string> = {
    danger: 'text-[#ff9494]',
    watch: 'text-[#ffd07b]',
    safe: 'text-[#6ef2c4]',
    nodata: 'text-[#cfeaf0]',
  };

  const cardSurface =
    visualStatus === 'danger'
      ? 'border-[#ff5d5d]/55 shadow-[0_0_24px_rgba(255,93,93,0.28),0_14px_34px_rgba(2,16,28,0.45)]'
      : 'hover:border-white/35';

  const actionText =
    pond.stage === 'preparing'
      ? t.culture.preparingHintBanner
      : actionLine[visualStatus];

  const pillLabel =
    pond.stage === 'preparing'
      ? t.home.preparingStage
      : visualStatus === 'nodata'
      ? t.home.noData
      : t.status[visualStatus];

  return (
    <button
      type="button"
      onClick={() => onSelect(pond)}
      className={`glass-card animate-enter w-full text-left p-4 transition-transform duration-150 active:scale-[0.985] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3da] ${cardSurface}`}
    >
      {/* Top Row: 48px Status Glow Ring + Animated Wave Icon Circle + Name/Subtitle + Status Pill */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-12 h-12 shrink-0">
            <div
              className={`relative w-12 h-12 rounded-full overflow-hidden flex items-center justify-center ${iconRingStyle[visualStatus]}`}
            >
              {/* Animated underwater wave inside the icon circle */}
              <svg
                viewBox="0 0 96 24"
                preserveAspectRatio="none"
                className="animate-icon-wave pointer-events-none absolute bottom-0 left-0 w-[200%] h-5 opacity-40"
                aria-hidden="true"
              >
                <path
                  d="M0 10 Q 12 2 24 10 T 48 10 T 72 10 T 96 10 V 24 H 0 Z"
                  fill={waveFillColor[visualStatus]}
                />
              </svg>
              <SpeciesIcon species={pond.species} className="relative z-10 w-6 h-6" />
            </div>

            {visualStatus === 'danger' && (
              <span
                className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#ff5d5d] ring-2 ring-[#031a2b] animate-pulse"
                aria-hidden="true"
              />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="font-display text-base font-bold text-[#f2fbfd] truncate leading-snug">
                {pond.name}
              </h3>
            </div>
            <p className="text-xs text-[#cfeaf0] mt-0.5 line-clamp-2">
              {subtitle}
            </p>
          </div>
        </div>

        <StatusPill status={visualStatus} label={pillLabel} />
      </div>

      {/* Middle Row: Count-Up NH3 Value + 64px Gradient-Fill Sparkline */}
      <div className="mt-3.5 pt-3 border-t border-white/15 flex items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-medium text-[#cfeaf0]">
            {t.home.nh3Label}
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-display text-[24px] leading-none font-extrabold tracking-tight tabular-nums text-[#f2fbfd]">
              {latestReading ? displayNh3.toFixed(3) : '—'}
            </span>
            {latestReading && (
              <span className="text-xs font-medium text-[#cfeaf0]">
                mg/L
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end shrink-0">
          <TrendSparkline values={nh3Series} status={visualStatus} width={64} height={32} />
          <span className="text-[10px] text-[#cfeaf0]/80 mt-1">
            {t.home.trend72h}
          </span>
        </div>
      </div>

      {/* Plain One-Line Action */}
      <div
        className={`mt-3 pt-2.5 border-t border-white/15 flex items-center gap-2 text-xs font-semibold ${actionTone[visualStatus]}`}
      >
        {visualStatus === 'danger' && (
          <span className="w-2 h-2 rounded-full bg-[#ff5d5d] animate-pulse shrink-0" aria-hidden="true" />
        )}
        <span className="truncate">{actionText}</span>
      </div>
    </button>
  );
}
