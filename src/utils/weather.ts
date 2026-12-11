export interface GeocodedPlace {
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
  displayLabel: string;
}

interface OpenMeteoGeocodeResult {
  name?: string;
  admin1?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}

async function queryOpenMeteoGeocode(place: string): Promise<GeocodedPlace | null> {
  const clean = place.trim();
  if (!clean) return null;
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    clean
  )}&count=1`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Geocoding failed (${res.status})`);
  }
  const data = (await res.json()) as { results?: OpenMeteoGeocodeResult[] };
  const first = data.results?.[0];
  if (
    !first ||
    typeof first.latitude !== 'number' ||
    typeof first.longitude !== 'number'
  ) {
    return null;
  }

  const parts = [first.name, first.admin1].filter(
    (part): part is string => typeof part === 'string' && part.trim().length > 0
  );
  const displayLabel = parts.join(', ') || clean;

  return {
    name: first.name ?? clean,
    admin1: first.admin1,
    country: first.country,
    latitude: first.latitude,
    longitude: first.longitude,
    displayLabel,
  };
}

export async function geocodeLocationFields(fields: {
  village?: string;
  district?: string;
  state?: string;
}): Promise<GeocodedPlace | null> {
  const village = fields.village?.trim() ?? '';
  const district = fields.district?.trim() ?? '';
  const state = fields.state?.trim() ?? '';

  const fullCombined = [village, district, state].filter(Boolean).join(', ');
  const candidates = [
    village,
    district,
    fullCombined,
    state,
  ].filter((item, idx, arr) => item.length > 0 && arr.indexOf(item) === idx);

  for (const query of candidates) {
    const found = await queryOpenMeteoGeocode(query);
    if (found) return found;
  }
  return null;
}

export async function fetchCurrentWeatherTemp(
  latitude: number,
  longitude: number
): Promise<number> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
    String(latitude)
  )}&longitude=${encodeURIComponent(String(longitude))}&current=temperature_2m`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Weather request failed (${res.status})`);
  }
  const data = (await res.json()) as {
    current?: { temperature_2m?: number };
  };
  const temp = data.current?.temperature_2m;
  if (typeof temp !== 'number' || !Number.isFinite(temp)) {
    throw new Error('Missing current temperature in response');
  }
  return Math.round(temp * 10) / 10;
}

export async function fetchLast24hMeanTemperature(
  latitude: number,
  longitude: number
): Promise<number> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
    String(latitude)
  )}&longitude=${encodeURIComponent(
    String(longitude)
  )}&hourly=temperature_2m&past_days=1`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Hourly weather request failed (${res.status})`);
  }

  const data = (await res.json()) as {
    hourly?: {
      time?: string[];
      temperature_2m?: Array<number | null>;
    };
  };

  const times = data.hourly?.time ?? [];
  const temps = data.hourly?.temperature_2m ?? [];
  const nowMs = Date.now();
  const dayAgoMs = nowMs - 24 * 3_600_000;

  const recent24: number[] = [];
  for (let i = 0; i < temps.length; i++) {
    const val = temps[i];
    if (typeof val !== 'number' || !Number.isFinite(val)) continue;
    const tStr = times[i];
    if (tStr) {
      const parsedMs = Date.parse(tStr.endsWith('Z') ? tStr : `${tStr}Z`);
      if (Number.isFinite(parsedMs) && parsedMs >= dayAgoMs && parsedMs <= nowMs + 3_600_000) {
        recent24.push(val);
      }
    }
  }

  let sample = recent24;
  if (sample.length === 0) {
    const valid = temps.filter(
      (v): v is number => typeof v === 'number' && Number.isFinite(v)
    );
    sample = valid.slice(0, 24);
  }

  if (sample.length === 0) {
    throw new Error('No hourly temperature values available');
  }

  const sum = sample.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / sample.length) * 10) / 10;
}

export function getDeviceGpsCoordinates(): Promise<{
  latitude: number;
  longitude: number;
}> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation unavailable'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          latitude: Number(pos.coords.latitude.toFixed(4)),
          longitude: Number(pos.coords.longitude.toFixed(4)),
        });
      },
      (err) => {
        reject(err);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300_000,
      }
    );
  });
}
