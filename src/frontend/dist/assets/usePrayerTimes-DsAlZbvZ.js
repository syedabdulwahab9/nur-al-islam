import { r as reactExports } from "./index-D9xzzaT0.js";
import { g as gregorianToHijri } from "./hijriCalendar-wUzKeVbb.js";
import { g as getLocationFromTimezone, c as calculatePrayerTimes } from "./prayerCalculator-BYwKL6gx.js";
const PRAYER_META = {
  fajr: { arabic: "الفجر", bg: "bg-fajr", emoji: "🌙" },
  sunrise: { arabic: "الشروق", bg: "bg-sunrise", emoji: "🌅" },
  dhuhr: { arabic: "الظهر", bg: "bg-dhuhr", emoji: "☀️" },
  asr: { arabic: "العصر", bg: "bg-asr", emoji: "🌤️" },
  maghrib: { arabic: "المغرب", bg: "bg-maghrib", emoji: "🌇" },
  isha: { arabic: "العشاء", bg: "bg-isha", emoji: "🌃" }
};
function timeToMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function usePrayerTimes() {
  const location = getLocationFromTimezone();
  const now = /* @__PURE__ */ new Date();
  const computed = calculatePrayerTimes(now, location.lat, location.lng);
  const prayers = Object.entries(computed).map(
    ([key, time]) => {
      var _a, _b, _c;
      return {
        key,
        name: key.charAt(0).toUpperCase() + key.slice(1),
        arabicName: ((_a = PRAYER_META[key]) == null ? void 0 : _a.arabic) ?? key,
        time,
        bgClass: ((_b = PRAYER_META[key]) == null ? void 0 : _b.bg) ?? "bg-dhuhr",
        emoji: ((_c = PRAYER_META[key]) == null ? void 0 : _c.emoji) ?? "🕌"
      };
    }
  );
  const [countdown, setCountdown] = reactExports.useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
    totalSeconds: 0
  });
  const [nextPrayer, setNextPrayer] = reactExports.useState(null);
  const [currentPeriod, setCurrentPeriod] = reactExports.useState("dhuhr");
  const hijriDate = gregorianToHijri(now);
  const intervalRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    function tick() {
      var _a, _b;
      const n = /* @__PURE__ */ new Date();
      const cur = calculatePrayerTimes(n, location.lat, location.lng);
      const pList = Object.entries(cur).map(([key, time]) => {
        var _a2, _b2, _c;
        return {
          key,
          name: key.charAt(0).toUpperCase() + key.slice(1),
          arabicName: ((_a2 = PRAYER_META[key]) == null ? void 0 : _a2.arabic) ?? key,
          time,
          bgClass: ((_b2 = PRAYER_META[key]) == null ? void 0 : _b2.bg) ?? "",
          emoji: ((_c = PRAYER_META[key]) == null ? void 0 : _c.emoji) ?? "🕌"
        };
      });
      const nowMinutes = n.getHours() * 60 + n.getMinutes() + n.getSeconds() / 60;
      let next = null;
      let period = "isha";
      for (let i = 0; i < pList.length; i++) {
        const pm = timeToMinutes(((_a = pList[i]) == null ? void 0 : _a.time) ?? "00:00");
        if (nowMinutes < pm) {
          next = pList[i] ?? null;
          period = i > 0 ? ((_b = pList[i - 1]) == null ? void 0 : _b.key) ?? "isha" : "isha";
          break;
        }
      }
      if (!next) {
        next = pList[0] ?? null;
      }
      setCurrentPeriod(period);
      setNextPrayer(next);
      if (next) {
        let targetMin = timeToMinutes(next.time);
        if (targetMin < nowMinutes) targetMin += 24 * 60;
        const diffSec = Math.round((targetMin - nowMinutes) * 60);
        const h = Math.floor(diffSec / 3600);
        const m = Math.floor(diffSec % 3600 / 60);
        const s = diffSec % 60;
        setCountdown({
          hours: pad(h),
          minutes: pad(m),
          seconds: pad(s),
          totalSeconds: diffSec
        });
      }
    }
    tick();
    intervalRef.current = setInterval(tick, 1e3);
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
    timezone: location.timezone
  };
}
export {
  usePrayerTimes as u
};
