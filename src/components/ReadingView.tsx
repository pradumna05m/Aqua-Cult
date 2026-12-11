import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Droplets,
  Loader2,
  Thermometer,
} from 'lucide-react';
import type { CulturedSpeciesId, Pond, Reading, Species } from '../types';
import type { Translations } from '../i18n';
import { calculateNH3, compute6HourNH3Trend } from '../utils/ammonia';
import { fetchLast24hMeanTemperature } from '../utils/weather';
import {
  AddPondForm,
  type AddPondInput,
  type PondDefaultLocation,
} from './AddPondForm';
import { SectionHeading, SpeciesIcon } from './Icons';

export interface CheckResultData {
  pondId: string;
  pondName: string;
  species: Species;
  nh3: number;
  tan: number;
  ph: number;
  temp: number;
  trend: number;
  time: number;
}

interface ReadingViewProps {
  ponds: Pond[];
  farmerSpecies: CulturedSpeciesId[];
  defaultLocation?: PondDefaultLocation | null;
  selectedPondId: string;
  onSelectPondId: (id: string) => void;
  onAddPondInline: (pond: AddPondInput) => void;
  onUpdatePondSpecies: (pondId: string, species: Species) => void;
  onCachePondWeatherTemp: (pondId: string, temp: number) => void;
  onSubmitReading: (
    pondId: string,
    reading: Reading,
    result: CheckResultData
  ) => void;
  t: Translations;
}

const EXAMPLE_CHIPS: ReadonlyArray<{
  tan: number;
  ph: number;
  badge: 'safe' | 'danger';
}> = [
  { tan: 0.2, ph: 7.2, badge: 'safe' },
  { tan: 0.5, ph: 7.5, badge: 'safe' },
  { tan: 1.2, ph: 8.2, badge: 'danger' },
  { tan: 1.5, ph: 8.5, badge: 'danger' },
];

function getSavedPondTemp(pond: Pond | null): number | null {
  if (!pond) return null;
  if (
    typeof pond.lastWeatherTemp === 'number' &&
    Number.isFinite(pond.lastWeatherTemp)
  ) {
    return pond.lastWeatherTemp;
  }
  const latest = pond.readings[pond.readings.length - 1];
  if (latest && Number.isFinite(latest.temp)) {
    return latest.temp;
  }
  return null;
}

function validateFields(
  tanStr: string,
  phStr: string,
  tempValue: number | null,
  needsManualTemp: boolean,
  manualTempStr: string,
  t: Translations
): {
  valid: boolean;
  tanVal: number;
  phVal: number;
  tempVal: number;
  errorMessage: string | null;
  hasEmpty: boolean;
} {
  const tanTrim = tanStr.trim();
  const phTrim = phStr.trim();
  const tempTrim = manualTempStr.trim();

  const tanVal = tanTrim === '' ? NaN : Number(tanTrim);
  const phVal = phTrim === '' ? NaN : Number(phTrim);
  const tempVal = needsManualTemp
    ? tempTrim === ''
      ? NaN
      : Number(tempTrim)
    : tempValue ?? NaN;

  const hasEmpty =
    tanTrim === '' ||
    phTrim === '' ||
    (needsManualTemp ? tempTrim === '' : tempValue === null);

  if (tanTrim !== '' && (!Number.isFinite(tanVal) || tanVal < 0 || tanVal > 20)) {
    return {
      valid: false,
      tanVal,
      phVal,
      tempVal,
      errorMessage: t.reading.errorTan,
      hasEmpty,
    };
  }
  if (phTrim !== '' && (!Number.isFinite(phVal) || phVal < 4 || phVal > 11)) {
    return {
      valid: false,
      tanVal,
      phVal,
      tempVal,
      errorMessage: t.reading.errorPh,
      hasEmpty,
    };
  }
  if (
    (needsManualTemp ? tempTrim !== '' : tempValue !== null) &&
    (!Number.isFinite(tempVal) || tempVal < 0 || tempVal > 45)
  ) {
    return {
      valid: false,
      tanVal,
      phVal,
      tempVal,
      errorMessage: t.reading.errorTemp,
      hasEmpty,
    };
  }

  if (hasEmpty) {
    return {
      valid: false,
      tanVal,
      phVal,
      tempVal,
      errorMessage: null,
      hasEmpty: true,
    };
  }

  return {
    valid: true,
    tanVal,
    phVal,
    tempVal,
    errorMessage: null,
    hasEmpty: false,
  };
}

