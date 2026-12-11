import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Crosshair,
  Loader2,
  MapPin,
  Search,
} from 'lucide-react';
import type {
  CulturedSpeciesId,
  Pond,
  PondSizeUnit,
  PondStage,
  Species,
} from '../types';
import type { Translations } from '../i18n';
import {
  ALL_SPECIES_CATALOG,
  SUGGESTED_STATES,
  getSpeciesGroup,
  getTodayDateInputValue,
} from '../utils/species';
import {
  fetchCurrentWeatherTemp,
  geocodeLocationFields,
  getDeviceGpsCoordinates,
} from '../utils/weather';
import { SpeciesIcon } from './Icons';

export interface PondDefaultLocation {
  state?: string;
  district?: string;
  village?: string;
  locationLabel?: string;
  latitude?: number;
  longitude?: number;
  lastWeatherTemp?: number;
  lastWeatherAt?: number;
}

export interface AddPondInput {
  name: string;
  species: Species;
  speciesId?: CulturedSpeciesId;
  stockValueInr: number;
  pondSize?: number;
  pondSizeUnit?: PondSizeUnit;
  stage: PondStage;
  stockingDate?: string;
  animalCount?: number;
  state?: string;
  district?: string;
  village?: string;
  locationLabel?: string;
  latitude?: number;
  longitude?: number;
  lastWeatherTemp?: number;
  lastWeatherAt?: number;
}

interface AddPondFormProps {
  onAdd: (pond: AddPondInput) => void;
  onCancel?: () => void;
  farmerSpecies?: CulturedSpeciesId[];
  nextPondNumber?: number;
  prefill?: boolean;
  initialPond?: Pond | null;
  defaultLocation?: PondDefaultLocation | null;
  defaultStage?: PondStage;
  submitLabel?: string;
  cancelLabel?: string;
  t: Translations;
}

