import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSaveJournal } from "../hooks/useBackend";
import { usePrayerTimes } from "../hooks/usePrayerTimes";
import { gregorianToHijri } from "../lib/hijriCalendar";

const RAMADAN_QUOTES = [
  {
    text: "Whoever fasts in Ramadan out of faith and in hope of reward, his past sins will be forgiven.",
    source: "Sahih al-Bukhari & Muslim",
  },
  {
    text: "When Ramadan begins, the gates of Paradise are opened, the gates of Hell are closed, and the devils are chained.",
    source: "Sahih al-Bukhari",
  },
  {
    text: "Ramadan has come to you — a blessed month. Allah has made fasting it obligatory upon you.",
    source: "Sunan an-Nasa'i",
  },
  {
    text: "The best charity is that given in Ramadan.",
    source: "Tirmidhi — graded hasan",
  },
];

const DAILY_DEEDS = [
  { id: "quran", label: "Read Quran", arabic: "قراءة القرآن" },
  { id: "sadaqah", label: "Gave Sadaqah", arabic: "أعطيت الصدقة" },
  { id: "dua", label: "Made extra dua", arabic: "دعاء إضافي" },
  { id: "fed", label: "Fed someone", arabic: "أطعمت شخصاً" },
  { id: "dhikr", label: "Dhikr 100 times", arabic: "الذكر مئة مرة" },
];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function msToCountdown(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    h: pad(Math.floor(total / 3600)),
    m: pad(Math.floor((total % 3600) / 60)),
    s: pad(total % 60),
  };
}

