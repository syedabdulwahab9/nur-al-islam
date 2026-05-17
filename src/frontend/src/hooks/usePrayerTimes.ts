import { useEffect, useRef, useState } from "react";
import { type HijriDate, gregorianToHijri } from "../lib/hijriCalendar";
import {
  calculatePrayerTimes,
  getLocationFromTimezone,
} from "../lib/prayerCalculator";

export interface PrayerEntry {
  key: string;
  name: string;
  arabicName: string;
  time: string; // HH:MM
  bgClass: string;
  emoji: string;
}

export interface Countdown {
  hours: string;
  minutes: string;
  seconds: string;
  totalSeconds: number;
}

export interface UsePrayerTimesResult {
  prayers: PrayerEntry[];
  nextPrayer: PrayerEntry | null;
  countdown: Countdown;
  currentPeriod: string;
  hijriDate: HijriDate;
  city: string;
  timezone: string;
}

const PRAYER_META: Record<
  string,
  { arabic: string; bg: string; emoji: string }
> = {
  fajr: { arabic: "الفجر", bg: "bg-fajr", emoji: "🌙" },
  sunrise: { arabic: "الشروق", bg: "bg-sunrise", emoji: "🌅" },
  dhuhr: { arabic: "الظهر", bg: "bg-dhuhr", emoji: "☀️" },
  asr: { arabic: "العصر", bg: "bg-asr", emoji: "🌤️" },
  maghrib: { arabic: "المغرب", bg: "bg-maghrib", emoji: "🌇" },
  isha: { arabic: "العشاء", bg: "bg-isha", emoji: "🌃" },
};

function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function usePrayerTimes(): UsePrayerTimesResult {
  const location = getLocationFromTimezone();
  const now = new Date();
  const computed = calculatePrayerTimes(now, location.lat, location.lng);

  const prayers: PrayerEntry[] = Object.entries(computed).map(
    ([key, time]) => ({
      key,
      name: key.charAt(0).toUpperCase() + key.slice(1),
      arabicName: PRAYER_META[key]?.arabic ?? key,
      time: time as string,
      bgClass: PRAYER_META[key]?.bg ?? "bg-dhuhr",
      emoji: PRAYER_META[key]?.emoji ?? "🕌",
    }),
  );

  const [countdown, setCountdown] = useState<Countdown>({
    hours: "00",
    minutes: "00",
    seconds: "00",
    totalSeconds: 0,
  });
  const [nextPrayer, setNextPrayer] = useState<PrayerEntry | null>(null);
  const [currentPeriod, setCurrentPeriod] = useState<string>("dhuhr");
  const hijriDate: HijriDate = gregorianToHijri(now);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    function tick() {
      const n = new Date();
      const cur = calculatePrayerTimes(n, location.lat, location.lng);
      const pList: PrayerEntry[] = Object.entries(cur).map(([key, time]) => ({
        key,
        name: key.charAt(0).toUpperCase() + key.slice(1),
        arabicName: PRAYER_META[key]?.arabic ?? key,
        time: time as string,
        bgClass: PRAYER_META[key]?.bg ?? "",
        emoji: PRAYER_META[key]?.emoji ?? "🕌",
      }));

      const nowMinutes =
        n.getHours() * 60 + n.getMinutes() + n.getSeconds() / 60;

      // Determine current period & next prayer
      let next: PrayerEntry | null = null;
      let period = "isha";
      for (let i = 0; i < pList.length; i++) {
        const pm = timeToMinutes(pList[i]?.time ?? "00:00");
        if (nowMinutes < pm) {
          next = pList[i] ?? null;
          period = i > 0 ? (pList[i - 1]?.key ?? "isha") : "isha";
          break;
        }
      }
      // If past isha, next is fajr
      if (!next) {
        next = pList[0] ?? null; // fajr next day
      }

      setCurrentPeriod(period);
      setNextPrayer(next);

      // Countdown to next prayer
      if (next) {
        let targetMin = timeToMinutes(next.time);
        if (targetMin < nowMinutes) targetMin += 24 * 60; // next day
        const diffSec = Math.round((targetMin - nowMinutes) * 60);
        const h = Math.floor(diffSec / 3600);
        const m = Math.floor((diffSec % 3600) / 60);
        const s = diffSec % 60;
        setCountdown({
          hours: pad(h),
          minutes: pad(m),
          seconds: pad(s),
          totalSeconds: diffSec,
        });
      }
    }

    tick();
    intervalRef.current = setInterval(tick, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [location.lat, location.lng]);

  return {
    prayers,
    nextPrayer,
    countdown,
    currentPeriod,
    hijriDate,
    city: location.city,
    timezone: location.timezone,
  };
}