export function AddPondForm({
  onAdd,
  onCancel,
  farmerSpecies = [],
  nextPondNumber = 1,
  prefill = true,
  initialPond = null,
  defaultLocation = null,
  defaultStage = 'growing',
  submitLabel,
  cancelLabel,
  t,
}: AddPondFormProps) {
  const hasChosenSpecies = farmerSpecies.length > 0;
  const dropdownSpeciesIds =
    hasChosenSpecies &&
    initialPond?.speciesId &&
    !farmerSpecies.includes(initialPond.speciesId)
      ? [initialPond.speciesId, ...farmerSpecies]
      : farmerSpecies;

  const availableSpeciesIds =
    dropdownSpeciesIds.length > 0
      ? dropdownSpeciesIds
      : ALL_SPECIES_CATALOG.map((s) => s.id);

  const initialSpeciesId =
    initialPond?.speciesId && availableSpeciesIds.includes(initialPond.speciesId)
      ? initialPond.speciesId
      : availableSpeciesIds[0];

  const [name, setName] = useState(
    initialPond
      ? initialPond.name
      : prefill
      ? nextPondNumber === 1
        ? t.addPond.defaultFirstName
        : t.addPond.defaultNextName(nextPondNumber)
      : ''
  );
  const [speciesId, setSpeciesId] = useState<CulturedSpeciesId>(initialSpeciesId);
  const [fallbackGroup, setFallbackGroup] = useState<Species>(
    initialPond
      ? initialPond.species
      : initialSpeciesId
      ? getSpeciesGroup(initialSpeciesId)
      : 'shrimp'
  );
  const [stockText, setStockText] = useState(
    initialPond ? String(initialPond.stockValueInr) : '150000'
  );
  const [sizeText, setSizeText] = useState(
    initialPond
      ? initialPond.pondSize !== undefined
        ? String(initialPond.pondSize)
        : ''
      : prefill
      ? '1000'
      : ''
  );
  const [sizeUnit, setSizeUnit] = useState<PondSizeUnit>(
    initialPond?.pondSizeUnit ?? 'm2'
  );
  const [stage, setStage] = useState<PondStage>(
    initialPond?.stage ?? defaultStage
  );
  const [stockingDate, setStockingDate] = useState(
    initialPond ? initialPond.stockingDate ?? getTodayDateInputValue() : getTodayDateInputValue()
  );
  const [animalCountText, setAnimalCountText] = useState(
    initialPond?.animalCount !== undefined ? String(initialPond.animalCount) : ''
  );

  // Location & Weather fields (defaulting to initialPond or first pond's location)
  const [stateName, setStateName] = useState(
    initialPond?.state ?? defaultLocation?.state ?? ''
  );
  const [district, setDistrict] = useState(
    initialPond?.district ?? defaultLocation?.district ?? ''
  );
  const [village, setVillage] = useState(
    initialPond?.village ?? defaultLocation?.village ?? ''
  );
  const [locationLabel, setLocationLabel] = useState(
    initialPond?.locationLabel ?? defaultLocation?.locationLabel ?? ''
  );
  const [latitude, setLatitude] = useState<number | undefined>(
    initialPond?.latitude ?? defaultLocation?.latitude
  );
  const [longitude, setLongitude] = useState<number | undefined>(
    initialPond?.longitude ?? defaultLocation?.longitude
  );
  const [weatherTemp, setWeatherTemp] = useState<number | undefined>(
    initialPond?.lastWeatherTemp ?? defaultLocation?.lastWeatherTemp
  );
  const [weatherAt, setWeatherAt] = useState<number | undefined>(
    initialPond?.lastWeatherAt ?? defaultLocation?.lastWeatherAt
  );

  const [locStatus, setLocStatus] = useState<'idle' | 'finding' | 'gps'>('idle');
  const [locError, setLocError] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (
      hasChosenSpecies &&
      !dropdownSpeciesIds.includes(speciesId) &&
      dropdownSpeciesIds.length > 0
    ) {
      setSpeciesId(dropdownSpeciesIds[0]);
    }
  }, [hasChosenSpecies, dropdownSpeciesIds, speciesId]);

  const effectiveSpeciesGroup: Species = hasChosenSpecies
    ? getSpeciesGroup(speciesId)
    : fallbackGroup;

  const handleFindLocation = async () => {
    if (!village.trim() && !district.trim() && !stateName.trim()) {
      setLocError(t.addPond.errorLocationPlace);
      return;
    }

    setLocStatus('finding');
    setLocError('');
    try {
      const geo = await geocodeLocationFields({
        village,
        district,
        state: stateName,
      });
      if (!geo) {
        setLocError(t.addPond.errorLocationNotFound);
        return;
      }

      const resolvedLabel = geo.displayLabel;
      setLatitude(geo.latitude);
      setLongitude(geo.longitude);
      setLocationLabel(resolvedLabel);
      if (!stateName.trim() && geo.admin1) setStateName(geo.admin1);
      if (!district.trim() && geo.name) setDistrict(geo.name);

      try {
        const temp = await fetchCurrentWeatherTemp(geo.latitude, geo.longitude);
        setWeatherTemp(temp);
        setWeatherAt(Date.now());
      } catch {
        setWeatherTemp(undefined);
        setWeatherAt(undefined);
      }
    } catch {
      setLocError(t.addPond.errorLocationNotFound);
    } finally {
      setLocStatus('idle');
    }
  };

  const handleUseGps = async () => {
    setLocStatus('gps');
    setLocError('');
    try {
      const coords = await getDeviceGpsCoordinates();
      setLatitude(coords.latitude);
      setLongitude(coords.longitude);

      const typedPlace = [village.trim(), district.trim(), stateName.trim()]
        .filter(Boolean)
        .join(', ');
      setLocationLabel(typedPlace || t.addPond.gpsPlaceFallback);

      try {
        const temp = await fetchCurrentWeatherTemp(
          coords.latitude,
          coords.longitude
        );
        setWeatherTemp(temp);
        setWeatherAt(Date.now());
      } catch {
        setWeatherTemp(undefined);
        setWeatherAt(undefined);
      }
    } catch {
      setLocError(t.addPond.errorGps);
    } finally {
      setLocStatus('idle');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t.addPond.errorName);
      return;
    }

    const parsedStock = Number(stockText);
    if (!Number.isFinite(parsedStock) || parsedStock < 0) {
      setError(t.addPond.errorStock);
      return;
    }

    let pondSize: number | undefined;
    if (sizeText.trim() !== '') {
      const parsedSize = Number(sizeText);
      if (!Number.isFinite(parsedSize) || parsedSize <= 0) {
        setError(t.addPond.errorSize);
        return;
      }
      pondSize = parsedSize;
    }

    let animalCount: number | undefined;
    if (animalCountText.trim() !== '') {
      const parsedCount = Number(animalCountText);
      if (!Number.isFinite(parsedCount) || parsedCount < 0) {
        setError(t.addPond.errorAnimalCount);
        return;
      }
      animalCount = Math.round(parsedCount);
    }

    const cleanState = stateName.trim() || undefined;
    const cleanDistrict = district.trim() || undefined;
    const cleanVillage = village.trim() || undefined;
    const typedLabel = [cleanVillage, cleanDistrict, cleanState]
      .filter(Boolean)
      .join(', ');
    const finalLocationLabel =
      locationLabel.trim() || typedLabel || undefined;

    onAdd({
      name: trimmed,
      species: effectiveSpeciesGroup,
      speciesId: hasChosenSpecies ? speciesId : initialPond?.speciesId,
      stockValueInr: Math.round(parsedStock),
      pondSize,
      pondSizeUnit: pondSize !== undefined ? sizeUnit : undefined,
      stage,
      stockingDate:
        stage === 'growing' && stockingDate ? stockingDate : undefined,
      animalCount,
      state: cleanState,
      district: cleanDistrict,
      village: cleanVillage,
      locationLabel: finalLocationLabel,
      latitude,
      longitude,
      lastWeatherTemp: weatherTemp,
      lastWeatherAt: weatherAt,
    });

    if (!initialPond) {
      setName('');
      setStockText('150000');
      setSizeText('1000');
      setAnimalCountText('');
    }
    setError('');
  };

  const displayChipPlace =
    locationLabel.trim() ||
    [village.trim(), district.trim(), stateName.trim()].filter(Boolean).join(', ');

  const selectedPillCls =
    'bg-[#19d3da] text-[#031a2b] border-[#19d3da] font-bold shadow-[0_6px_16px_rgba(25,211,218,0.28)]';
  const unselectedPillCls =
    'glass-subcard text-[#cfeaf0] border-white/18 hover:border-white/34 hover:text-[#f2fbfd]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div>
        <label
          htmlFor="pond-name-input"
          className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
        >
          {t.addPond.nameLabel}
        </label>
        <input
          id="pond-name-input"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError('');
          }}
          placeholder={t.addPond.namePlaceholder}
          className="w-full min-h-[48px] px-4 rounded-2xl glass-input text-sm transition-shadow duration-150"
        />
      </div>

      {/* Species selector */}
      {hasChosenSpecies ? (
        <div>
          <label
            htmlFor="pond-species-select"
            className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
          >
            {t.addPond.speciesLabel}
          </label>
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-3.5 text-[#19d3da]">
              <SpeciesIcon species={effectiveSpeciesGroup} className="w-5 h-5" />
            </span>
            <select
              id="pond-species-select"
              value={speciesId}
              onChange={(e) => setSpeciesId(e.target.value as CulturedSpeciesId)}
              className="w-full min-h-[48px] pl-11 pr-4 rounded-2xl glass-input text-sm font-medium"
            >
              {dropdownSpeciesIds.map((spId) => {
                const group = getSpeciesGroup(spId);
                return (
                  <option
                    key={spId}
                    value={spId}
                    className="bg-[#05283d] text-[#f2fbfd]"
                  >
                    {t.speciesCatalog.labels[spId]} ({t.species[group]})
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      ) : (
        <div>
          <span className="block text-sm font-semibold text-[#f2fbfd] mb-1.5">
            {t.addPond.speciesLabel}
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            {(['shrimp', 'fish'] as const).map((sp) => {
              const selected = fallbackGroup === sp;
              return (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setFallbackGroup(sp)}
                  className={`min-h-[48px] px-3 rounded-full border flex items-center justify-center gap-2 text-sm font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                    selected ? selectedPillCls : unselectedPillCls
                  }`}
                >
                  <SpeciesIcon species={sp} className="w-5 h-5" />
                  <span>{t.species[sp]}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stock value in rupees & Pond size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="pond-stock-input"
            className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
          >
            {t.addPond.stockLabel}
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#cfeaf0]">
              ₹
            </span>
            <input
              id="pond-stock-input"
              type="number"
              inputMode="numeric"
              min="0"
              step="1000"
              value={stockText}
              onChange={(e) => {
                setStockText(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.addPond.stockPlaceholder}
              className="w-full min-h-[48px] pl-8 pr-4 rounded-2xl glass-input text-sm tabular-nums"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="pond-size-input"
            className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
          >
            {t.addPond.sizeLabel}
          </label>
          <div className="flex items-center gap-2">
            <input
              id="pond-size-input"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={sizeText}
              onChange={(e) => {
                setSizeText(e.target.value);
                if (error) setError('');
              }}
              placeholder="1000"
              className="flex-1 min-w-0 min-h-[48px] px-3.5 rounded-2xl glass-input text-sm tabular-nums"
            />
            <div className="inline-flex rounded-full p-1 glass-subcard shrink-0">
              {(['m2', 'acres'] as const).map((unit) => {
                const active = sizeUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setSizeUnit(unit)}
                    className={`min-h-[38px] px-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#19d3da] text-[#031a2b] shadow-sm'
                        : 'text-[#cfeaf0] hover:text-[#f2fbfd]'
                    }`}
                  >
                    {unit === 'm2' ? t.addPond.sizeM2 : t.addPond.sizeAcres}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Stage: Is it already running or starting soon? */}
      <div>
        <span className="block text-sm font-semibold text-[#f2fbfd] mb-1.5">
          {t.addPond.stageLabel}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {(['growing', 'preparing'] as const).map((st) => {
            const active = stage === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStage(st)}
                className={`min-h-[46px] px-3 rounded-full border text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                  active ? selectedPillCls : unselectedPillCls
                }`}
              >
                {st === 'growing'
                  ? t.addPond.stageGrowing
                  : t.addPond.stagePreparing}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stocking date (if growing) & Optional animal count */}
      <div
        className={`grid gap-3 ${
          stage === 'growing' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {stage === 'growing' && (
          <div>
            <label
              htmlFor="pond-stocking-date"
              className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
            >
              {t.addPond.stockingDateLabel}
            </label>
            <input
              id="pond-stocking-date"
              type="date"
              max={getTodayDateInputValue()}
              value={stockingDate}
              onChange={(e) => setStockingDate(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-2xl glass-input text-sm tabular-nums"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="pond-animal-count"
            className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
          >
            {t.addPond.animalCountLabel}
          </label>
          <input
            id="pond-animal-count"
            type="number"
            inputMode="numeric"
            min="0"
            value={animalCountText}
            onChange={(e) => {
              setAnimalCountText(e.target.value);
              if (error) setError('');
            }}
            placeholder={t.addPond.animalCountPlaceholder}
            className="w-full min-h-[48px] px-4 rounded-2xl glass-input text-sm tabular-nums"
          />
        </div>
      </div>

      {/* Pond Location + Open-Meteo Geocoding + GPS + Weather chip */}
      <div className="rounded-2xl glass-subcard p-3.5 space-y-3">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#f2fbfd]">
          <MapPin className="w-4 h-4 text-[#19d3da]" aria-hidden="true" />
          <span>{t.addPond.locationTitle}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            list="pond-states-list"
            value={stateName}
            onChange={(e) => {
              setStateName(e.target.value);
              if (locError) setLocError('');
            }}
            placeholder={t.farmSetup.stateLabel}
            aria-label={t.farmSetup.stateLabel}
            className="w-full min-h-[44px] px-3 rounded-xl glass-input text-xs"
          />
          <datalist id="pond-states-list">
            {SUGGESTED_STATES.map((st) => (
              <option key={st} value={st} />
            ))}
          </datalist>

          <input
            type="text"
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              if (locError) setLocError('');
            }}
            placeholder={t.farmSetup.districtLabel}
            aria-label={t.farmSetup.districtLabel}
            className="w-full min-h-[44px] px-3 rounded-xl glass-input text-xs"
          />

          <input
            type="text"
            value={village}
            onChange={(e) => {
              setVillage(e.target.value);
              if (locError) setLocError('');
            }}
            placeholder={t.farmSetup.villageLabel}
            aria-label={t.farmSetup.villageLabel}
            className="w-full min-h-[44px] px-3 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={locStatus !== 'idle'}
            onClick={handleFindLocation}
            className="min-h-[44px] px-3 rounded-full border border-[#19d3da]/45 bg-[#19d3da]/12 text-[#f2fbfd] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#19d3da]/22 active:scale-[0.97] disabled:opacity-60 cursor-pointer"
          >
            {locStatus === 'finding' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#19d3da]" aria-hidden="true" />
            ) : (
              <Search className="w-3.5 h-3.5 text-[#19d3da]" aria-hidden="true" />
            )}
            <span>
              {locStatus === 'finding'
                ? t.addPond.findingLocation
                : t.addPond.findLocation}
            </span>
          </button>

          <button
            type="button"
            disabled={locStatus !== 'idle'}
            onClick={handleUseGps}
            className="min-h-[44px] px-3 rounded-full border border-[#19d3da]/45 bg-[#19d3da]/12 text-[#f2fbfd] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#19d3da]/22 active:scale-[0.97] disabled:opacity-60 cursor-pointer"
          >
            {locStatus === 'gps' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#19d3da]" aria-hidden="true" />
            ) : (
              <Crosshair className="w-3.5 h-3.5 text-[#19d3da]" aria-hidden="true" />
            )}
            <span>
              {locStatus === 'gps' ? t.addPond.gettingGps : t.addPond.useGps}
            </span>
          </button>
        </div>

        {latitude !== undefined && longitude !== undefined && displayChipPlace && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2ee6a6]/16 border border-[#2ee6a6]/35 px-3 py-1.5 text-xs font-bold text-[#2ee6a6]">
            <span>
              {weatherTemp !== undefined
                ? t.addPond.weatherConnectedChip(displayChipPlace, weatherTemp)
                : t.addPond.locationPinnedChip(displayChipPlace)}
            </span>
          </div>
        )}

        {locError && (
          <p className="text-xs font-medium text-[#ffb3b3] flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#ff5d5d]" aria-hidden="true" />
            <span>{locError}</span>
          </p>
        )}
      </div>

      {error && (
        <p className="text-xs font-medium text-[#ffb3b3]">
          {error}
        </p>
      )}

      <div className={onCancel ? 'grid grid-cols-2 gap-2.5 pt-1' : 'pt-1'}>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="h-[56px] min-h-[56px] rounded-[18px] border border-white/22 bg-white/8 text-[#f2fbfd] text-sm font-semibold hover:bg-white/14 transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            {cancelLabel ?? t.addPond.cancel}
          </button>
        )}
        <button
          type="submit"
          className="btn-primary-aqua w-full h-[56px] min-h-[56px] text-sm transition-transform duration-150 active:scale-[0.97] cursor-pointer"
        >
          {submitLabel ?? t.addPond.save}
        </button>
      </div>
    </form>
  );
}
