// Muslim World League (MWL) prayer time calculation algorithm
// Uses Intl.DateTimeFormat to detect timezone, maps to lat/lng

const TIMEZONE_COORDS: Record<
  string,
  { lat: number; lng: number; city: string }
> = {
  "America/New_York": { lat: 40.71, lng: -74.01, city: "New York" },
  "America/Chicago": { lat: 41.85, lng: -87.65, city: "Chicago" },
  "America/Denver": { lat: 39.74, lng: -104.98, city: "Denver" },
  "America/Los_Angeles": { lat: 34.05, lng: -118.24, city: "Los Angeles" },
  "America/Toronto": { lat: 43.65, lng: -79.38, city: "Toronto" },
  "America/Vancouver": { lat: 49.25, lng: -123.12, city: "Vancouver" },
  "America/Mexico_City": { lat: 19.43, lng: -99.13, city: "Mexico City" },
  "America/Sao_Paulo": { lat: -23.55, lng: -46.63, city: "São Paulo" },
  "America/Buenos_Aires": { lat: -34.6, lng: -58.38, city: "Buenos Aires" },
  "Europe/London": { lat: 51.51, lng: -0.13, city: "London" },
  "Europe/Paris": { lat: 48.85, lng: 2.35, city: "Paris" },
  "Europe/Berlin": { lat: 52.52, lng: 13.41, city: "Berlin" },
  "Europe/Rome": { lat: 41.9, lng: 12.5, city: "Rome" },
  "Europe/Madrid": { lat: 40.42, lng: -3.7, city: "Madrid" },
  "Europe/Amsterdam": { lat: 52.37, lng: 4.9, city: "Amsterdam" },
  "Europe/Moscow": { lat: 55.75, lng: 37.62, city: "Moscow" },
  "Europe/Istanbul": { lat: 41.01, lng: 28.95, city: "Istanbul" },
  "Asia/Karachi": { lat: 24.86, lng: 67.01, city: "Karachi" },
  "Asia/Kolkata": { lat: 28.67, lng: 77.23, city: "New Delhi" },
  "Asia/Dhaka": { lat: 23.72, lng: 90.41, city: "Dhaka" },
  "Asia/Colombo": { lat: 6.93, lng: 79.86, city: "Colombo" },
  "Asia/Kabul": { lat: 34.52, lng: 69.18, city: "Kabul" },
  "Asia/Tehran": { lat: 35.69, lng: 51.42, city: "Tehran" },
  "Asia/Baghdad": { lat: 33.34, lng: 44.4, city: "Baghdad" },
  "Asia/Riyadh": { lat: 24.69, lng: 46.72, city: "Riyadh" },
  "Asia/Kuwait": { lat: 29.37, lng: 47.98, city: "Kuwait City" },
  "Asia/Dubai": { lat: 25.2, lng: 55.27, city: "Dubai" },
  "Asia/Muscat": { lat: 23.58, lng: 58.59, city: "Muscat" },
  "Asia/Qatar": { lat: 25.29, lng: 51.53, city: "Doha" },
  "Asia/Bahrain": { lat: 26.22, lng: 50.59, city: "Manama" },
  "Asia/Aden": { lat: 12.78, lng: 45.04, city: "Aden" },
  "Asia/Amman": { lat: 31.96, lng: 35.95, city: "Amman" },
  "Asia/Beirut": { lat: 33.89, lng: 35.5, city: "Beirut" },
  "Asia/Damascus": { lat: 33.51, lng: 36.29, city: "Damascus" },
  "Asia/Jerusalem": { lat: 31.77, lng: 35.22, city: "Jerusalem" },
  "Asia/Cairo": { lat: 30.06, lng: 31.25, city: "Cairo" },
  "Africa/Cairo": { lat: 30.06, lng: 31.25, city: "Cairo" },
  "Africa/Lagos": { lat: 6.45, lng: 3.47, city: "Lagos" },
  "Africa/Nairobi": { lat: -1.29, lng: 36.82, city: "Nairobi" },
  "Africa/Casablanca": { lat: 33.59, lng: -7.62, city: "Casablanca" },
  "Africa/Tunis": { lat: 36.82, lng: 10.17, city: "Tunis" },
  "Africa/Algiers": { lat: 36.74, lng: 3.06, city: "Algiers" },
  "Africa/Tripoli": { lat: 32.9, lng: 13.18, city: "Tripoli" },
  "Africa/Khartoum": { lat: 15.56, lng: 32.53, city: "Khartoum" },
  "Asia/Kuala_Lumpur": { lat: 3.15, lng: 101.7, city: "Kuala Lumpur" },
  "Asia/Singapore": { lat: 1.35, lng: 103.82, city: "Singapore" },
  "Asia/Jakarta": { lat: -6.21, lng: 106.85, city: "Jakarta" },
  "Asia/Tokyo": { lat: 35.69, lng: 139.69, city: "Tokyo" },
  "Asia/Seoul": { lat: 37.57, lng: 126.98, city: "Seoul" },
  "Australia/Sydney": { lat: -33.87, lng: 151.21, city: "Sydney" },
  "Australia/Melbourne": { lat: -37.81, lng: 144.96, city: "Melbourne" },
  "Pacific/Auckland": { lat: -36.86, lng: 174.77, city: "Auckland" },
};

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}
function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}
function fixAngle(a: number): number {
  return a - 360 * Math.floor(a / 360);
}
function fixHour(a: number): number {
  return a - 24 * Math.floor(a / 24);
}