export default function RamadanPage() {
  const { prayers, hijriDate } = usePrayerTimes();
  const today = new Date();
  const hijri = gregorianToHijri(today);
  const isRamadan = hijri.month === 9;

  const [taraweeh, setTaraweeh] = useState<Set<number>>(new Set());
  const [deeds, setDeeds] = useState<Set<string>>(new Set());
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [now, setNow] = useState(new Date());
  const saveJournal = useSaveJournal();

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(
      () => setQuoteIdx((i) => (i + 1) % RAMADAN_QUOTES.length),
      8000,
    );
    return () => clearInterval(t);
  }, []);

  const toggleTaraweeh = (n: number) =>
    setTaraweeh((p) => {
      const s = new Set(p);
      s.has(n) ? s.delete(n) : s.add(n);
      return s;
    });

  const toggleDeed = (id: string) =>
    setDeeds((p) => {
      const s = new Set(p);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });

  // Time until next Ramadan (rough estimate for non-Ramadan)
  const daysToRamadan = (() => {
    if (isRamadan) return 0;
    const monthsLeft = hijri.month < 9 ? 9 - hijri.month : 12 - hijri.month + 9;
    return Math.round(monthsLeft * 29.5);
  })();

  // Fajr and Maghrib countdowns
  const fajrEntry = prayers.find((p) => p.key === "fajr");
  const maghribEntry = prayers.find((p) => p.key === "maghrib");

  const timeToMs = (hhmm: string) => {
    const [h, m] = hhmm.split(":").map(Number);
    const target = new Date(now);
    target.setHours(h ?? 0, m ?? 0, 0, 0);
    if (target.getTime() < now.getTime()) target.setDate(target.getDate() + 1);
    return target.getTime() - now.getTime();
  };

  const suhoorCd = fajrEntry
    ? msToCountdown(timeToMs(fajrEntry.time))
    : { h: "--", m: "--", s: "--" };
  const iftarCd = maghribEntry
    ? msToCountdown(timeToMs(maghribEntry.time))
    : { h: "--", m: "--", s: "--" };

  // Laylatul Qadr odd nights in last 10
  const ODD_NIGHTS = [21, 23, 25, 27, 29];
  const currentNight = isRamadan ? (hijriDate?.day ?? 0) : 0;
  const remainingOdds = ODD_NIGHTS.filter((n) => n >= currentNight);

  return (
    <div className="min-h-screen" style={{ background: "var(--color-pearl)" }}>
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#0f2027 0%,#134d2a 40%,#C9A84C 100%)",
        }}
      >
        {["a", "b", "c", "d", "e", "f", "g", "h"].map((id, i) => (
          <div
            key={id}
            style={{
              width: 6 + i * 4,
              height: 6 + i * 4,
              background: "#C9A84C",
              borderRadius: "50%",
              top: `${10 + i * 10}%`,
              left: `${5 + i * 12}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-12 text-center">
          {isRamadan ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <p
                className="arabic-text text-5xl md:text-7xl animate-glow-pulse mb-3"
                style={{ color: "var(--color-gold)" }}
              >
                رمضان مبارك
              </p>
              <p className="text-2xl md:text-3xl font-bold text-white">
                Ramadan Mubarak
              </p>
              <p className="text-white/70 mt-2">
                {hijriDate.day} {hijriDate.monthName} {hijriDate.year} AH
              </p>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="text-white/60 text-sm mb-2 uppercase tracking-widest">
                Next Ramadan in approximately
              </p>
              <p
                className="text-6xl font-bold"
                style={{ color: "var(--color-gold)" }}
              >
                {daysToRamadan}
              </p>
              <p className="text-white text-xl">days</p>
              <p className="arabic-text text-3xl mt-4 text-white/80">
                رمضان كريم
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Suhoor & Iftar Timers */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2
            className="text-lg font-bold mb-4"
            style={{ color: "var(--color-emerald)" }}
          >
            Suhoor & Iftar Timers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Suhoor */}
            <div
              className="glass-card p-6 text-center"
              style={{
                background:
                  "linear-gradient(135deg,rgba(15,12,41,0.06),rgba(30,30,70,0.04))",
              }}
            >
              <p className="text-3xl mb-2">🌙</p>
              <p className="font-bold text-lg text-gray-700">Suhoor ends at</p>
              <p className="text-sm text-gray-500 mb-2">
                (Fajr: {fajrEntry?.time ?? "--:--"})
              </p>
              <div className="flex items-center justify-center gap-2">
                {([suhoorCd.h, suhoorCd.m, suhoorCd.s] as const).map((v, i) => (
                  <div
                    key={["sh", "sm", "ss"][i]}
                    className="flex items-center gap-1"
                  >
                    <span
                      className="text-3xl font-bold countdown-digit"
                      style={{ color: "var(--color-gold)" }}
                    >
                      {v}
                    </span>
                    {i < 2 && (
                      <span className="text-xl font-bold text-gray-400">:</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {/* Iftar */}
            <div
              className="glass-card p-6 text-center"
              style={{
                background:
                  "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(27,107,58,0.06))",
              }}
            >
              <p className="text-3xl mb-2">🌅</p>
              <p className="font-bold text-lg text-gray-700">Iftar at</p>
              <p className="text-sm text-gray-500 mb-2">
                (Maghrib: {maghribEntry?.time ?? "--:--"})
              </p>
              <div className="flex items-center justify-center gap-2">
                {([iftarCd.h, iftarCd.m, iftarCd.s] as const).map((v, i) => (
                  <div
                    key={["ih", "im", "is"][i]}
                    className="flex items-center gap-1"
                  >
                    <span
                      className="text-3xl font-bold countdown-digit"
                      style={{ color: "var(--color-emerald)" }}
                    >
                      {v}
                    </span>
                    {i < 2 && (
                      <span className="text-xl font-bold text-gray-400">:</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Taraweeh Tracker */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-bold"
                style={{ color: "var(--color-gold)" }}
              >
                Taraweeh Tracker
              </h2>
              <span
                className="text-sm font-semibold px-3 py-1 rounded-full"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  color: "var(--color-gold)",
                }}
              >
                {taraweeh.size}/20 rak'ahs
              </span>
            </div>
            <div className="grid grid-cols-10 gap-2">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                <motion.button
                  key={n}
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  data-ocid={`ramadan.taraweeh.${n}`}
                  onClick={() => toggleTaraweeh(n)}
                  className="aspect-square rounded-full flex items-center justify-center text-xs font-bold transition-smooth"
                  style={{
                    background: taraweeh.has(n)
                      ? "linear-gradient(135deg,#C9A84C,#E8C96D)"
                      : "rgba(201,168,76,0.1)",
                    color: taraweeh.has(n) ? "white" : "#C9A84C",
                    boxShadow: taraweeh.has(n)
                      ? "0 0 12px rgba(201,168,76,0.6)"
                      : "none",
                  }}
                >
                  {n}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Laylatul Qadr */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div
            className="glass-card p-6 text-center animate-glow-pulse"
            style={{
              background:
                "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(15,12,41,0.06))",
            }}
          >
            <p className="text-4xl mb-3">✨</p>
            <h2
              className="text-lg font-bold mb-1"
              style={{ color: "var(--color-gold)" }}
            >
              Laylatul Qadr
            </h2>
            <p
              className="arabic-text text-2xl mb-2"
              style={{ color: "var(--color-gold)" }}
            >
              لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ
            </p>
            <p className="text-sm text-gray-500 italic mb-4">
              "The Night of Power is better than a thousand months." — Quran
              97:3
            </p>
            {isRamadan ? (
              <>
                <p className="text-sm font-semibold text-gray-600 mb-3">
                  Remaining odd nights in last 10:
                </p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  {ODD_NIGHTS.map((n) => (
                    <motion.div
                      key={n}
                      animate={
                        remainingOdds.includes(n) ? { scale: [1, 1.05, 1] } : {}
                      }
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                      style={{
                        background: remainingOdds.includes(n)
                          ? "linear-gradient(135deg,#C9A84C,#E8C96D)"
                          : "rgba(0,0,0,0.05)",
                        color: remainingOdds.includes(n) ? "white" : "#999",
                        boxShadow: remainingOdds.includes(n)
                          ? "0 0 20px rgba(201,168,76,0.8)"
                          : "none",
                      }}
                    >
                      {n}
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  {remainingOdds.length} odd night
                  {remainingOdds.length !== 1 ? "s" : ""} remaining
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-500">
                Begin your spiritual journey in Ramadan to seek Laylatul Qadr.
              </p>
            )}
          </div>
        </motion.section>

        {/* Daily Good Deeds */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="glass-card p-6">
            <h2
              className="text-lg font-bold mb-4"
              style={{ color: "var(--color-emerald)" }}
            >
              Daily Good Deeds
            </h2>
            <div className="space-y-3">
              {DAILY_DEEDS.map((deed, _i) => {
                const done = deeds.has(deed.id);
                return (
                  <motion.button
                    key={deed.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    data-ocid={`ramadan.deed.${deed.id}`}
                    onClick={() => toggleDeed(deed.id)}
                    className={`w-full flex items-center gap-4 p-3 rounded-xl text-left transition-smooth ${
                      done ? "bg-emerald-50" : "hover:bg-amber-50"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-smooth ${
                        done ? "bg-emerald-500" : "border-2 border-gray-300"
                      }`}
                      style={
                        done
                          ? { boxShadow: "0 0 10px rgba(27,107,58,0.4)" }
                          : {}
                      }
                    >
                      {done && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-white text-sm font-bold"
                        >
                          ✓
                        </motion.span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p
                        className={`font-semibold text-sm ${done ? "text-emerald-700" : "text-gray-700"}`}
                      >
                        {deed.label}
                      </p>
                      <p
                        className="arabic-sm"
                        style={{
                          color: "var(--color-gold)",
                          fontSize: "0.95em",
                        }}
                      >
                        {deed.arabic}
                      </p>
                    </div>
                    {done && <span className="text-lg">✨</span>}
                  </motion.button>
                );
              })}
            </div>
            <button
              type="button"
              data-ocid="ramadan.deeds.save_button"
              onClick={() =>
                saveJournal.mutate({
                  entryText: `Ramadan deeds: ${Array.from(deeds).join(", ")}`,
                  mood: "grateful",
                })
              }
              disabled={deeds.size === 0}
              className="mt-4 w-full btn-emerald justify-center disabled:opacity-40"
            >
              Save Today's Deeds
            </button>
          </div>
        </motion.section>

        {/* Inspirational Quote */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div
            className="glass-card p-6 text-center"
            style={{
              background:
                "linear-gradient(135deg,rgba(201,168,76,0.06),rgba(27,107,58,0.06))",
            }}
          >
            <p className="text-3xl mb-4">🕌</p>
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-gray-700 italic mb-2 leading-relaxed">
                  \"{RAMADAN_QUOTES[quoteIdx]?.text}\"
                </p>
                <p className="text-xs text-amber-700 font-semibold">
                  {RAMADAN_QUOTES[quoteIdx]?.source}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
