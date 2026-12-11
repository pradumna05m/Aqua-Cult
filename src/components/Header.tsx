import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { Language, ThemeMode } from '../types';
import type { Translations } from '../i18n';
import { AquaCultLogo } from './Icons';

interface HeaderProps {
  farmerName: string;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  counts: {
    danger: number;
    watch: number;
    safe: number;
  };
  heroImageDataUrl?: string;
  overlapHero?: boolean;
  minimal?: boolean;
  t: Translations;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'kn', label: 'ಕನ್ನ' },
];

function getTimeOfDayGreeting(t: Translations, hasName: boolean): string {
  const hour = new Date().getHours();
  if (hour < 12) {
    return hasName ? t.header.morningGreeting : t.header.morningGreetingOnly;
  }
  if (hour < 17) {
    return hasName ? t.header.afternoonGreeting : t.header.afternoonGreetingOnly;
  }
  return hasName ? t.header.eveningGreeting : t.header.eveningGreetingOnly;
}

export function Header({
  farmerName,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  counts,
  heroImageDataUrl,
  overlapHero = false,
  minimal = false,
  t,
}: HeaderProps) {
  const [fishOneDart, setFishOneDart] = useState(0);
  const [fishTwoDart, setFishTwoDart] = useState(0);
  const [shrimpDart, setShrimpDart] = useState(0);

  const actionCount = counts.danger + counts.watch;
  const firstName = farmerName.trim().split(/\s+/)[0] ?? '';
  const greetingText = firstName
    ? getTimeOfDayGreeting(t, true).replace('{name}', firstName)
    : getTimeOfDayGreeting(t, false);
  const summaryText =
    actionCount === 0
      ? t.header.allSafe
      : actionCount === 1
      ? t.header.actionNeededOne
      : t.header.actionNeededMany.replace('{n}', String(actionCount));

  // Shining waterline tint: red if any pond is Danger, amber if any pond is Watch
  const waterLineColor =
    !minimal && counts.danger > 0
      ? '#ff5d5d'
      : !minimal && counts.watch > 0
      ? '#ffb84d'
      : '#a8f6ff';

  const underwaterTint =
    !minimal && counts.danger > 0
      ? 'rgba(255, 93, 93, 0.16)'
      : !minimal && counts.watch > 0
      ? 'rgba(255, 184, 77, 0.16)'
      : 'rgba(25, 211, 218, 0.10)';

  return (
    <header
      className={`relative overflow-hidden text-white rounded-b-[28px] shadow-[0_14px_34px_rgba(3,26,43,0.38)] border-b border-white/22 ${
        minimal ? 'pb-12' : overlapHero ? 'pb-44 sm:pb-48' : 'pb-10'
      }`}
    >
      {/* Background: either uploaded custom hero image with dark contrast overlay OR interactive pond cross-section SVG */}
      {heroImageDataUrl && !minimal ? (
        <div className="absolute inset-0">
          <img
            src={heroImageDataUrl}
            alt=""
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#031a2b]/72 via-[#031a2b]/54 to-[#031a2b]/86"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-14 h-0.5"
            style={{
              backgroundColor: waterLineColor,
              boxShadow: `0 0 12px ${waterLineColor}`,
            }}
            aria-hidden="true"
          />
        </div>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background: minimal
              ? 'linear-gradient(155deg, rgba(11,58,74,0.88) 0%, rgba(17,144,181,0.78) 100%)'
              : 'linear-gradient(180deg, #106082 0%, #1c8fb4 38%, #106e90 56%, #05334e 100%)',
          }}
        >
          {!minimal && (
            <svg
              viewBox="0 0 800 320"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0d5372" />
                  <stop offset="60%" stopColor="#2ca6c9" />
                  <stop offset="100%" stopColor="#6be0ec" />
                </linearGradient>
                <linearGradient id="heroWater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#19b8d4" stopOpacity="0.9" />
                  <stop offset="48%" stopColor="#0b6789" stopOpacity="0.94" />
                  <stop offset="100%" stopColor="#031a2b" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="sunGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff3b0" />
                  <stop offset="100%" stopColor="#ffb84d" />
                </linearGradient>
              </defs>

              {/* Sky backdrop above waterline (y: 0..176) */}
              <rect x="0" y="0" width="800" height="176" fill="url(#heroSky)" />

              {/* Sun with soft halo */}
              <circle cx="678" cy="54" r="34" fill="#fff7cc" fillOpacity="0.22" />
              <circle cx="678" cy="54" r="21" fill="url(#sunGlow)" />

              {/* Rolling hills */}
              <path
                d="M0 176 L0 144 C 110 112 210 124 310 146 C 410 166 510 120 620 132 C 700 140 760 124 800 132 L 800 176 Z"
                fill="#0b4b5c"
                fillOpacity="0.55"
              />
              <path
                d="M0 176 L0 156 C 140 138 250 154 390 158 C 530 162 660 136 800 150 L 800 176 Z"
                fill="#0f5d66"
                fillOpacity="0.72"
              />

              {/* Small farmhouse on left bank */}
              <g transform="translate(48, 126)">
                <rect x="0" y="18" width="46" height="30" rx="2" fill="#e9f5f8" fillOpacity="0.92" />
                <polygon points="-5,19 23,2 51,19" fill="#ff7a59" />
                <rect x="17" y="29" width="11" height="19" rx="1.5" fill="#0b3a4a" />
                <rect x="6" y="25" width="7" height="7" rx="1" fill="#4fd8e8" />
              </g>

              {/* Palm trees */}
              <g transform="translate(114, 108)">
                <path d="M12 68 Q 16 38 10 14" stroke="#5b3e2b" strokeWidth="4.2" fill="none" strokeLinecap="round" />
                <path d="M10 14 C -4 8 -10 18 -14 24 C -4 20 3 18 10 14 Z" fill="#18a87c" />
                <path d="M10 14 C 24 6 33 14 36 22 C 26 19 18 17 10 14 Z" fill="#2ee6a6" />
                <path d="M10 14 C 14 0 25 -2 32 4 C 22 6 15 10 10 14 Z" fill="#18a87c" />
                <path d="M10 14 C -2 0 -10 2 -14 8 C -4 9 3 11 10 14 Z" fill="#2ee6a6" />
              </g>

              <g transform="translate(716, 114)">
                <path d="M10 62 Q 6 34 12 12" stroke="#5b3e2b" strokeWidth="3.8" fill="none" strokeLinecap="round" />
                <path d="M12 12 C 0 6 -6 14 -10 20 C -1 17 5 15 12 12 Z" fill="#2ee6a6" />
                <path d="M12 12 C 24 6 31 14 34 20 C 24 17 18 15 12 12 Z" fill="#18a87c" />
                <path d="M12 12 C 14 -2 24 -2 29 4 C 20 6 16 9 12 12 Z" fill="#2ee6a6" />
              </g>

              {/* Splashing paddle-wheel aerator on water surface */}
              <g transform="translate(492, 152)">
                <rect x="0" y="14" width="54" height="7" rx="3.5" fill="#031a2b" />
                <circle cx="27" cy="14" r="14" fill="none" stroke="#d9f1f5" strokeWidth="2.4" />
                <line x1="13" y1="14" x2="41" y2="14" stroke="#ffffff" strokeWidth="2" />
                <line x1="27" y1="0" x2="27" y2="28" stroke="#ffffff" strokeWidth="2" />
                <line x1="17" y1="4" x2="37" y2="24" stroke="#ffffff" strokeWidth="1.6" />
                <line x1="37" y1="4" x2="17" y2="24" stroke="#ffffff" strokeWidth="1.6" />
                {/* Splash droplets */}
                <circle cx="6" cy="8" r="2.2" fill="#ffffff" fillOpacity="0.85" />
                <circle cx="12" cy="2" r="1.8" fill="#d9f1f5" fillOpacity="0.8" />
                <circle cx="44" cy="4" r="2.2" fill="#ffffff" fillOpacity="0.85" />
                <circle cx="51" cy="10" r="1.8" fill="#d9f1f5" fillOpacity="0.8" />
              </g>

              {/* Underwater cross-section zone (y: 176..320) */}
              <rect x="0" y="176" width="800" height="144" fill="url(#heroWater)" />
              <rect x="0" y="176" width="800" height="144" fill={underwaterTint} />

              {/* Rising underwater bubbles */}
              <circle cx="145" cy="272" r="4" fill="#ffffff" fillOpacity="0.4" />
              <circle cx="152" cy="242" r="2.6" fill="#ffffff" fillOpacity="0.35" />
              <circle cx="385" cy="282" r="3.5" fill="#ffffff" fillOpacity="0.35" />
              <circle cx="535" cy="245" r="4.5" fill="#ffffff" fillOpacity="0.42" />
              <circle cx="546" cy="216" r="2.8" fill="#ffffff" fillOpacity="0.35" />
              <circle cx="662" cy="268" r="3.4" fill="#ffffff" fillOpacity="0.32" />

              {/* Floating water test-kit tube */}
              <g transform="translate(612, 168) rotate(14)">
                <rect x="0" y="4" width="16" height="44" rx="7" fill="#ffffff" fillOpacity="0.22" stroke="#f2fbfd" strokeWidth="1.8" />
                <rect x="2" y="20" width="12" height="26" rx="5" fill="#2ee6a6" fillOpacity="0.72" />
                <rect x="-1" y="0" width="18" height="7" rx="2.5" fill="#ff7a59" />
              </g>

              {/* Shining water line separating sky and pond */}
              <path
                d="M0 176 Q 100 171 200 176 T 400 176 T 600 176 T 800 176"
                fill="none"
                stroke={waterLineColor}
                strokeWidth="3.5"
                strokeOpacity="0.95"
              />
              <path
                d="M0 179 Q 100 174 200 179 T 400 179 T 600 179 T 800 179"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeOpacity="0.55"
              />
            </svg>
          )}

          {/* Interactive underwater pond creatures (tap any fish to make it dart + release bubbles!) */}
          {!minimal && (
            <div className="absolute inset-x-0 bottom-2 h-28 z-10 pointer-events-none">
              <div className="relative max-w-5xl mx-auto h-full">
                {/* Interactive Fish #1 */}
                <button
                  type="button"
                  onClick={() => setFishOneDart((c) => c + 1)}
                  aria-label="Tap fish"
                  className="pointer-events-auto absolute left-[12%] bottom-9 min-w-[56px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-full"
                >
                  <span key={fishOneDart} className={fishOneDart > 0 ? 'animate-fish-dart block' : 'block'}>
                    <svg width="58" height="32" viewBox="0 0 58 32" fill="none">
                      <path
                        d="M14 16C21 6 36 4 49 11C53 13.5 56 16 56 16C56 16 53 18.5 49 21C36 28 21 26 14 16Z"
                        fill="#19d3da"
                      />
                      <path d="M15 16L3 7C5.5 13 5.5 19 3 25L15 16Z" fill="#4fd8e8" />
                      <circle cx="45" cy="14" r="2.1" fill="#ffffff" />
                      <circle cx="45.6" cy="14" r="1" fill="#031a2b" />
                    </svg>
                  </span>
                  {fishOneDart > 0 && (
                    <span
                      key={`b1-${fishOneDart}`}
                      className="pointer-events-none absolute -top-2 right-1 flex gap-1 animate-tap-bubble"
                    >
                      <span className="w-2 h-2 rounded-full bg-white/80" />
                      <span className="w-3 h-3 rounded-full bg-white/70 -mt-2" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90" />
                    </span>
                  )}
                </button>

                {/* Interactive Fish #2 */}
                <button
                  type="button"
                  onClick={() => setFishTwoDart((c) => c + 1)}
                  aria-label="Tap fish"
                  className="pointer-events-auto absolute left-[44%] bottom-4 min-w-[56px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-full"
                >
                  <span key={fishTwoDart} className={fishTwoDart > 0 ? 'animate-fish-dart block' : 'block'}>
                    <svg width="48" height="28" viewBox="0 0 48 28" fill="none">
                      <path
                        d="M12 14C18 6 30 4 40 10C43 11.8 46 14 46 14C46 14 43 16.2 40 18C30 24 18 22 12 14Z"
                        fill="#2ee6a6"
                      />
                      <path d="M13 14L3 6C5 11 5 17 3 22L13 14Z" fill="#6ef2c4" />
                      <circle cx="37" cy="12.5" r="1.8" fill="#ffffff" />
                      <circle cx="37.5" cy="12.5" r="0.9" fill="#031a2b" />
                    </svg>
                  </span>
                  {fishTwoDart > 0 && (
                    <span
                      key={`b2-${fishTwoDart}`}
                      className="pointer-events-none absolute -top-2 right-1 flex gap-1 animate-tap-bubble"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-white/85" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/75 -mt-2" />
                      <span className="w-2 h-2 rounded-full bg-white/90" />
                    </span>
                  )}
                </button>

                {/* Interactive Coral Shrimp */}
                <button
                  type="button"
                  onClick={() => setShrimpDart((c) => c + 1)}
                  aria-label="Tap shrimp"
                  className="pointer-events-auto absolute right-[18%] bottom-7 min-w-[52px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-full"
                >
                  <span key={shrimpDart} className={shrimpDart > 0 ? 'animate-fish-dart block' : 'block'}>
                    <svg width="46" height="30" viewBox="0 0 46 30" fill="none">
                      <path
                        d="M31 9C25 4 15 4 10 11C6 16 8 23 15 25C20 26 24 25 28 22"
                        stroke="#ff7a59"
                        strokeWidth="5.8"
                        strokeLinecap="round"
                      />
                      <path d="M28 22L36 27L37 20L30 19Z" fill="#ff7a59" />
                      <path
                        d="M32 8C37 5 41 5 44 7M33 11C38 11 41 13 44 17"
                        stroke="#ff9e85"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <circle cx="29.5" cy="9" r="1.5" fill="#031a2b" />
                    </svg>
                  </span>
                  {shrimpDart > 0 && (
                    <span
                      key={`b3-${shrimpDart}`}
                      className="pointer-events-none absolute -top-2 right-1 flex gap-1 animate-tap-bubble"
                    >
                      <span className="w-2 h-2 rounded-full bg-white/85" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/75 -mt-2" />
                    </span>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Soft sky contrast gradient behind top text so white copy always pops >= 4.5:1 */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#031a2b]/65 via-[#031a2b]/35 to-transparent"
            aria-hidden="true"
          />
        </div>
      )}

      {/* Top Row: Logo + Language Switch + Theme Toggle + Sky Greeting */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 pt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0 drop-shadow-[0_2px_6px_rgba(3,26,43,0.7)]">
            <AquaCultLogo className="w-10 h-10 shrink-0 shadow-md rounded-[12px]" />
            <div className="min-w-0">
              <span className="font-display block text-base font-extrabold tracking-tight text-white leading-tight truncate">
                {t.appName}
              </span>
              <span className="block text-xs font-medium text-[#d9f1f5] leading-tight truncate">
                {t.tagline}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full bg-[#031a2b]/65 backdrop-blur-md p-1 border border-white/25"
            >
              {LANGUAGES.map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onLanguageChange(item.code)}
                    className={`min-h-[38px] min-w-[38px] px-2.5 rounded-full text-xs font-bold transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      active
                        ? 'bg-[#19d3da] text-[#031a2b] shadow-sm'
                        : 'text-[#d9f1f5] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={t.header.toggleTheme}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#031a2b]/65 backdrop-blur-md hover:bg-[#031a2b]/85 border border-white/25 text-white transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Time-of-day Greeting, Summary Headline, and Danger/Watch/Safe Pills over sky */}
        {!minimal && (
          <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div className="min-w-0 drop-shadow-[0_2px_8px_rgba(3,26,43,0.8)]">
              <p className="text-sm font-semibold text-[#f2fbfd]">
                {greetingText}
              </p>
              <h1 className="font-display text-[28px] leading-[1.15] font-extrabold tracking-tight text-white mt-1">
                {summaryText}
              </h1>
            </div>

            <div className="grid grid-cols-3 gap-2 shrink-0">
              <div className="flex items-center justify-center gap-1.5 rounded-full bg-[#031a2b]/72 backdrop-blur-md px-3 py-1.5 border border-[#ff5d5d]/50 shadow-[0_4px_14px_rgba(3,26,43,0.45)]">
                <span className="w-2 h-2 rounded-full bg-[#ff5d5d] shrink-0" aria-hidden="true" />
                <span className="text-sm font-extrabold tabular-nums text-[#ff9494]">
                  {counts.danger}
                </span>
                <span className="text-xs font-semibold text-white truncate">
                  {t.header.dangerLabel}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-full bg-[#031a2b]/72 backdrop-blur-md px-3 py-1.5 border border-[#ffb84d]/50 shadow-[0_4px_14px_rgba(3,26,43,0.45)]">
                <span className="w-2 h-2 rounded-full bg-[#ffb84d] shrink-0" aria-hidden="true" />
                <span className="text-sm font-extrabold tabular-nums text-[#ffd07b]">
                  {counts.watch}
                </span>
                <span className="text-xs font-semibold text-white truncate">
                  {t.header.watchLabel}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-full bg-[#031a2b]/72 backdrop-blur-md px-3 py-1.5 border border-[#2ee6a6]/50 shadow-[0_4px_14px_rgba(3,26,43,0.45)]">
                <span className="w-2 h-2 rounded-full bg-[#2ee6a6] shrink-0" aria-hidden="true" />
                <span className="text-sm font-extrabold tabular-nums text-[#6ef2c4]">
                  {counts.safe}
                </span>
                <span className="text-xs font-semibold text-white truncate">
                  {t.header.safeLabel}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
