import React, { useId } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleDashed,
  ShieldAlert,
} from 'lucide-react';
import type { PondStatus, Species } from '../types';

export type VisualPondStatus = PondStatus | 'nodata';

export function AquaCultLogo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logoAqua" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19d3da" />
          <stop offset="100%" stopColor="#1b8fd6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#logoAqua)" />
      <path
        d="M20 7.5C20 7.5 11.5 17.2 11.5 23.2C11.5 27.9 15.3 31.5 20 31.5C24.7 31.5 28.5 27.9 28.5 23.2C28.5 17.2 20 7.5 20 7.5Z"
        fill="#ffffff"
        fillOpacity="0.96"
      />
      <path
        d="M14.2 24.4C15.8 22.9 17.8 22.9 20 24.4C22.2 25.9 24.2 25.9 25.8 24.4"
        stroke="#031a2b"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M15.6 27.8C17 26.8 18.5 26.8 20 27.8C21.5 28.8 23 28.8 24.4 27.8"
        stroke="#0a5a7a"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionHeading({
  title,
  rightSlot,
}: {
  title: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0 drop-shadow-[0_1px_4px_rgba(3,26,43,0.45)]">
        <span
          className="w-1.5 h-5 rounded-full bg-[linear-gradient(180deg,#19d3da_0%,#1b8fd6_100%)] shadow-[0_0_10px_rgba(25,211,218,0.55)] shrink-0"
          aria-hidden="true"
        />
        <h2 className="font-display text-[18px] leading-snug font-extrabold tracking-tight text-[#f2fbfd] truncate">
          {title}
        </h2>
      </div>
      {rightSlot}
    </div>
  );
}

export function PondEmptyScene({ className = 'w-56 h-36' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 148"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="12" y="14" width="216" height="120" rx="28" fill="#19d3da" fillOpacity="0.12" stroke="#ffffff" strokeOpacity="0.18" />

      <circle cx="52" cy="40" r="4" fill="#4fd8e8" fillOpacity="0.55" />
      <circle cx="62" cy="28" r="2.5" fill="#4fd8e8" fillOpacity="0.4" />
      <circle cx="176" cy="36" r="4.5" fill="#ff8a65" fillOpacity="0.55" />
      <circle cx="188" cy="48" r="2.5" fill="#4fd8e8" fillOpacity="0.45" />

      {/* Bright Aqua Fish */}
      <g transform="translate(38, 38)">
        <path
          d="M18 20C28 7 48 4 64 13C70 16.5 74 20 74 20C74 20 70 23.5 64 27C48 36 28 33 18 20Z"
          fill="#19d3da"
        />
        <path d="M19 20L4 10C6 16 6 24 4 30L19 20Z" fill="#4fd8e8" />
        <path d="M42 9C46 4 54 4 57 9" fill="#4fd8e8" />
        <path
          d="M36 16C39 18 39 22 36 24"
          stroke="#ffffff"
          strokeOpacity="0.75"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="60" cy="18" r="2.5" fill="#ffffff" />
        <circle cx="60.8" cy="18" r="1.2" fill="#031a2b" />
      </g>

      {/* Coral Shrimp */}
      <g transform="translate(132, 46)">
        <path
          d="M46 14C38 6 22 6 14 16C8 24 10 36 22 40C28 42 35 41 40 38"
          stroke="#ff8a65"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path d="M40 38L52 46L54 36L43 34Z" fill="#ff8a65" />
        <path
          d="M24 14L27 21M16 20L22 24M14 29L21 30"
          stroke="#ffffff"
          strokeOpacity="0.7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M48 13C56 8 64 7 70 10M49 16C57 15 65 18 70 24"
          stroke="#ff8a65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="44" cy="14" r="2.2" fill="#031a2b" />
      </g>

      {/* Layered waves */}
      <path
        d="M12 96C44 84 74 108 108 96C142 84 176 108 228 92V116C228 125.941 219.941 134 210 134H30C20.0589 134 12 125.941 12 116V96Z"
        fill="#4fd8e8"
        fillOpacity="0.24"
      />
      <path
        d="M12 108C48 96 86 118 122 106C158 94 192 116 228 104V116C228 125.941 219.941 134 210 134H30C20.0589 134 12 125.941 12 116V108Z"
        fill="#1b8fd6"
        fillOpacity="0.32"
      />
    </svg>
  );
}