export function ReadingView({
  ponds,
  farmerSpecies,
  defaultLocation = null,
  selectedPondId,
  onSelectPondId,
  onAddPondInline,
  onUpdatePondSpecies,
  onCachePondWeatherTemp,
  onSubmitReading,
  t,
}: ReadingViewProps) {
  const activePond = ponds.find((p) => p.id === selectedPondId) || ponds[0] || null;

  const [species, setSpecies] = useState<Species>(activePond?.species ?? 'shrimp');
  const [tan, setTan] = useState('');
  const [ph, setPh] = useState('');

  // Auto temperature state
  const [weatherTemp, setWeatherTemp] = useState<number | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [isEditingTemp, setIsEditingTemp] = useState(false);
  const [manualTempStr, setManualTempStr] = useState('');

  const [submitError, setSubmitError] = useState('');

  // Reset form values & fetch local 24h weather temperature whenever pond changes
  useEffect(() => {
    if (!activePond) return;
    setSpecies(activePond.species);
    const last = activePond.readings[activePond.readings.length - 1];
    if (last) {
      setTan(String(last.tan));
      setPh(String(last.ph));
    } else {
      setTan('');
      setPh('');
    }
    setSubmitError('');

    const saved = getSavedPondTemp(activePond);
    setWeatherTemp(null);
    setIsEditingTemp(false);
    setManualTempStr(saved !== null ? String(saved) : '');

    if (
      typeof activePond.latitude === 'number' &&
      typeof activePond.longitude === 'number'
    ) {
      let cancelled = false;
      setLoadingWeather(true);
      fetchLast24hMeanTemperature(activePond.latitude, activePond.longitude)
        .then((meanTemp) => {
          if (cancelled) return;
          setLoadingWeather(false);
          if (meanTemp !== null) {
            setWeatherTemp(meanTemp);
            onCachePondWeatherTemp(activePond.id, meanTemp);
          } else if (saved === null) {
            setIsEditingTemp(true);
          }
        })
        .catch(() => {
          if (cancelled) return;
          setLoadingWeather(false);
          if (saved === null) {
            setIsEditingTemp(true);
          }
        });
      return () => {
        cancelled = true;
      };
    } else {
      setLoadingWeather(false);
      if (saved === null) {
        setIsEditingTemp(true);
      }
    }
  }, [activePond?.id]);

  if (!activePond) {
    return (
      <section className="stagger-children space-y-4">
        <div className="glass-card p-5 space-y-4">
          <div>
            <h2 className="font-display text-base font-bold text-[#f2fbfd]">
              {t.reading.noPondsTitle}
            </h2>
            <p className="text-xs text-[#cfeaf0] mt-1">
              {t.reading.noPonds}
            </p>
          </div>
          <AddPondForm
            farmerSpecies={farmerSpecies}
            nextPondNumber={ponds.length + 1}
            defaultLocation={defaultLocation}
            prefill
            onAdd={onAddPondInline}
            t={t}
          />
        </div>
      </section>
    );
  }

  const savedPondTemp = getSavedPondTemp(activePond);
  const autoResolvedTemp = weatherTemp !== null ? weatherTemp : savedPondTemp;
  const needsManualTemp = isEditingTemp || autoResolvedTemp === null;

  const liveCheck = validateFields(
    tan,
    ph,
    autoResolvedTemp,
    needsManualTemp,
    manualTempStr,
    t
  );

  const handleSpeciesSwitch = (nextSpecies: Species) => {
    setSpecies(nextSpecies);
    if (activePond.species !== nextSpecies) {
      onUpdatePondSpecies(activePond.id, nextSpecies);
    }
  };

  const applyExample = (ex: { tan: number; ph: number }) => {
    setTan(String(ex.tan));
    setPh(String(ex.ph));
    setSubmitError('');
  };

  const handleOpenManualTemp = () => {
    const base = autoResolvedTemp ?? 28;
    setManualTempStr(String(base));
    setIsEditingTemp(true);
    setSubmitError('');
  };

  const handleUseWeatherTemp = () => {
    if (autoResolvedTemp !== null) {
      setIsEditingTemp(false);
      setSubmitError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateFields(
      tan,
      ph,
      autoResolvedTemp,
      needsManualTemp,
      manualTempStr,
      t
    );

    if (!check.valid) {
      if (check.errorMessage) {
        setSubmitError(check.errorMessage);
      } else if (tan.trim() === '') {
        setSubmitError(t.reading.errorTan);
      } else if (ph.trim() === '') {
        setSubmitError(t.reading.errorPh);
      } else {
        setSubmitError(t.reading.errorTemp);
      }
      return;
    }

    const now = Date.now();
    const nh3 = calculateNH3(check.tanVal, check.phVal, check.tempVal);
    const trend = compute6HourNH3Trend(
      activePond.readings,
      check.tanVal,
      check.phVal,
      check.tempVal,
      now
    );

    const reading: Reading = {
      tan: check.tanVal,
      ph: check.phVal,
      temp: check.tempVal,
      nh3,
      trend,
      time: now,
    };

    const result: CheckResultData = {
      pondId: activePond.id,
      pondName: activePond.name,
      species,
      nh3,
      tan: check.tanVal,
      ph: check.phVal,
      temp: check.tempVal,
      trend,
      time: now,
    };

    setSubmitError('');
    onSubmitReading(activePond.id, reading, result);
  };

  const activeError = submitError || liveCheck.errorMessage || '';

  return (
    <section className="stagger-children space-y-4">
      <div>
        <SectionHeading title={t.reading.title} />
        <p className="text-xs text-[#cfeaf0] mt-1">
          {t.reading.subtitle}
        </p>
      </div>

      {/* Pond selector & Species switch */}
      <div className="glass-card p-4 space-y-4">
        <div>
          <span className="block text-xs font-semibold text-[#cfeaf0] mb-2">
            {t.reading.selectPond}
          </span>
          <div className="flex flex-wrap gap-2">
            {ponds.map((pond) => {
              const selected = pond.id === activePond.id;
              return (
                <button
                  key={pond.id}
                  type="button"
                  onClick={() => onSelectPondId(pond.id)}
                  className={`min-h-[44px] px-4 rounded-full border text-xs font-semibold inline-flex items-center gap-2 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    selected
                      ? 'bg-[linear-gradient(135deg,#19d3da_0%,#1b8fd6_100%)] text-[#031a2b] border-[#19d3da] font-bold shadow-sm'
                      : 'glass-subcard text-[#f2fbfd] hover:border-white/35'
                  }`}
                >
                  <SpeciesIcon species={pond.species} className="w-4 h-4 shrink-0" />
                  <span>{pond.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#cfeaf0] mb-2">
            {t.reading.speciesLabel}
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            {(['shrimp', 'fish'] as const).map((sp) => {
              const selected = species === sp;
              return (
                <button
                  key={sp}
                  type="button"
                  onClick={() => handleSpeciesSwitch(sp)}
                  className={`min-h-[44px] px-3 rounded-full border flex items-center justify-center gap-2 text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    selected
                      ? 'bg-[linear-gradient(135deg,#19d3da_0%,#1b8fd6_100%)] text-[#031a2b] border-[#19d3da] font-bold shadow-sm'
                      : 'glass-subcard text-[#f2fbfd] hover:border-white/35'
                  }`}
                >
                  <SpeciesIcon species={sp} className="w-4 h-4 shrink-0" />
                  <span>{t.species[sp]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two Large Input Cards: Total ammonia & pH */}
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Total ammonia card */}
          <div className="glass-card p-4">
            <label
              htmlFor="reading-tan"
              className="block text-xs font-bold text-[#f2fbfd]"
            >
              {t.reading.tanInput}
            </label>
            <div className="mt-2 flex items-baseline gap-2">
              <input
                id="reading-tan"
                type="number"
                step="any"
                inputMode="decimal"
                placeholder="0.5"
                value={tan}
                onChange={(e) => {
                  setTan(e.target.value);
                  if (submitError) setSubmitError('');
                }}
                className="w-full min-h-[44px] bg-transparent font-display text-[32px] leading-none font-extrabold tabular-nums text-[#f2fbfd] placeholder:text-white/30 focus:outline-none"
              />
              <span className="text-sm font-semibold text-[#cfeaf0] shrink-0">
                mg/L
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#cfeaf0]">
              {t.reading.tanHint}
            </p>
          </div>

          {/* pH card */}
          <div className="glass-card p-4">
            <label
              htmlFor="reading-ph"
              className="block text-xs font-bold text-[#f2fbfd]"
            >
              {t.reading.phInput}
            </label>
            <div className="mt-2 flex items-baseline gap-2">
              <input
                id="reading-ph"
                type="number"
                step="any"
                inputMode="decimal"
                placeholder="7.5"
                value={ph}
                onChange={(e) => {
                  setPh(e.target.value);
                  if (submitError) setSubmitError('');
                }}
                className="w-full min-h-[44px] bg-transparent font-display text-[32px] leading-none font-extrabold tabular-nums text-[#f2fbfd] placeholder:text-white/30 focus:outline-none"
              />
              <span className="text-sm font-semibold text-[#cfeaf0] shrink-0">
                pH
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#cfeaf0]">
              {t.reading.phHint}
            </p>
          </div>
        </div>

        {/* Automatic Water Temperature Read-Only Chip + Optional Manual Override */}
        {!needsManualTemp ? (
          <div className="glass-card rounded-[20px] px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 text-xs font-semibold text-[#f2fbfd]">
              {loadingWeather ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#4fd8e8] shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.reading.waterTempLoading}</span>
                </>
              ) : (
                <>
                  <Thermometer className="w-4 h-4 text-[#4fd8e8] shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {weatherTemp !== null
                      ? t.reading.waterTempEstimatedChip(weatherTemp.toFixed(1))
                      : t.reading.waterTempSavedChip(
                          (autoResolvedTemp ?? 28).toFixed(1)
                        )}
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={handleOpenManualTemp}
              className="min-h-[44px] px-2.5 text-xs font-bold text-[#4fd8e8] hover:underline shrink-0 cursor-pointer"
            >
              {t.reading.editTempLink}
            </button>
          </div>
        ) : (
          <div className="glass-card p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="reading-temp"
                className="text-xs font-bold text-[#f2fbfd]"
              >
                {t.reading.tempInput}
              </label>
              {autoResolvedTemp !== null && (
                <button
                  type="button"
                  onClick={handleUseWeatherTemp}
                  className="min-h-[44px] px-2 text-xs font-bold text-[#4fd8e8] hover:underline cursor-pointer"
                >
                  {t.reading.useWeatherTempLink}
                </button>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <input
                id="reading-temp"
                type="number"
                step="any"
                inputMode="decimal"
                placeholder="28"
                value={manualTempStr}
                onChange={(e) => {
                  setManualTempStr(e.target.value);
                  if (submitError) setSubmitError('');
                }}
                className="w-full min-h-[44px] bg-transparent font-display text-[32px] leading-none font-extrabold tabular-nums text-[#f2fbfd] placeholder:text-white/30 focus:outline-none"
              />
              <span className="text-sm font-semibold text-[#cfeaf0] shrink-0">
                °C
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#cfeaf0]">
              {t.reading.tempHint}
            </p>
          </div>
        )}

        {/* Try an example: 4 small two-line cards (TAN, pH) */}
        <div className="glass-card p-4 space-y-2.5">
          <span className="block text-xs font-semibold text-[#cfeaf0]">
            {t.reading.tryExample}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {EXAMPLE_CHIPS.map((ex, idx) => {
              const isSelected =
                tan === String(ex.tan) && ph === String(ex.ph);
              const tagCls = isSelected
                ? 'bg-[#031a2b]/20 text-[#031a2b]'
                : ex.badge === 'safe'
                ? 'bg-[#2ee6a6]/16 text-[#6ef2c4]'
                : 'bg-[#ff5d5d]/16 text-[#ff9494]';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => applyExample(ex)}
                  className={`min-h-[60px] px-3 py-2.5 rounded-[18px] border text-left flex flex-col justify-between gap-1.5 transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    isSelected
                      ? 'bg-[linear-gradient(135deg,#19d3da_0%,#1b8fd6_100%)] border-[#19d3da] text-[#031a2b] shadow-sm'
                      : 'glass-subcard text-[#f2fbfd] hover:border-white/35'
                  }`}
                >
                  <div className="text-xs font-bold tabular-nums truncate w-full">
                    {ex.tan} · {ex.ph} pH
                  </div>
                  <span
                    className={`inline-flex self-start items-center px-2 py-0.5 rounded-md text-[11px] font-bold leading-tight ${tagCls}`}
                  >
                    {t.status[ex.badge]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live validation indicator */}
        {activeError ? (
          <div
            role="alert"
            className="rounded-[18px] bg-[#ff5d5d]/16 border border-[#ff5d5d]/40 px-4 py-3 flex items-start gap-2 text-xs font-medium text-[#ff9494]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{activeError}</span>
          </div>
        ) : liveCheck.valid ? (
          <div className="flex items-center gap-2 px-1 text-xs font-semibold text-[#6ef2c4]">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.reading.allValid}</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-1 text-xs text-[#cfeaf0]">
            <span>{t.reading.enterValues}</span>
          </div>
        )}

        {/* Check my pond button */}
        <button
          type="submit"
          className="btn-primary-aqua w-full h-[56px] min-h-[56px] text-base flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3da]"
        >
          <Droplets className="w-5 h-5" aria-hidden="true" />
          <span>{t.reading.checkPond}</span>
        </button>
      </form>
    </section>
  );
}
