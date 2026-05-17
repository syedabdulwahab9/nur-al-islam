import { Calendar, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { HIJRI_MONTHS, gregorianToHijri } from "../lib/hijriCalendar";

// ─── Types ────────────────────────────────────────────────────────────────────
interface CalendarDay {
  date: Date;
  gregorianDay: number;
  hijriDay: number;
  hijriMonth: number;
  hijriYear: number;
  hijriMonthName: string;
  isToday: boolean;
  isCurrentMonth: boolean;
  holyClass: string | null;
  holyLabel: string | null;
}

interface IslamicEvent {
  name: string;
  arabicName: string;
  hijriMonth: number;
  hijriDay: number;
  color: string;
  icon: string;
}

// ─── Islamic events ───────────────────────────────────────────────────────────
const ISLAMIC_EVENTS: IslamicEvent[] = [
  {
    name: "Muharram",
    arabicName: "مُحَرَّم",
    hijriMonth: 1,
    hijriDay: 1,
    color: "var(--color-sky)",
    icon: "🌙",
  },
  {
    name: "Mawlid al-Nabi ﷺ",
    arabicName: "المولد النبوي",
    hijriMonth: 3,
    hijriDay: 12,
    color: "var(--color-sky)",
    icon: "⭐",
  },
  {
    name: "Isra & Mi'raj",
    arabicName: "الإسراء والمعراج",
    hijriMonth: 7,
    hijriDay: 27,
    color: "#b48aff",
    icon: "✨",
  },
  {
    name: "Start of Ramadan",
    arabicName: "بداية رمضان",
    hijriMonth: 9,
    hijriDay: 1,
    color: "var(--color-emerald-light)",
    icon: "🌙",
  },
  {
    name: "Laylat al-Qadr",
    arabicName: "ليلة القدر",
    hijriMonth: 9,
    hijriDay: 27,
    color: "var(--color-gold)",
    icon: "✦",
  },
  {
    name: "Eid al-Fitr",
    arabicName: "عيد الفطر",
    hijriMonth: 10,
    hijriDay: 1,
    color: "var(--color-gold)",
    icon: "🎉",
  },
  {
    name: "Day of Arafah",
    arabicName: "يوم عرفة",
    hijriMonth: 12,
    hijriDay: 9,
    color: "var(--color-emerald)",
    icon: "🕋",
  },
  {
    name: "Eid al-Adha",
    arabicName: "عيد الأضحى",
    hijriMonth: 12,
    hijriDay: 10,
    color: "var(--color-gold)",
    icon: "🎊",
  },
];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES_AR = [
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

// ─── Holy day detection ───────────────────────────────────────────────────────
function getHolyClass(
  hMonth: number,
  hDay: number,
): { cls: string | null; label: string | null } {
  if (hMonth === 9)
    return { cls: "bg-emerald-50 border-emerald-200", label: "Ramadan" };
  if (hMonth === 10 && hDay === 1)
    return {
      cls: "bg-amber-50 border-amber-300 ring-1 ring-amber-400",
      label: "Eid al-Fitr",
    };
  if (hMonth === 12 && hDay === 10)
    return {
      cls: "bg-amber-50 border-amber-300 ring-1 ring-amber-400",
      label: "Eid al-Adha",
    };
  if (hMonth === 12 && hDay === 9)
    return { cls: "border-2 border-emerald-400", label: "Day of Arafah" };
  if (hMonth === 3 && hDay === 12)
    return { cls: "bg-sky-50 border-sky-300", label: "Mawlid" };
  if ([13, 14, 15].includes(hDay))
    return { cls: "bg-slate-50 border-slate-200", label: "White Day" };
  return { cls: null, label: null };
}

// ─── Build calendar grid ──────────────────────────────────────────────────────
function buildCalendarGrid(year: number, month: number): CalendarDay[] {
  const today = new Date();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay();

  const days: CalendarDay[] = [];

  // Pad start
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = new Date(year, month, -i);
    const h = gregorianToHijri(d);
    const { cls, label } = getHolyClass(h.month, h.day);
    days.push({
      date: d,
      gregorianDay: d.getDate(),
      hijriDay: h.day,
      hijriMonth: h.month,
      hijriYear: h.year,
      hijriMonthName: h.monthName,
      isToday: false,
      isCurrentMonth: false,
      holyClass: cls,
      holyLabel: label,
    });
  }

  // Current month
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d);
    const h = gregorianToHijri(date);
    const { cls, label } = getHolyClass(h.month, h.day);
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
    days.push({
      date,
      gregorianDay: d,
      hijriDay: h.day,
      hijriMonth: h.month,
      hijriYear: h.year,
      hijriMonthName: h.monthName,
      isToday,
      isCurrentMonth: true,
      holyClass: cls,
      holyLabel: label,
    });
  }

  // Pad end
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    const d = new Date(year, month + 1, i);
    const h = gregorianToHijri(d);
    const { cls, label } = getHolyClass(h.month, h.day);
    days.push({
      date: d,
      gregorianDay: d.getDate(),
      hijriDay: h.day,
      hijriMonth: h.month,
      hijriYear: h.year,
      hijriMonthName: h.monthName,
      isToday: false,
      isCurrentMonth: false,
      holyClass: cls,
      holyLabel: label,
    });
  }

  return days;
}