export function FishIllustration({ className = 'w-16 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="62" cy="14" r="3" fill="#4fd8e8" fillOpacity="0.45" />
      <circle cx="72" cy="8" r="2" fill="#4fd8e8" fillOpacity="0.35" />
      <path
        d="M22 29C33 13 56 10 74 21C80 24.5 84 29 84 29C84 29 80 33.5 74 37C56 48 33 45 22 29Z"
        fill="#19d3da"
      />
      <path d="M23 29L6 16C9 24 9 34 6 42L23 29Z" fill="#4fd8e8" />
      <path d="M46 14C51 7 60 7 64 14" fill="#4fd8e8" />
      <path
        d="M42 23C46 26 46 32 42 35"
        stroke="#ffffff"
        strokeOpacity="0.8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="68" cy="26" r="3" fill="#ffffff" />
      <circle cx="69" cy="26" r="1.4" fill="#031a2b" />
    </svg>
  );
}

export function ShrimpIllustration({ className = 'w-16 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="22" cy="13" r="3" fill="#ff8a65" fillOpacity="0.45" />
      <circle cx="14" cy="21" r="2" fill="#4fd8e8" fillOpacity="0.45" />
      <path
        d="M58 17C49 9 31 9 23 20C17 28 19 41 31 45C38 47 45 46 51 43"
        stroke="#ff8a65"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path d="M51 43L64 51L66 40L54 38Z" fill="#ff8a65" />
      <path
        d="M34 17L37 25M25 24L32 28M23 33L31 35"
        stroke="#ffffff"
        strokeOpacity="0.75"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60 16C69 11 77 10 83 13M61 19C70 18 78 21 83 28"
        stroke="#ff8a65"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="56" cy="17" r="2.4" fill="#031a2b" />
    </svg>
  );
}

