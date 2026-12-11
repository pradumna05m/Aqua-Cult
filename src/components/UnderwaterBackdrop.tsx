import React, { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from '../types';

interface UnderwaterBackdropProps {
  theme: ThemeMode;
}

const BUBBLE_SPECS = [
  { left: '6%', size: 8, duration: '12s', delay: '0s' },
  { left: '14%', size: 13, duration: '15.5s', delay: '-4s' },
  { left: '22%', size: 6, duration: '10.5s', delay: '-7s' },
  { left: '31%', size: 11, duration: '14s', delay: '-2.5s' },
  { left: '39%', size: 7, duration: '11.5s', delay: '-9s' },
  { left: '47%', size: 15, duration: '16.5s', delay: '-5.5s' },
  { left: '56%', size: 9, duration: '13s', delay: '-1.5s' },
  { left: '64%', size: 6, duration: '9.8s', delay: '-6s' },
  { left: '72%', size: 12, duration: '15s', delay: '-8.5s' },
  { left: '80%', size: 8, duration: '12.5s', delay: '-3.2s' },
  { left: '88%', size: 14, duration: '17s', delay: '-11s' },
  { left: '94%', size: 7, duration: '11s', delay: '-4.8s' },
] as const;

export function UnderwaterBackdrop({ theme }: UnderwaterBackdropProps) {
  const gradientRef = useRef<HTMLDivElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);
  const [depthMeters, setDepthMeters] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollDepth = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Shift a 200vh depth gradient up by up to 50% (compositor-only transform)
      if (gradientRef.current) {
        gradientRef.current.style.transform = `translate3d(0, ${(-ratio * 46).toFixed(2)}%, 0)`;
      }
      if (markerRef.current) {
        markerRef.current.style.transform = `translate3d(0, ${(ratio * 108).toFixed(1)}px, 0)`;
      }
      setDepthMeters(Math.round(ratio * 100) / 10);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollDepth);
      }
    };

    updateScrollDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <>
      {/* Fixed full-viewport underwater backdrop behind all content */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Scroll-driven depth gradient: #4fd8e8 -> #1190b5 -> #0a5a7a -> #031a2b */}
        <div
          ref={gradientRef}
          className="absolute inset-x-0 top-0 h-[200vh] will-change-transform"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, #1b6d85 0%, #0d4b66 26%, #073149 58%, #031a2b 84%, #02101c 100%)'
              : 'linear-gradient(180deg, #4fd8e8 0%, #1190b5 26%, #0a5a7a 58%, #053550 82%, #031a2b 100%)',
          }}
        />

        {/* Soft caustic shimmer from slowly orbiting radial gradients */}
        <div
          className="animate-caustic-a absolute -top-24 -left-16 w-[130vw] h-[58vh] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 46% 36% at 32% 38%, rgba(255,255,255,0.22) 0%, rgba(79,216,232,0.08) 45%, transparent 72%)',
          }}
        />
        <div
          className="animate-caustic-b absolute top-[12vh] -right-20 w-[120vw] h-[55vh] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 42% 34% at 68% 42%, rgba(25,211,218,0.2) 0%, rgba(255,255,255,0.07) 44%, transparent 72%)',
          }}
        />

        {/* Swaying diagonal surface light rays (white at 8% opacity) */}
        <div
          className="animate-ray-sway absolute -top-16 left-[8%] w-24 h-[85vh] origin-top will-change-transform"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 55%, transparent 100%)',
          }}
        />
        <div
          className="animate-ray-sway absolute -top-20 left-[38%] w-36 h-[90vh] origin-top will-change-transform"
          style={{
            animationDelay: '-3.8s',
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.025) 60%, transparent 100%)',
          }}
        />
        <div
          className="animate-ray-sway absolute -top-12 left-[68%] w-28 h-[82vh] origin-top will-change-transform"
          style={{
            animationDelay: '-6.5s',
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.025) 55%, transparent 100%)',
          }}
        />

        {/* Background swimming fish & shrimp (30–40% opacity, strictly behind content) */}
        <div
          className="animate-swim-right absolute top-[22%] left-0 opacity-[0.34] will-change-transform"
          style={{ animationDelay: '-6s' }}
        >
          <svg width="74" height="36" viewBox="0 0 74 36" fill="none">
            <path
              d="M18 18C27 7 45 5 60 13C65 15.6 69 18 69 18C69 18 65 20.4 60 23C45 31 27 29 18 18Z"
              fill="#d9f1f5"
            />
            <path d="M19 18L5 8C7.5 14 7.5 22 5 28L19 18Z" fill="#a8e6f0" />
            <circle cx="55" cy="16" r="2.1" fill="#031a2b" />
          </svg>
        </div>

        <div
          className="animate-swim-left absolute top-[48%] left-0 opacity-[0.32] will-change-transform"
          style={{ animationDelay: '-17s', animationDuration: '38s' }}
        >
          <svg width="62" height="32" viewBox="0 0 62 32" fill="none">
            <path
              d="M42 10C34 4 21 5 15 13C11 19 13 27 22 28C28 29 34 27 38 24"
              stroke="#ffd4c4"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <path d="M38 24L48 29L49 21L41 20Z" fill="#ffd4c4" />
            <path
              d="M44 9C51 6 57 6 60 9M45 12C51 12 56 14 59 19"
              stroke="#ffd4c4"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="40" cy="10" r="1.7" fill="#031a2b" />
          </svg>
        </div>

        <div
          className="animate-swim-right absolute top-[72%] left-0 opacity-[0.35] will-change-transform"
          style={{ animationDelay: '-21s', animationDuration: '32s' }}
        >
          <svg width="56" height="28" viewBox="0 0 56 28" fill="none">
            <path
              d="M14 14C21 5 35 4 46 10C50 12.2 53 14 53 14C53 14 50 15.8 46 18C35 24 21 23 14 14Z"
              fill="#b8eff7"
            />
            <path d="M15 14L4 6C6 11 6 17 4 22L15 14Z" fill="#88dfed" />
            <circle cx="42" cy="12.5" r="1.6" fill="#031a2b" />
          </svg>
        </div>

        {/* 12 rising bubbles at different speeds */}
        {BUBBLE_SPECS.map((b, i) => (
          <span
            key={i}
            className="animate-deep-bubble absolute -bottom-10 rounded-full border border-white/45 bg-white/15 will-change-transform"
            style={{
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              animationDuration: b.duration,
              animationDelay: b.delay,
            }}
          />
        ))}

        {/* Fixed seabed strip at bottom of viewport (behind bottom nav) */}
        <svg
          viewBox="0 0 1200 170"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-32 sm:h-36"
        >
          <defs>
            <linearGradient id="seabedSandBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#164b5f" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#051c2c" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="seabedSandFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c49f68" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#5c4c3a" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#031826" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Back ocean floor ridge */}
          <path
            d="M0 118 C 180 92 340 132 540 106 C 740 80 960 128 1200 98 L 1200 170 L 0 170 Z"
            fill="url(#seabedSandBack)"
          />

          {/* Swaying seaweed clusters (purple + teal) */}
          <g className="animate-seaweed">
            <path
              d="M92 145 C 82 112 104 82 90 48 C 102 68 106 105 98 145 Z"
              fill="#19d3da"
              fillOpacity="0.34"
            />
            <path
              d="M110 148 C 122 114 100 84 116 56 C 122 86 124 114 116 148 Z"
              fill="#2ee6a6"
              fillOpacity="0.30"
            />
          </g>

          <g className="animate-seaweed" style={{ animationDelay: '-2.1s' }}>
            <path
              d="M1040 148 C 1028 112 1052 78 1038 42 C 1052 66 1056 106 1046 148 Z"
              fill="#2ee6a6"
              fillOpacity="0.32"
            />
            <path
              d="M1062 150 C 1076 118 1052 90 1068 60 C 1074 90 1076 118 1068 150 Z"
              fill="#19d3da"
              fillOpacity="0.30"
            />
          </g>

          <g className="animate-seaweed" style={{ animationDelay: '-3.7s' }}>
            <path
              d="M578 152 C 570 124 588 102 576 74 C 588 94 590 122 584 152 Z"
              fill="#2ee6a6"
              fillOpacity="0.24"
            />
          </g>

          {/* Coral branches in coral (#ff7a59) and purple (#a855f7 / #c084fc) tones */}
          <path
            d="M180 148 V 114 M180 132 L 164 116 M180 124 L 196 108 M164 116 L 158 104 M196 108 L 204 98"
            stroke="#ff7a59"
            strokeOpacity="0.58"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M226 150 V 124 M226 136 L 214 122 M226 130 L 238 118"
            stroke="#c084fc"
            strokeOpacity="0.52"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M936 148 V 116 M936 132 L 920 116 M936 124 L 952 108 M952 108 L 960 98"
            stroke="#a855f7"
            strokeOpacity="0.54"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M982 152 V 124 M982 136 L 968 122 M982 132 L 996 118"
            stroke="#ff7a59"
            strokeOpacity="0.55"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Foreground sand layer */}
          <path
            d="M0 136 C 210 118 410 154 640 134 C 860 114 1030 148 1200 130 L 1200 170 L 0 170 Z"
            fill="url(#seabedSandFront)"
          />
        </svg>
      </div>

      {/* Right-edge scroll depth gauge (0 m to 10 m) */}
      <div
        className="pointer-events-none fixed right-1.5 sm:right-2.5 top-1/2 -translate-y-1/2 z-20 flex flex-col items-end gap-1 select-none"
        aria-hidden="true"
      >
        <span className="text-[9px] font-bold tabular-nums text-white/85 drop-shadow-[0_1px_2px_rgba(3,26,43,0.8)]">
          0m
        </span>
        <div className="relative w-1.5 h-[116px] rounded-full bg-white/15 border border-white/25 overflow-visible">
          <div
            ref={markerRef}
            className="absolute -left-[5px] top-0 flex items-center will-change-transform"
          >
            <span className="w-3.5 h-3.5 rounded-full bg-[#19d3da] border-2 border-[#031a2b] shadow-[0_0_8px_rgba(25,211,218,0.85)]" />
          </div>
        </div>
        <span className="text-[9px] font-bold tabular-nums text-white/75 drop-shadow-[0_1px_2px_rgba(3,26,43,0.8)]">
          10m
        </span>
        <span className="mt-0.5 px-1.5 py-0.5 rounded-full bg-[#031a2b]/75 border border-white/20 text-[9px] font-extrabold tabular-nums text-[#4fd8e8]">
          {depthMeters.toFixed(1)}m
        </span>
      </div>
    </>
  );
}