// ─── Upcoming Islamic events (next 5) ─────────────────────────────────────────
function getUpcomingEvents(): {
  name: string;
  arabicName: string;
  icon: string;
  color: string;
  date: Date;
  hijriStr: string;
}[] {
  const today = new Date();
  const results: {
    name: string;
    arabicName: string;
    icon: string;
    color: string;
    date: Date;
    hijriStr: string;
    diff: number;
  }[] = [];

  for (let i = 0; i < 400; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const h = gregorianToHijri(d);
    for (const ev of ISLAMIC_EVENTS) {
      if (ev.hijriMonth === h.month && ev.hijriDay === h.day) {
        const alreadyAdded = results.some(
          (r) => r.name === ev.name && Math.abs(r.diff - i) < 360,
        );
        if (!alreadyAdded) {
          results.push({
            name: ev.name,
            arabicName: ev.arabicName,
            icon: ev.icon,
            color: ev.color,
            date: d,
            hijriStr: `${ev.hijriDay} ${HIJRI_MONTHS[ev.hijriMonth - 1]?.en}`,
            diff: i,
          });
        }
      }
    }
    if (results.length >= 5) break;
  }

  return results.map(({ diff: _diff, ...r }) => r);
}

// ─── Today flip card ──────────────────────────────────────────────────────────
function TodayFlipCard() {
  const [flipped, setFlipped] = useState(false);
  const today = new Date();
  const hijri = gregorianToHijri(today);
  const gregStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <button
      type="button"
      className="perspective cursor-pointer select-none mx-auto"
      style={{
        width: "100%",
        maxWidth: 420,
        height: 180,
        background: "transparent",
        border: "none",
        padding: 0,
      }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          position: "relative",
          width: "100%",
          height: "100%",
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Front — Hijri */}
        <div
          className="glass-card-strong absolute inset-0 flex flex-col items-center justify-center gap-2"
          style={{ backfaceVisibility: "hidden" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-gold)" }}
          >
            Hijri Date
          </p>
          <p
            className="arabic-text"
            style={{ color: "var(--color-emerald)", fontSize: "1.8rem" }}
          >
            {hijri.arabicFormatted}
          </p>
          <p className="text-sm" style={{ color: "#666" }}>
            {hijri.formatted}
          </p>
          <p className="text-xs mt-1" style={{ color: "#bbb" }}>
            Tap to see Gregorian →
          </p>
        </div>
        {/* Back — Gregorian */}
        <div
          className="glass-card-strong absolute inset-0 flex flex-col items-center justify-center gap-2"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-sky)" }}
          >
            Gregorian Date
          </p>
          <p className="text-2xl font-bold" style={{ color: "#333" }}>
            {gregStr}
          </p>
          <p className="text-xs mt-1" style={{ color: "#bbb" }}>
            ← Tap to see Hijri
          </p>
        </div>
      </motion.div>
    </button>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function CalendarPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [converterInput, setConverterInput] = useState("");
  const [converterResult, setConverterResult] = useState<ReturnType<
    typeof gregorianToHijri
  > | null>(null);

  const calYear = currentMonth.getFullYear();
  const calMonth = currentMonth.getMonth();

  const calDays = useMemo(
    () => buildCalendarGrid(calYear, calMonth),
    [calYear, calMonth],
  );
  const upcomingEvents = useMemo(() => getUpcomingEvents(), []);

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const hijriMonthInfo = useMemo(() => {
    const midDate = new Date(calYear, calMonth, 15);
    return gregorianToHijri(midDate);
  }, [calYear, calMonth]);

  const navigate = (dir: 1 | -1) => {
    setSlideDir(dir);
    setCurrentMonth((m) => new Date(m.getFullYear(), m.getMonth() + dir, 1));
  };

  const handleConvert = () => {
    if (!converterInput) return;
    const d = new Date(converterInput);
    if (!Number.isNaN(d.getTime())) {
      setConverterResult(gregorianToHijri(d));
    }
  };

  const resetConverter = () => {
    setConverterInput("");
    setConverterResult(null);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, #FAFAF8 0%, rgba(135,206,235,0.08) 40%, rgba(201,168,76,0.06) 100%)",
      }}
    >
      {/* ── Background decorations ── */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute top-10 left-1/4 w-80 h-80 rounded-full opacity-8 animate-morph"
          style={{
            background:
              "radial-gradient(circle, var(--color-sky) 0%, transparent 70%)",
            animationDelay: "1s",
          }}
        />
        <div
          className="absolute bottom-20 right-1/4 w-64 h-64 rounded-full opacity-8 animate-morph"
          style={{
            background:
              "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* ── Header ── */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.p
            className="arabic-text mb-2"
            style={{ fontSize: "2rem", color: "var(--color-gold)" }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            التقويم الإسلامي
          </motion.p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gold-gradient">
            Islamic Calendar
          </h1>
          <p className="text-sm mt-2" style={{ color: "#888" }}>
            Hijri &amp; Gregorian dual calendar with Islamic events
          </p>
          <div className="divider-gold mt-4" />
        </motion.div>

        {/* ── Today flip card ── */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <TodayFlipCard />
        </motion.div>

        {/* ── Calendar section ── */}
        <motion.div
          className="glass-card-strong p-5 sm:p-7 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-5">
            <motion.button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-outline-gold p-2.5 rounded-xl"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              data-ocid="calendar.pagination_prev"
            >
              <ChevronLeft size={18} />
            </motion.button>

            <div className="text-center">
              <motion.h2
                key={monthLabel}
                className="text-xl font-bold"
                style={{ color: "#333" }}
                initial={{ opacity: 0, y: slideDir * 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {monthLabel}
              </motion.h2>
              <motion.p
                key={hijriMonthInfo.arabicMonthName}
                className="arabic-sm text-xs"
                style={{ color: "var(--color-gold)" }}
                initial={{ opacity: 0, y: slideDir * 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
              >
                {hijriMonthInfo.arabicMonthName} {hijriMonthInfo.year} هـ
              </motion.p>
            </div>

            <motion.button
              type="button"
              onClick={() => navigate(1)}
              className="btn-outline-gold p-2.5 rounded-xl"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              data-ocid="calendar.pagination_next"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAY_NAMES.map((d, i) => (
              <div key={d} className="text-center py-1">
                <p
                  className="text-xs font-bold"
                  style={{ color: i === 5 ? "var(--color-emerald)" : "#666" }}
                >
                  {d}
                </p>
                <p
                  className="text-xs arabic-sm"
                  style={{
                    color: i === 5 ? "var(--color-emerald)" : "#bbb",
                    fontSize: "0.6rem",
                  }}
                >
                  {DAY_NAMES_AR[i]}
                </p>
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${calYear}-${calMonth}`}
              className="grid grid-cols-7 gap-0.5"
              initial={{ opacity: 0, x: slideDir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDir * -40 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              {calDays.map((day, idx) => (
                <motion.div
                  key={`${day.date.toISOString()}-${idx}`}
                  className={[
                    "relative p-1 sm:p-1.5 rounded-lg text-center cursor-default transition-smooth",
                    day.isCurrentMonth ? "" : "opacity-30",
                    day.holyClass ?? "",
                    day.isToday ? "ring-2 ring-offset-1" : "",
                  ].join(" ")}
                  onClick={() => {}}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                    }
                  }}
                  style={{
                    minHeight: 52,
                    outline: day.isToday
                      ? "2px solid var(--color-gold)"
                      : undefined,
                    outlineOffset: day.isToday ? "1px" : undefined,
                    background: day.isToday
                      ? "linear-gradient(135deg, rgba(201,168,76,0.25), rgba(27,107,58,0.15))"
                      : day.holyClass
                        ? undefined
                        : "transparent",
                    border: day.isToday
                      ? "2px solid var(--color-gold)"
                      : day.holyClass
                        ? undefined
                        : "none",
                    boxShadow: day.isToday
                      ? "0 0 12px rgba(201,168,76,0.4)"
                      : "none",
                  }}
                  whileHover={day.isCurrentMonth ? { scale: 1.06 } : {}}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: day.isCurrentMonth ? 1 : 0.3, scale: 1 }}
                  transition={{ delay: idx * 0.005, duration: 0.25 }}
                  title={day.holyLabel ?? undefined}
                  data-ocid={
                    day.isCurrentMonth ? `calendar.item.${idx + 1}` : undefined
                  }
                >
                  <p
                    className="text-xs sm:text-sm font-bold leading-none"
                    style={{
                      color: day.isToday
                        ? "var(--color-gold)"
                        : day.isCurrentMonth
                          ? "#333"
                          : "#aaa",
                    }}
                  >
                    {day.gregorianDay}
                  </p>
                  <p
                    className="text-xs leading-none mt-0.5"
                    style={{
                      color: day.isToday ? "var(--color-emerald)" : "#999",
                      fontSize: "0.6rem",
                    }}
                  >
                    {day.hijriDay}
                  </p>
                  {day.holyLabel && (
                    <div
                      className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                      style={{ background: "var(--color-gold)" }}
                    />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Legend */}
          <div
            className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-dashed"
            style={{ borderColor: "rgba(201,168,76,0.2)" }}
          >
            {[
              { color: "#dcfce7", border: "#bbf7d0", label: "Ramadan" },
              { color: "#fef3c7", border: "#fcd34d", label: "Eid Days" },
              { color: "#e0f2fe", border: "#7dd3fc", label: "Mawlid" },
              { color: "#f1f5f9", border: "#cbd5e1", label: "White Days" },
            ].map((leg) => (
              <div key={leg.label} className="flex items-center gap-1.5">
                <div
                  className="w-3 h-3 rounded-sm border"
                  style={{ background: leg.color, borderColor: leg.border }}
                />
                <span className="text-xs" style={{ color: "#888" }}>
                  {leg.label}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-1.5">
              <div
                className="w-3 h-3 rounded-sm border-2"
                style={{ borderColor: "var(--color-emerald)" }}
              />
              <span className="text-xs" style={{ color: "#888" }}>
                Arafah
              </span>
            </div>
          </div>
        </motion.div>

        {/* ── Two-column section: upcoming events + converter ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Events */}
          <motion.div
            className="glass-card p-5"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <Calendar size={18} style={{ color: "var(--color-gold)" }} />
              <h3 className="font-bold text-base" style={{ color: "#333" }}>
                Upcoming Islamic Events
              </h3>
            </div>
            <div className="space-y-3" data-ocid="calendar.list">
              {upcomingEvents.map((ev, i) => (
                <motion.div
                  key={ev.name}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.65)",
                    border: "1px solid rgba(201,168,76,0.15)",
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                  data-ocid={`calendar.event.item.${i + 1}`}
                >
                  <span className="text-2xl">{ev.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold truncate"
                      style={{ color: "#333" }}
                    >
                      {ev.name}
                    </p>
                    <p
                      className="arabic-sm"
                      style={{ fontSize: "0.8rem", color: "var(--color-gold)" }}
                    >
                      {ev.arabicName}
                    </p>
                    <p className="text-xs" style={{ color: "#888" }}>
                      {ev.date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}{" "}
                      · {ev.hijriStr}
                    </p>
                  </div>
                  <div
                    className="w-2 h-8 rounded-full flex-shrink-0"
                    style={{ background: ev.color }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hijri Date Converter */}
          <motion.div
            className="glass-card p-5"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <RotateCcw size={18} style={{ color: "var(--color-emerald)" }} />
              <h3 className="font-bold text-base" style={{ color: "#333" }}>
                Hijri Date Converter
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="gregorian-date-input"
                  className="text-xs font-semibold mb-1 block"
                  style={{ color: "#666" }}
                >
                  Enter Gregorian Date
                </label>
                <input
                  id="gregorian-date-input"
                  type="date"
                  value={converterInput}
                  onChange={(e) => {
                    setConverterInput(e.target.value);
                    setConverterResult(null);
                  }}
                  className="w-full glass-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-gold)] rounded-xl"
                  style={{ border: "1.5px solid rgba(201,168,76,0.3)" }}
                  data-ocid="calendar.converter_input"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleConvert}
                  className="btn-gold flex-1 py-2.5 text-sm justify-center"
                  data-ocid="calendar.converter_submit_button"
                >
                  Convert to Hijri
                </button>
                {converterResult && (
                  <button
                    type="button"
                    onClick={resetConverter}
                    className="btn-outline-gold px-3 py-2.5 rounded-xl"
                    data-ocid="calendar.converter_reset_button"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
              </div>

              <AnimatePresence>
                {converterResult && (
                  <motion.div
                    className="glass-card-strong p-4 rounded-2xl text-center"
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    transition={{ duration: 0.35 }}
                    data-ocid="calendar.converter_result"
                  >
                    <p
                      className="arabic-text mb-1 animate-breathe"
                      style={{ color: "var(--color-gold)", fontSize: "1.5rem" }}
                    >
                      {converterResult.arabicFormatted}
                    </p>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "#444" }}
                    >
                      {converterResult.formatted}
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--color-emerald)" }}
                    >
                      {converterResult.monthName} —{" "}
                      {converterResult.arabicMonthName}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {!converterResult && (
                <motion.p
                  className="text-center text-xs"
                  style={{ color: "#bbb" }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                >
                  Select any Gregorian date to instantly see the Hijri
                  equivalent
                </motion.p>
              )}
            </div>
          </motion.div>
        </div>

        {/* ── Footer decoration ── */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
              }}
            />
            <span
              className="arabic-text"
              style={{ color: "var(--color-gold)", fontSize: "1.2rem" }}
            >
              ☾ ✦ ☾
            </span>
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
              }}
            />
          </div>
          <p className="text-xs" style={{ color: "#aaa" }}>
            Islamic calendar dates are approximate based on astronomical
            calculations
          </p>
        </motion.div>
      </div>
    </div>
  );
}