export function OnboardingSlideArt({ slide }: { slide: 0 | 1 | 2 | 3 | 4 }) {
  if (slide === 0) {
    return <PondEmptyScene className="w-60 h-36" />;
  }

  if (slide === 1) {
    return (
      <svg
        viewBox="0 0 240 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-60 h-36"
        aria-hidden="true"
      >
        <rect x="12" y="14" width="216" height="120" rx="28" fill="#19d3da" fillOpacity="0.12" stroke="#ffffff" strokeOpacity="0.18" />
        <path
          d="M84 36C84 36 58 66 58 84C58 98.3594 69.6406 110 84 110C98.3594 110 110 98.3594 110 84C110 66 84 36 84 36Z"
          fill="#19d3da"
        />
        <path
          d="M72 86C76 81 80 81 84 86C88 91 92 91 96 86"
          stroke="#031a2b"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect x="126" y="42" width="76" height="18" rx="9" fill="#2ee6a6" fillOpacity="0.22" />
        <rect x="126" y="42" width="46" height="18" rx="9" fill="#2ee6a6" />
        <rect x="126" y="68" width="76" height="18" rx="9" fill="#19d3da" fillOpacity="0.22" />
        <rect x="126" y="68" width="60" height="18" rx="9" fill="#19d3da" />
        <rect x="126" y="94" width="76" height="18" rx="9" fill="#ffb84d" fillOpacity="0.22" />
        <rect x="126" y="94" width="38" height="18" rx="9" fill="#ffb84d" />
      </svg>
    );
  }

  if (slide === 2) {
    return (
      <svg
        viewBox="0 0 240 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-60 h-36"
        aria-hidden="true"
      >
        <rect x="12" y="14" width="216" height="120" rx="28" fill="#19d3da" fillOpacity="0.12" stroke="#ffffff" strokeOpacity="0.18" />
        <rect x="44" y="52" width="34" height="54" rx="8" fill="#19d3da" />
        <rect x="52" y="40" width="18" height="14" rx="4" fill="#4fd8e8" />
        <circle cx="61" cy="79" r="8" fill="#ffffff" fillOpacity="0.92" />
        <rect x="98" y="42" width="24" height="64" rx="6" fill="#f2fbfd" stroke="#19d3da" strokeOpacity="0.4" strokeWidth="2" />
        <rect x="103" y="48" width="14" height="12" rx="3" fill="#2ee6a6" />
        <rect x="103" y="64" width="14" height="12" rx="3" fill="#ffb84d" />
        <rect x="103" y="80" width="14" height="12" rx="3" fill="#ff5d5d" />
        <rect x="144" y="34" width="50" height="80" rx="12" fill="#031a2b" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="150" y="42" width="38" height="58" rx="6" fill="#19d3da" fillOpacity="0.35" />
        <circle cx="169" cy="107" r="3" fill="#ffffff" fillOpacity="0.8" />
      </svg>
    );
  }

  if (slide === 3) {
    return (
      <svg
        viewBox="0 0 240 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-60 h-36"
        aria-hidden="true"
      >
        <rect x="12" y="14" width="216" height="120" rx="28" fill="#19d3da" fillOpacity="0.12" stroke="#ffffff" strokeOpacity="0.18" />
        <path
          d="M120 32C102.3 32 88 46.3 88 64C88 86 120 116 120 116C120 116 152 86 152 64C152 46.3 137.7 32 120 32Z"
          fill="#19d3da"
        />
        <circle cx="120" cy="63" r="12" fill="#ffffff" />
        <circle cx="62" cy="52" r="12" fill="#ffb84d" fillOpacity="0.88" />
        <circle cx="178" cy="84" r="14" fill="#2ee6a6" fillOpacity="0.45" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 148"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-60 h-36"
      aria-hidden="true"
    >
      <rect x="12" y="14" width="216" height="120" rx="28" fill="#2ee6a6" fillOpacity="0.14" stroke="#2ee6a6" strokeOpacity="0.28" />
      <circle cx="120" cy="74" r="38" fill="#2ee6a6" />
      <path
        d="M104 75L115 86L138 61"
        stroke="#031a2b"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="66" cy="50" r="5" fill="#4fd8e8" fillOpacity="0.55" />
      <circle cx="176" cy="48" r="4" fill="#ff8a65" fillOpacity="0.65" />
      <circle cx="168" cy="102" r="6" fill="#2ee6a6" fillOpacity="0.4" />
    </svg>
  );
}

export function SpeciesIcon({
  species,
  className = 'w-6 h-6',
}: {
  species: Species;
  className?: string;
}) {
  if (species === 'shrimp') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M17.5 7.5C15.5 5 11.5 4.5 8.5 6.5C5.5 8.5 4.8 12.5 6.8 15.5C8 17.2 10.2 18 12.5 17.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M17.5 7.5C19 8 20.5 7 21 5.5M17.5 7.5C19.5 9 20.5 11 20 13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12.5 17.8L15 20L16.5 17.5L13.5 16.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 9.5L12.5 11M7.5 12.5L10.8 13.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="15.8" cy="8.2" r="1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 12C5.5 7.8 10 6 14.5 7.2C17.2 8 19.3 10 21 12C19.3 14 17.2 16 14.5 16.8C10 18 5.5 16.2 3 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M3 12L1 8.5M3 12L1 15.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.2" cy="11.3" r="1.1" fill="currentColor" />
      <path
        d="M11.5 9.5C10.5 11 10.5 13 11.5 14.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StatusPill({
  status,
  label,
}: {
  status: VisualPondStatus;
  label: string;
}) {
  const styles: Record<VisualPondStatus, string> = {
    safe: 'bg-[#2ee6a6]/16 text-[#6ef2c4] border border-[#2ee6a6]/35 shadow-[0_0_14px_rgba(46,230,166,0.18)]',
    watch: 'bg-[#ffb84d]/16 text-[#ffd07b] border border-[#ffb84d]/35 shadow-[0_0_14px_rgba(255,184,77,0.18)]',
    danger: 'bg-[#ff5d5d]/16 text-[#ff9494] border border-[#ff5d5d]/40 shadow-[0_0_16px_rgba(255,93,93,0.24)]',
    nodata: 'bg-white/12 text-[#cfeaf0] border border-white/20',
  };

  const Icon =
    status === 'safe'
      ? CheckCircle2
      : status === 'watch'
      ? AlertTriangle
      : status === 'danger'
      ? ShieldAlert
      : CircleDashed;

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 ${styles[status]}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function TrendSparkline({
  values,
  status,
  width = 64,
  height = 32,
}: {
  values: number[];
  status: VisualPondStatus;
  width?: number;
  height?: number;
}) {
  const gradId = useId();
  const colorMap: Record<VisualPondStatus, string> = {
    safe: '#2ee6a6',
    watch: '#ffb84d',
    danger: '#ff5d5d',
    nodata: '#94a3b8',
  };
  const stroke = colorMap[status];

  if (values.length < 2) {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <line
          x1={2}
          y1={height / 2}
          x2={width - 2}
          y2={height / 2}
          stroke={stroke}
          strokeOpacity={0.5}
          strokeWidth="1.75"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  const recent = values.slice(-24);
  const min = Math.min(...recent);
  const max = Math.max(...recent);
  const range = Math.max(max - min, 0.005);
  const padX = 2;
  const padY = 4;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const points = recent.map((v, i) => {
    const x = padX + (i / (recent.length - 1)) * plotW;
    const y = padY + plotH - ((v - min) / range) * plotH;
    return [x, y] as const;
  });

  const linePath = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1][0].toFixed(1)} ${height} L ${points[0][0].toFixed(1)} ${height} Z`;
  const last = points[points.length - 1];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.42" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last[0]} cy={last[1]} r="2.8" fill={stroke} />
    </svg>
  );
}