function computeSunPosition(jd: number) {
  const D = jd - 2451545.0;
  const g = toRad(fixAngle(357.529 + 0.98560028 * D));
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = toRad(fixAngle(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)));
  const e = toRad(23.439 - 0.00000036 * D);
  const RA = toDeg(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L))) / 15;
  const declination = toDeg(Math.asin(Math.sin(e) * Math.sin(L)));
  const eqt = q / 15 - fixHour(RA);
  return { declination, eqt };
}

function julianDate(date: Date): number {
  const Y = date.getFullYear();
  const M = date.getMonth() + 1;
  const D = date.getDate();
  if (M <= 2)
    return (
      Math.floor(365.25 * (Y + 4716)) +
      Math.floor(30.6001 * (M + 13)) +
      D -
      1524.5
    );
  return (
    Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + D - 1524.5
  );
}

function computePrayerAngle(angle: number, lat: number, decl: number): number {
  const a =
    -Math.sin(toRad(angle)) - Math.sin(toRad(lat)) * Math.sin(toRad(decl));
  const b = Math.cos(toRad(lat)) * Math.cos(toRad(decl));
  return (1 / 15) * toDeg(Math.acos(a / b));
}

function asrTime(factor: number, lat: number, decl: number): number {
  const target = toDeg(
    Math.atan(1 / (factor + Math.tan(Math.abs(toRad(lat - decl))))),
  );
  return computePrayerAngle(-target, lat, decl);
}

export interface ComputedPrayers {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export interface PrayerCoords {
  lat: number;
  lng: number;
  city: string;
  timezone: string;
}

export function getLocationFromTimezone(): PrayerCoords {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const found = TIMEZONE_COORDS[tz];
  if (found) return { ...found, timezone: tz };
  // Fallback: scan for partial match
  for (const [key, val] of Object.entries(TIMEZONE_COORDS)) {
    if (tz.includes(key.split("/")[1] ?? "")) return { ...val, timezone: tz };
  }
  return { lat: 21.42, lng: 39.82, city: "Makkah", timezone: tz };
}

export function calculatePrayerTimes(
  date: Date,
  lat: number,
  lng: number,
): ComputedPrayers {
  const jd = julianDate(date);
  const { declination, eqt } = computeSunPosition(jd);
  const tzOffset = -date.getTimezoneOffset() / 60;
  const noon = 12 - lng / 15 - eqt + tzOffset;

  const fajrT = noon - computePrayerAngle(18, lat, declination);
  const sunriseT = noon - computePrayerAngle(0.833, lat, declination);
  const asrT = noon + asrTime(1, lat, declination);
  const maghribT = noon + computePrayerAngle(0.833, lat, declination);
  const ishaT = noon + computePrayerAngle(17, lat, declination);

  const toTime = (h: number): string => {
    const total = ((h % 24) + 24) % 24;
    const hrs = Math.floor(total);
    const mins = Math.floor((total - hrs) * 60);
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  };

  return {
    fajr: toTime(fajrT),
    sunrise: toTime(sunriseT),
    dhuhr: toTime(noon),
    asr: toTime(asrT),
    maghrib: toTime(maghribT),
    isha: toTime(ishaT),
  };
}
