import React, { useState } from 'react';
import {
  Droplets,
  ShieldCheck,
  AlertTriangle,
  ShieldAlert,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type { Pond } from '../types';
import type { Translations } from '../i18n';
import { formatTimeSince } from '../i18n';
import { formatRupees, getPondLatestState, getThresholds } from '../utils/ammonia';
import { calculatePondAgeDays } from '../utils/species';
import {
  predictLatestPondRisk,
  type TrainedForest,
} from '../utils/randomForest';
import { SpeciesIcon, StatusPill, type VisualPondStatus } from './Icons';

interface PondDetailModalProps {
  pond: Pond | null;
  forest: TrainedForest | null;
  onClose: () => void;
  onLogReading: (pondId: string) => void;
  onEditPond: (pond: Pond) => void;
  onDeletePond: (pondId: string) => void;
  t: Translations;
}

export function PondDetailModal({
  pond,
  forest,
  onClose,
  onLogReading,
  onEditPond,
  onDeletePond,
  t,
}: PondDetailModalProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  if (!pond) return null;

  const { latestReading, nh3, nh3Series } = getPondLatestState(pond);
  const prediction = predictLatestPondRisk(forest, pond);
  const visualStatus: VisualPondStatus = prediction ? prediction.status : 'nodata';
  const thresholds = getThresholds(pond.species);

  const chartW = 320;
  const chartH = 110;
  const maxVal = Math.max(thresholds.danger * 1.35, ...nh3Series, 0.06);
  const padX = 8;
  const padY = 10;
  const plotW = chartW - padX * 2;
  const plotH = chartH - padY * 2;

  const statusColorMap: Record<VisualPondStatus, string> = {
    safe: '#2ee6a6',
    watch: '#ffb84d',
    danger: '#ff5d5d',
    nodata: '#cfeaf0',
  };
  const statusColor = statusColorMap[visualStatus];

  const ringBgMap: Record<VisualPondStatus, string> = {
    safe: 'bg-[#2ee6a6]/12 border-[#2ee6a6]/30',
    watch: 'bg-[#ffb84d]/12 border-[#ffb84d]/32',
    danger: 'bg-[#ff5d5d]/14 border-[#ff5d5d]/35',
    nodata: 'glass-subcard border-white/18',
  };

  const adviceBoxMap: Record<VisualPondStatus, string> = {
    safe: 'bg-[#2ee6a6]/12 border-[#2ee6a6]/30 text-[#f2fbfd]',
    watch: 'bg-[#ffb84d]/12 border-[#ffb84d]/32 text-[#f2fbfd]',
    danger: 'bg-[#ff5d5d]/14 border-[#ff5d5d]/35 text-[#f2fbfd]',
    nodata: 'glass-subcard border-white/18 text-[#f2fbfd]',
  };

  const AdviceIcon =
    visualStatus === 'danger'
      ? ShieldAlert
      : visualStatus === 'watch'
      ? AlertTriangle
      : ShieldCheck;

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ratio = latestReading
    ? Math.min(1, Math.max(0.14, nh3 / (thresholds.danger * 1.2)))
    : 0;
  const dashOffset = ringCircumference * (1 - ratio);

  const points = nh3Series.map((v, i) => {
    const x =
      nh3Series.length === 1
        ? padX + plotW / 2
        : padX + (i / (nh3Series.length - 1)) * plotW;
    const y = padY + plotH - (v / maxVal) * plotH;
    return [x, y] as const;
  });

  const linePath = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');

  const dangerY = padY + plotH - (thresholds.danger / maxVal) * plotH;
  const watchY = padY + plotH - (thresholds.watch / maxVal) * plotH;

  const adviceSteps =
    visualStatus === 'danger'
      ? t.alerts.dangerSteps
      : visualStatus === 'watch'
      ? t.alerts.watchSteps
      : visualStatus === 'safe'
      ? [t.alerts.safeTip]
      : [t.home.actionNoData];

  const pillLabel =
    visualStatus === 'nodata' ? t.home.noData : t.status[visualStatus];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#02121e]/70 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pond-detail-title"
    >
      <div className="animate-enter glass-modal w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-[24px] sm:rounded-[24px] p-5 pb-7 sm:pb-5 text-[#f2fbfd]">
        <div className="w-10 h-1.5 bg-white/25 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#19d3da] flex items-center justify-center shrink-0">
              <SpeciesIcon species={pond.species} className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2
                id="pond-detail-title"
                className="text-lg font-extrabold text-[#f2fbfd] truncate font-display"
              >
                {pond.name}
              </h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#cfeaf0]">
                <span>
                  {(() => {
                    const label = pond.speciesId
                      ? t.speciesCatalog.pondDisplay[pond.speciesId]
                      : t.species[pond.species];
                    const ageDays = calculatePondAgeDays(pond.stockingDate);
                    if (pond.stage === 'preparing') {
                      return `${label}, ${t.home.preparingStage}`;
                    }
                    return ageDays !== null
                      ? `${label}, ${t.home.ageDays(ageDays)}`
                      : label;
                  })()}
                </span>
                {(() => {
                  const placeName =
                    pond.locationLabel?.trim() ||
                    [pond.village, pond.district, pond.state]
                      .filter(Boolean)
                      .join(', ');
                  if (!placeName) return null;
                  return (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{placeName}</span>
                    </>
                  );
                })()}
                {pond.pondSize && pond.pondSizeUnit && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {pond.pondSize}{' '}
                      {pond.pondSizeUnit === 'm2'
                        ? t.addPond.sizeM2
                        : t.addPond.sizeAcres}
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formatRupees(pond.stockValueInr)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmingDelete(false);
              onClose();
            }}
            aria-label={t.detail.close}
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-[#cfeaf0] hover:bg-white/10 hover:text-[#f2fbfd] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status-Tinted Card with Large Status Ring around NH3 */}
        <div
          className={`mt-4 rounded-[24px] border p-5 flex flex-col items-center text-center ${ringBgMap[visualStatus]}`}
        >
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="66"
                cy="66"
                r={ringRadius}
                fill="none"
                stroke={statusColor}
                strokeOpacity="0.22"
                strokeWidth="10"
              />
              {latestReading && (
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke={statusColor}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={dashOffset}
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center px-2">
              <span className="text-[11px] font-semibold text-[#cfeaf0]">
                {t.home.nh3Label}
              </span>
              <span className="text-2xl font-extrabold tabular-nums text-[#f2fbfd] leading-tight mt-0.5 font-display">
                {latestReading ? nh3.toFixed(3) : '—'}
              </span>
              {latestReading && (
                <span className="text-[11px] font-semibold text-[#cfeaf0]">
                  mg/L
                </span>
              )}
            </div>
          </div>

          <div className="mt-2 flex flex-col items-center gap-1.5">
            <StatusPill status={visualStatus} label={pillLabel} />
            <div className="text-xs text-[#cfeaf0]">
              {t.home.lastTested}:{' '}
              {formatTimeSince(latestReading ? latestReading.time : null, t)}
            </div>
          </div>
        </div>

        {/* Latest TAN / pH / Temp */}
        {latestReading && (
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl glass-subcard p-3 text-center">
              <div className="text-[11px] font-medium text-[#cfeaf0]">
                {t.home.tanLabel}
              </div>
              <div className="text-base font-bold tabular-nums text-[#f2fbfd] mt-0.5">
                {latestReading.tan.toFixed(2)}
              </div>
              <div className="text-[10px] text-[#cfeaf0]/75">mg/L</div>
            </div>
            <div className="rounded-2xl glass-subcard p-3 text-center">
              <div className="text-[11px] font-medium text-[#cfeaf0]">
                {t.home.phLabel}
              </div>
              <div className="text-base font-bold tabular-nums text-[#f2fbfd] mt-0.5">
                {latestReading.ph.toFixed(2)}
              </div>
              <div className="text-[10px] text-[#cfeaf0]/75">pH</div>
            </div>
            <div className="rounded-2xl glass-subcard p-3 text-center">
              <div className="text-[11px] font-medium text-[#cfeaf0]">
                {t.home.tempLabel}
              </div>
              <div className="text-base font-bold tabular-nums text-[#f2fbfd] mt-0.5">
                {latestReading.temp.toFixed(1)}
              </div>
              <div className="text-[10px] text-[#cfeaf0]/75">°C</div>
            </div>
          </div>
        )}

        {/* Trend Chart */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[#f2fbfd] mb-2">
            <span>{t.detail.historyTitle}</span>
            <span className="text-[11px] font-normal text-[#cfeaf0] tabular-nums">
              {nh3Series.length} pts
            </span>
          </div>
          <div className="rounded-2xl glass-subcard p-3">
            {nh3Series.length > 0 ? (
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-28 overflow-visible"
                role="img"
                aria-label={t.detail.historyTitle}
              >
                <line
                  x1={padX}
                  y1={dangerY}
                  x2={chartW - padX}
                  y2={dangerY}
                  stroke="#ff5d5d"
                  strokeOpacity={0.6}
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />
                <line
                  x1={padX}
                  y1={watchY}
                  x2={chartW - padX}
                  y2={watchY}
                  stroke="#ffb84d"
                  strokeOpacity={0.6}
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />
                {points.length >= 2 && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke={statusColor}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
                {points.length > 0 && (
                  <circle
                    cx={points[points.length - 1][0]}
                    cy={points[points.length - 1][1]}
                    r="4.2"
                    fill={statusColor}
                  />
                )}
              </svg>
            ) : (
              <p className="text-xs text-[#cfeaf0] py-6 text-center">
                {t.home.noReadings}
              </p>
            )}
          </div>
        </div>

        {/* Recommended Action */}
        <div className={`mt-4 rounded-[20px] border p-4 ${adviceBoxMap[visualStatus]}`}>
          <div className="flex items-center gap-2 mb-2">
            <AdviceIcon
              className="w-4 h-4 shrink-0"
              style={{ color: statusColor }}
              aria-hidden="true"
            />
            <h3 className="text-xs font-extrabold uppercase tracking-wide font-display">
              {t.detail.recommendedActions}
            </h3>
          </div>
          <ul className="space-y-1.5 text-xs text-[#cfeaf0]">
            {adviceSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: statusColor }}
                />
                <span className="leading-relaxed text-[#f2fbfd]">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onLogReading(pond.id);
            }}
            className="btn-primary-aqua w-full h-[56px] min-h-[56px] text-sm flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
          >
            <Droplets className="w-4 h-4" aria-hidden="true" />
            <span>{t.detail.logNewTest}</span>
          </button>

          {!confirmingDelete ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditPond(pond);
                }}
                className="min-h-[44px] rounded-xl border border-white/20 bg-white/8 text-xs font-semibold text-[#19d3da] hover:bg-white/14 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.detail.editPond}</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="min-h-[44px] rounded-xl text-xs font-semibold text-[#cfeaf0] hover:text-[#ff9c9c] hover:bg-[#ff5d5d]/14 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.detail.deletePond}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="min-h-[44px] rounded-xl border border-white/22 bg-white/8 text-xs font-semibold text-[#f2fbfd] cursor-pointer"
              >
                {t.detail.cancelDelete}
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeletePond(pond.id);
                  setConfirmingDelete(false);
                  onClose();
                }}
                className="min-h-[44px] rounded-xl bg-[#ff5d5d] text-white text-xs font-bold cursor-pointer"
              >
                {t.detail.confirmDelete}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
