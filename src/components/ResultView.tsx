import React from 'react';
import { ArrowLeft, Clock, ShieldCheck } from 'lucide-react';
import type { Pond, PondStatus } from '../types';
import type { Translations } from '../i18n';
import type { CheckResultData } from './ReadingView';
import {
  getSpeciesLimits,
  predictWithForest,
  type TrainedForest,
} from '../utils/randomForest';
import { SectionHeading, SpeciesIcon } from './Icons';

interface ResultViewProps {
  result: CheckResultData;
  pond: Pond | null;
  forest: TrainedForest | null;
  onCheckAnother: () => void;
  onBackHome: () => void;
  t: Translations;
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy - r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy - r * Math.sin(toRad(endDeg));
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/**
 * Maps current NH3 piecewise linearly against species limits onto [0..1]
 * so the gauge needle sits directly inside the matching arc zone:
 * 0..watch -> [0..0.333], watch..danger -> [0.333..0.667], danger..danger*1.6 -> [0.667..1.0].
 */
function nh3ToGaugeFraction(nh3: number, watch: number, danger: number): number {
  if (nh3 <= 0) return 0;
  if (nh3 <= watch) {
    return (nh3 / watch) * (1 / 3);
  }
  if (nh3 <= danger) {
    return 1 / 3 + ((nh3 - watch) / Math.max(0.0001, danger - watch)) * (1 / 3);
  }
  const top = danger * 1.6;
  const extra = Math.min(1, (nh3 - danger) / Math.max(0.0001, top - danger));
  return 2 / 3 + extra * (1 / 3);
}

export function ResultView({
  result,
  pond,
  forest,
  onCheckAnother,
  onBackHome,
  t,
}: ResultViewProps) {
  const prediction = predictWithForest(forest, {
    nh3: result.nh3,
    tan: result.tan,
    ph: result.ph,
    temp: result.temp,
    trend: result.trend,
    species: result.species,
  });

  const limits = getSpeciesLimits(result.species);
  const status: PondStatus = prediction.status;
  const confidencePct = Math.round(prediction.confidence * 100);
  const projectedNh3 = Math.max(0, result.nh3 + result.trend);

  const heroTintMap: Record<PondStatus, string> = {
    safe: 'border-[#2ee6a6]/45 shadow-[0_0_28px_rgba(46,230,166,0.2)]',
    watch: 'border-[#ffb84d]/45 shadow-[0_0_28px_rgba(255,184,77,0.2)]',
    danger: 'border-[#ff5d5d]/55 shadow-[0_0_28px_rgba(255,93,93,0.28)]',
  };

  const riskColorMap: Record<PondStatus, string> = {
    safe: 'text-[#6ef2c4]',
    watch: 'text-[#ffd07b]',
    danger: 'text-[#ff9494]',
  };

  const chipTintMap: Record<PondStatus, string> = {
    safe: 'bg-[#2ee6a6]/16 text-[#6ef2c4] border-[#2ee6a6]/35',
    watch: 'bg-[#ffb84d]/16 text-[#ffd07b] border-[#ffb84d]/35',
    danger: 'bg-[#ff5d5d]/16 text-[#ff9494] border-[#ff5d5d]/40',
  };

  // Half-circle gauge geometry
  const cx = 120;
  const cy = 114;
  const gaugeR = 86;
  const frac = nh3ToGaugeFraction(result.nh3, limits.watch, limits.danger);
  const needleDeg = 180 - frac * 180;
  const needleRad = (needleDeg * Math.PI) / 180;
  const needleTipX = cx + (gaugeR - 12) * Math.cos(needleRad);
  const needleTipY = cy - (gaugeR - 12) * Math.sin(needleRad);
  const baseLeftX = cx + 6 * Math.cos(needleRad + Math.PI / 2);
  const baseLeftY = cy - 6 * Math.sin(needleRad + Math.PI / 2);
  const baseRightX = cx + 6 * Math.cos(needleRad - Math.PI / 2);
  const baseRightY = cy - 6 * Math.sin(needleRad - Math.PI / 2);

  // 48-hour chart geometry + 6h forecast
  const chartW = 340;
  const chartH = 148;
  const padL = 38;
  const padR = 14;
  const padT = 12;
  const padB = 24;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const startTime = result.time - 48 * 3_600_000;
  const endTime = result.time + 6 * 3_600_000;
  const totalSpan = endTime - startTime;

  const history48h = (pond?.readings ?? [])
    .filter((r) => r.time >= startTime && r.time <= result.time)
    .sort((a, b) => a.time - b.time);

  // Ensure the submitted reading at result.time is always the final historical point
  const hasLatest =
    history48h.length > 0 &&
    Math.abs(history48h[history48h.length - 1].time - result.time) < 1000;
  const seriesPoints = hasLatest
    ? history48h
    : [
        ...history48h,
        {
          tan: result.tan,
          ph: result.ph,
          temp: result.temp,
          nh3: result.nh3,
          trend: result.trend,
          time: result.time,
        },
      ];

  const hasTrend = seriesPoints.length >= 2;
  const maxDataNh3 = hasTrend
    ? Math.max(...seriesPoints.map((p) => p.nh3), result.nh3, projectedNh3)
    : result.nh3;
  const maxY = Math.max(limits.danger * 1.5, maxDataNh3 * 1.15);

  const toX = (timeMs: number) =>
    padL + ((timeMs - startTime) / totalSpan) * plotW;
  const toY = (val: number) =>
    padT + plotH - (Math.min(maxY, Math.max(0, val)) / maxY) * plotH;

  const watchY = toY(limits.watch);
  const dangerY = toY(limits.danger);
  const bottomY = padT + plotH;

  const plottedPts = seriesPoints.map((p) => [toX(p.time), toY(p.nh3)] as const);
  const historyPath = plottedPts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');

  const nowX = toX(result.time);
  const nowY = toY(result.nh3);
  const forecastX = toX(endTime);
  const forecastY = toY(projectedNh3);

  const strokeColor =
    status === 'danger' ? '#ff5d5d' : status === 'watch' ? '#ffb84d' : '#2ee6a6';

  const limitLineText = t.result.limitLine
    .replace('{x}', result.nh3.toFixed(3))
    .replace('{y}', limits.danger.toFixed(2));
  const confidenceText = t.result.confidenceChip.replace('{n}', String(confidencePct));
  const forecastText = t.result.forecastChip.replace('{z}', projectedNh3.toFixed(3));

  return (
    <section className="stagger-children space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-[#19d3da]/18 border border-[#19d3da]/35 text-[#4fd8e8] flex items-center justify-center shrink-0">
          <SpeciesIcon species={result.species} className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <SectionHeading title={t.result.title} />
          <p className="text-xs text-[#cfeaf0] truncate mt-0.5">
            {result.pondName} · {t.species[result.species]}
          </p>
        </div>
      </div>

      {/* Hero card tinted by status with half-circle gauge */}
      <div
        className={`glass-card p-5 flex flex-col items-center text-center ${heroTintMap[status]}`}
      >
        {/* Half-circle gauge */}
        <svg
          viewBox="0 0 240 132"
          className="w-60 h-32 overflow-visible"
          role="img"
          aria-label={limitLineText}
        >
          <defs>
            <filter id="needleShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#031a2b" floodOpacity="0.65" />
            </filter>
          </defs>

          {/* Safe (#2ee6a6), Watch (#ffb84d), Danger (#ff5d5d) arcs */}
          <path
            d={describeArc(cx, cy, gaugeR, 180, 122)}
            fill="none"
            stroke="#2ee6a6"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d={describeArc(cx, cy, gaugeR, 118, 62)}
            fill="none"
            stroke="#ffb84d"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d={describeArc(cx, cy, gaugeR, 58, 0)}
            fill="none"
            stroke="#ff5d5d"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Species limit labels along gauge */}
          <text
            x={cx - gaugeR - 4}
            y={cy + 14}
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#cfeaf0"
          >
            0
          </text>
          <text
            x={cx - 48}
            y={cy - 90}
            textAnchor="end"
            fontSize="9.5"
            fontWeight="700"
            fill="#ffd07b"
          >
            {limits.watch.toFixed(2)}
          </text>
          <text
            x={cx + 48}
            y={cy - 90}
            textAnchor="start"
            fontSize="9.5"
            fontWeight="700"
            fill="#ff9494"
          >
            {limits.danger.toFixed(2)}
          </text>

          {/* White needle */}
          <g filter="url(#needleShadow)">
            <polygon
              points={`${needleTipX.toFixed(1)},${needleTipY.toFixed(1)} ${baseLeftX.toFixed(1)},${baseLeftY.toFixed(1)} ${baseRightX.toFixed(1)},${baseRightY.toFixed(1)}`}
              fill="#ffffff"
              stroke="#031a2b"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle
              cx={cx}
              cy={cy}
              r="8.5"
              fill="#ffffff"
              stroke="#031a2b"
              strokeWidth="2"
            />
          </g>
        </svg>

        {/* Risk word at 34px weight 800 */}
        <div
          className={`font-display text-[34px] leading-none font-extrabold tracking-tight mt-1 ${riskColorMap[status]}`}
        >
          {t.status[status]}
        </div>

        {/* Toxic NH3 X mg/L, limit Y */}
        <p className="mt-2 text-sm font-semibold tabular-nums text-[#f2fbfd]">
          {limitLineText}
        </p>

        {/* Two chips: Confidence N% & In 6 h about Z mg/L */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold tabular-nums ${chipTintMap[status]}`}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{confidenceText}</span>
          </span>
          <span className="glass-subcard inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[#f2fbfd] text-xs font-bold tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#4fd8e8] shrink-0" aria-hidden="true" />
            <span>{forecastText}</span>
          </span>
        </div>
      </div>

      {/* Four tiles: NH3, total ammonia, pH, temperature */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-card p-4">
          <div className="text-xs font-medium text-[#cfeaf0]">
            {t.result.nh3Label}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="font-display text-[28px] leading-none font-extrabold tabular-nums text-[#f2fbfd]">
              {result.nh3.toFixed(3)}
            </span>
            <span className="text-xs font-semibold text-[#cfeaf0]">
              mg/L
            </span>
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="text-xs font-medium text-[#cfeaf0]">
            {t.result.totalAmmoniaLabel}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="font-display text-[28px] leading-none font-extrabold tabular-nums text-[#f2fbfd]">
              {result.tan.toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-[#cfeaf0]">
              mg/L
            </span>
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="text-xs font-medium text-[#cfeaf0]">
            {t.result.phLabel}
          </div>
          <div className="mt-1.5">
            <span className="font-display text-[28px] leading-none font-extrabold tabular-nums text-[#f2fbfd]">
              {result.ph.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="text-xs font-medium text-[#cfeaf0]">
            {t.result.tempLabel}
          </div>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="font-display text-[28px] leading-none font-extrabold tabular-nums text-[#f2fbfd]">
              {result.temp.toFixed(1)}
            </span>
            <span className="text-xs font-semibold text-[#cfeaf0]">
              °C
            </span>
          </div>
        </div>
      </div>

      {/* 48-hour NH3 chart (SVG) */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h3 className="font-display text-sm font-bold text-[#f2fbfd]">
            {t.result.chartTitle}
          </h3>
          <span className="text-[11px] font-semibold tabular-nums text-[#cfeaf0]">
            mg/L
          </span>
        </div>

        <div className="relative glass-subcard rounded-2xl p-2.5">
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className="w-full h-40 overflow-visible"
            role="img"
            aria-label={t.result.chartTitle}
          >
            {/* Danger band */}
            <rect
              x={padL}
              y={padT}
              width={plotW}
              height={Math.max(0, dangerY - padT)}
              fill="#ff5d5d"
              fillOpacity="0.16"
            />
            {/* Watch band */}
            <rect
              x={padL}
              y={dangerY}
              width={plotW}
              height={Math.max(0, watchY - dangerY)}
              fill="#ffb84d"
              fillOpacity="0.16"
            />
            {/* Safe band */}
            <rect
              x={padL}
              y={watchY}
              width={plotW}
              height={Math.max(0, bottomY - watchY)}
              fill="#2ee6a6"
              fillOpacity="0.16"
            />

            {/* Threshold lines & Y labels */}
            <line
              x1={padL}
              y1={dangerY}
              x2={padL + plotW}
              y2={dangerY}
              stroke="#ff5d5d"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x={padL - 4}
              y={dangerY + 3}
              textAnchor="end"
              fontSize="9"
              fontWeight="700"
              fill="#ff9494"
            >
              {limits.danger.toFixed(2)}
            </text>

            <line
              x1={padL}
              y1={watchY}
              x2={padL + plotW}
              y2={watchY}
              stroke="#ffb84d"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x={padL - 4}
              y={watchY + 3}
              textAnchor="end"
              fontSize="9"
              fontWeight="700"
              fill="#ffd07b"
            >
              {limits.watch.toFixed(2)}
            </text>

            <text
              x={padL - 4}
              y={bottomY}
              textAnchor="end"
              fontSize="9"
              fill="#cfeaf0"
            >
              0
            </text>

            {hasTrend ? (
              <>
                <path
                  d={historyPath}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1={nowX}
                  y1={nowY}
                  x2={forecastX}
                  y2={forecastY}
                  stroke={strokeColor}
                  strokeWidth="2.4"
                  strokeDasharray="5 4"
                  strokeLinecap="round"
                />
                <circle cx={nowX} cy={nowY} r="4.2" fill={strokeColor} />
                <circle
                  cx={forecastX}
                  cy={forecastY}
                  r="4.2"
                  fill="#031a2b"
                  stroke={strokeColor}
                  strokeWidth="2.4"
                />
              </>
            ) : (
              <>
                <circle cx={nowX} cy={nowY} r="4.8" fill={strokeColor} />
                <text
                  x={nowX}
                  y={nowY > padT + 18 ? nowY - 9 : nowY + 16}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill={strokeColor}
                >
                  {result.nh3.toFixed(3)}
                </text>
              </>
            )}

            {/* X-axis labels */}
            <text x={padL} y={chartH - 5} textAnchor="start" fontSize="9.5" fill="#cfeaf0">
              -48h
            </text>
            <text
              x={nowX}
              y={chartH - 5}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#4fd8e8"
            >
              {t.result.nowLabel}
            </text>
            {hasTrend && (
              <text
                x={forecastX}
                y={chartH - 5}
                textAnchor="end"
                fontSize="9.5"
                fontWeight="700"
                fill="#cfeaf0"
              >
                {t.result.forecast6hLabel}
              </text>
            )}
          </svg>

          {!hasTrend && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 pb-4">
              <span className="max-w-[185px] rounded-xl bg-[#031a2b]/88 px-3 py-1.5 text-center text-xs font-semibold text-[#f2fbfd] border border-white/22">
                {t.result.addOneMore}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={onCheckAnother}
          className="glass-card h-[56px] min-h-[56px] rounded-[18px] text-[#f2fbfd] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:border-white/35 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.result.checkAnother}</span>
        </button>

        <button
          type="button"
          onClick={onBackHome}
          className="btn-primary-aqua h-[56px] min-h-[56px] text-sm inline-flex items-center justify-center transition-transform duration-150 active:scale-[0.97] cursor-pointer"
        >
          {t.result.backHome}
        </button>
      </div>
    </section>
  );
}
