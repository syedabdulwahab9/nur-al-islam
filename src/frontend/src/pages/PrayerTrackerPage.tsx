import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ── Types ─────────────────────────────────────────────────────────────
type PrayerStatus = "on-time" | "late" | "missed" | "unlogged";
type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
type DayLog = Record<PrayerName, PrayerStatus>;

const PRAYERS: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
const PRAYER_ARABIC: Record<PrayerName, string> = {
  Fajr: "الفجر",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

// ── Mock data helper ──────────────────────────────────────────────────
function buildMockLogs(): Record<string, DayLog> {
  const logs: Record<string, DayLog> = {};
  const today = new Date();
  const statuses: PrayerStatus[] = [
    "on-time",
    "on-time",
    "on-time",
    "late",
    "missed",
  ];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const day: Partial<DayLog> = {};
    for (const p of PRAYERS) {
      day[p] = statuses[Math.floor(Math.random() * statuses.length)];
    }
    logs[key] = day as DayLog;
  }
  return logs;
}

const MOCK_LOGS = buildMockLogs();

// ── Status meta ───────────────────────────────────────────────────────
const STATUS_META: Record<
  PrayerStatus,
  { label: string; icon: string; color: string; bg: string }
> = {
  "on-time": {
    label: "On Time",
    icon: "✓",
    color: "#1B6B3A",
    bg: "rgba(27,107,58,0.15)",
  },
  late: {
    label: "Late",
    icon: "~",
    color: "#C9A84C",
    bg: "rgba(201,168,76,0.15)",
  },
  missed: {
    label: "Missed",
    icon: "✗",
    color: "#dc2626",
    bg: "rgba(220,38,38,0.12)",
  },
  unlogged: {
    label: "Not Logged",
    icon: "·",
    color: "#9ca3af",
    bg: "rgba(156,163,175,0.12)",
  },
};

const CYCLE: PrayerStatus[] = ["unlogged", "on-time", "late", "missed"];

const ACHIEVEMENTS = [
  {
    id: "perfect-week",
    icon: "🌟",
    label: "Perfect Week",
    desc: "7 days all 5 prayers",
    unlocked: true,
  },
  {
    id: "fajr-champion",
    icon: "🌙",
    label: "Fajr Champion",
    desc: "30 consecutive Fajr prayers",
    unlocked: false,
  },
  {
    id: "streak-30",
    icon: "🔥",
    label: "30-Day Warrior",
    desc: "30-day prayer streak",
    unlocked: false,
  },
  {
    id: "consistent-1",
    icon: "💎",
    label: "Diamond Devotee",
    desc: "100 prayers on time",
    unlocked: true,
  },
  {
    id: "night-prayer",
    icon: "⭐",
    label: "Night Guardian",
    desc: "Isha on time for 14 days",
    unlocked: false,
  },
  {
    id: "dhuhr-master",
    icon: "☀️",
    label: "Midday Master",
    desc: "Dhuhr on time for 21 days",
    unlocked: true,
  },
];

// ── Streak calculation ────────────────────────────────────────────────
function calcStreak(logs: Record<string, DayLog>): number {
  const today = new Date();
  let streak = 0;
  for (let i = 0; i < 60; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const day = logs[key];
    if (!day) break;
    const prayed = PRAYERS.filter(
      (p) => day[p] === "on-time" || day[p] === "late",
    ).length;
    if (prayed > 0) streak++;
    else break;
  }
  return streak;
}

// ── Sub-components ────────────────────────────────────────────────────
function PrayerButton({
  name,
  status,
  onToggle,
}: { name: PrayerName; status: PrayerStatus; onToggle: () => void }) {
  const m = STATUS_META[status];
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileTap={{ scale: 0.92 }}
      whileHover={{ y: -3, scale: 1.04 }}
      className="flex flex-col items-center gap-2 px-3 py-3 rounded-2xl transition-smooth"
      style={{ background: m.bg, border: `1.5px solid ${m.color}40` }}
      data-ocid={`prayer_tracker.prayer_${name.toLowerCase()}_button`}
    >
      <span className="text-2xl font-bold" style={{ color: m.color }}>
        {m.icon}
      </span>
      <span className="text-xs font-semibold" style={{ color: "#374151" }}>
        {name}
      </span>
      <span className="arabic-sm text-xs" style={{ color: m.color }}>
        {PRAYER_ARABIC[name]}
      </span>
      <span
        className="text-xs px-2 py-0.5 rounded-full font-medium"
        style={{
          background: m.bg,
          color: m.color,
          border: `1px solid ${m.color}40`,
        }}
      >
        {m.label}
      </span>
    </motion.button>
  );
}

function CalendarCell({
  day,
  log,
  isToday,
}: { day: number; log?: DayLog; isToday: boolean }) {
  const [hovered, setHovered] = useState(false);
  const scored = log
    ? PRAYERS.filter((p) => log[p] === "on-time" || log[p] === "late").length
    : 0;
  const onTime = log ? PRAYERS.filter((p) => log[p] === "on-time").length : 0;

  let bg = "rgba(156,163,175,0.08)";
  let border = "rgba(156,163,175,0.2)";
  if (log) {
    if (scored === 5 && onTime >= 4) {
      bg = "rgba(27,107,58,0.25)";
      border = "rgba(27,107,58,0.5)";
    } else if (scored === 5) {
      bg = "rgba(27,107,58,0.14)";
      border = "rgba(27,107,58,0.3)";
    } else if (scored >= 3) {
      bg = "rgba(201,168,76,0.18)";
      border = "rgba(201,168,76,0.4)";
    } else if (scored > 0) {
      bg = "rgba(245,158,11,0.14)";
      border = "rgba(245,158,11,0.3)";
    } else {
      bg = "rgba(220,38,38,0.10)";
      border = "rgba(220,38,38,0.3)";
    }
  }

  return (
    <div
      className="relative rounded-xl p-1.5 cursor-default transition-smooth"
      style={{ background: bg, border: `1px solid ${border}`, minHeight: 60 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="text-xs font-bold"
        style={{ color: isToday ? "var(--color-gold)" : "#374151" }}
      >
        {day}
      </span>
      {isToday && (
        <span
          className="absolute top-1 right-1 w-2 h-2 rounded-full animate-ping-gold"
          style={{ background: "var(--color-gold)" }}
        />
      )}
      {log && (
        <div className="flex flex-wrap gap-0.5 mt-1">
          {PRAYERS.map((p) => {
            const s = log[p];
            const c =
              s === "on-time"
                ? "#1B6B3A"
                : s === "late"
                  ? "#C9A84C"
                  : s === "missed"
                    ? "#dc2626"
                    : "#d1d5db";
            return (
              <span
                key={p}
                className="w-2 h-2 rounded-full"
                style={{ background: c }}
              />
            );
          })}
        </div>
      )}
      <AnimatePresence>
        {hovered && log && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 glass-card-strong p-2 w-32 text-xs"
            style={{ pointerEvents: "none" }}
          >
            {PRAYERS.map((p) => (
              <div
                key={p}
                className="flex items-center justify-between gap-1 py-0.5"
              >
                <span style={{ color: "#374151" }}>{p}</span>
                <span style={{ color: STATUS_META[log[p]].color }}>
                  {STATUS_META[log[p]].label}
                </span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card-strong px-3 py-2 text-sm">
      <p style={{ color: "#374151", fontWeight: 600 }}>{label}</p>
      <p style={{ color: "var(--color-emerald)" }}>
        Completion: {payload[0]?.value}%
      </p>
    </div>
  );
};

// ── Main Page ─────────────────────────────────────────────────────────
export default function PrayerTrackerPage() {
  const today = new Date().toISOString().slice(0, 10);
  const [todayLog, setTodayLog] = useState<DayLog>(() => {
    const base: Partial<DayLog> = {};
    for (const p of PRAYERS) {
      base[p] = "unlogged";
    }
    return base as DayLog;
  });

  const [viewTab, setViewTab] = useState<"calendar" | "stats">("calendar");

  const allLogs: Record<string, DayLog> = useMemo(
    () => ({
      ...MOCK_LOGS,
      [today]: todayLog,
    }),
    [todayLog, today],
  );

  const streak = useMemo(() => calcStreak(allLogs), [allLogs]);

  const handleToggle = (prayer: PrayerName) => {
    setTodayLog((prev) => {
      const cur = prev[prayer];
      const next = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length];
      return { ...prev, [prayer]: next };
    });
  };

  // Calendar grid – 30 days
  const calendarDays = useMemo(() => {
    const days: { day: number; date: string }[] = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      days.push({ day: d.getDate(), date: d.toISOString().slice(0, 10) });
    }
    return days;
  }, []);

  // Weekly bar chart data
  const weeklyData = useMemo(() => {
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const now = new Date();
    const dow = now.getDay(); // 0=Sun
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((dow + 6) % 7));
    return labels.map((label, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const log = allLogs[key];
      if (!log) return { label, pct: 0 };
      const done = PRAYERS.filter(
        (p) => log[p] === "on-time" || log[p] === "late",
      ).length;
      return { label, pct: Math.round((done / 5) * 100) };
    });
  }, [allLogs]);

  // Pie chart data
  const pieData = useMemo(() => {
    let onTime = 0;
    let late = 0;
    let missed = 0;
    for (const log of Object.values(allLogs)) {
      for (const p of PRAYERS) {
        if (log[p] === "on-time") onTime++;
        else if (log[p] === "late") late++;
        else if (log[p] === "missed") missed++;
      }
    }
    return [
      { name: "On Time", value: onTime, color: "#1B6B3A" },
      { name: "Late", value: late, color: "#C9A84C" },
      { name: "Missed", value: missed, color: "#dc2626" },
    ];
  }, [allLogs]);

  const totalLogged = pieData[0].value + pieData[1].value + pieData[2].value;
  const onTimeRate = totalLogged
    ? Math.round((pieData[0].value / totalLogged) * 100)
    : 0;

  return (
    <div
      className="min-h-screen pb-12"
      style={{ background: "var(--color-pearl)" }}
    >
      {/* Floating background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full animate-float-slow opacity-20"
          style={{
            background:
              "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/3 -right-24 w-80 h-80 rounded-full animate-float opacity-15"
          style={{
            background:
              "radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full animate-float-slow opacity-10"
          style={{
            background:
              "radial-gradient(circle, var(--color-sky) 0%, transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-10"
          data-ocid="prayer_tracker.page"
        >
          <p
            className="arabic-text text-4xl mb-2"
            style={{ color: "var(--color-emerald)" }}
          >
            متتبع الصلاة
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-3">
            Prayer Tracker
          </h1>
          <p className="text-muted-foreground">
            Track your 5 daily prayers and build consistent habits
          </p>
          <div className="divider-gold mt-4" />
        </motion.div>

        {/* ── Streak ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card animate-glow-pulse mb-8 p-6 flex flex-col sm:flex-row items-center gap-6 justify-center text-center"
          data-ocid="prayer_tracker.streak_display"
        >
          <div className="flex flex-col items-center">
            <motion.span
              key={streak}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl sm:text-8xl font-black leading-none"
              style={{
                color: "var(--color-gold)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {streak}
            </motion.span>
            <span
              className="text-lg font-bold mt-1"
              style={{ color: "#374151" }}
            >
              🔥 Day Streak!
            </span>
          </div>
          <div className="divider-gold sm:hidden" />
          <div
            className="hidden sm:block w-px h-16 opacity-30"
            style={{ background: "var(--color-gold)" }}
          />
          <div className="flex flex-col items-center gap-1">
            <p className="text-sm text-muted-foreground">Today's Completion</p>
            <p
              className="text-3xl font-bold"
              style={{ color: "var(--color-emerald)" }}
            >
              {
                PRAYERS.filter(
                  (p) => todayLog[p] !== "unlogged" && todayLog[p] !== "missed",
                ).length
              }
              /5
            </p>
            <div className="flex gap-2 mt-1">
              {PRAYERS.map((p) => (
                <span
                  key={p}
                  className="w-3 h-3 rounded-full transition-smooth"
                  style={{
                    background:
                      todayLog[p] === "on-time"
                        ? "#1B6B3A"
                        : todayLog[p] === "late"
                          ? "#C9A84C"
                          : todayLog[p] === "missed"
                            ? "#dc2626"
                            : "#d1d5db",
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Today's Quick Log ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="glass-card p-6 mb-8"
          data-ocid="prayer_tracker.today_log"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold" style={{ color: "#111827" }}>
                Today's Prayers
              </h2>
              <p className="text-sm text-muted-foreground">
                Tap to cycle: Unlogged → On Time → Late → Missed
              </p>
            </div>
            <span className="arabic-sm" style={{ color: "var(--color-gold)" }}>
              صلاة اليوم
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2 sm:gap-4">
            {PRAYERS.map((p, i) => (
              <motion.div
                key={p}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <PrayerButton
                  name={p}
                  status={todayLog[p]}
                  onToggle={() => handleToggle(p)}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Tabs ── */}
        <div className="flex gap-2 mb-6" data-ocid="prayer_tracker.view_tab">
          {(["calendar", "stats"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setViewTab(tab)}
              className="px-6 py-2.5 rounded-xl font-semibold text-sm transition-smooth capitalize"
              style={
                viewTab === tab
                  ? {
                      background: "var(--color-gold)",
                      color: "white",
                      boxShadow: "0 4px 15px rgba(201,168,76,0.4)",
                    }
                  : {
                      background: "rgba(201,168,76,0.1)",
                      color: "var(--color-gold)",
                      border: "1px solid rgba(201,168,76,0.3)",
                    }
              }
              data-ocid={`prayer_tracker.${tab}_tab`}
            >
              {tab === "calendar" ? "📅 Calendar" : "📊 Statistics"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {viewTab === "calendar" && (
            <motion.div
              key="calendar"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
              data-ocid="prayer_tracker.calendar_section"
            >
              {/* Legend */}
              <div className="flex flex-wrap gap-3 mb-4">
                {[
                  { label: "All 5 On Time", color: "rgba(27,107,58,0.25)" },
                  { label: "All 5 Prayed", color: "rgba(27,107,58,0.14)" },
                  { label: "Some Prayed", color: "rgba(201,168,76,0.18)" },
                  { label: "Few Prayed", color: "rgba(245,158,11,0.14)" },
                  { label: "None Prayed", color: "rgba(220,38,38,0.10)" },
                  { label: "No Data", color: "rgba(156,163,175,0.08)" },
                ].map(({ label, color }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span
                      className="w-4 h-4 rounded"
                      style={{
                        background: color,
                        border: "1px solid rgba(0,0,0,0.1)",
                      }}
                    />
                    {label}
                  </div>
                ))}
              </div>

              {/* 30-day grid */}
              <div className="glass-card p-4">
                <div
                  className="grid gap-1.5"
                  style={{ gridTemplateColumns: "repeat(7, 1fr)" }}
                >
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (d) => (
                      <div
                        key={d}
                        className="text-center text-xs font-semibold py-1 text-muted-foreground"
                      >
                        {d}
                      </div>
                    ),
                  )}
                  {calendarDays.map(({ day, date }) => (
                    <CalendarCell
                      key={date}
                      day={day}
                      log={allLogs[date]}
                      isToday={date === today}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {viewTab === "stats" && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              data-ocid="prayer_tracker.stats_section"
            >
              {/* Stat boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {[
                  {
                    label: "Total Prayers Logged",
                    value: totalLogged,
                    icon: "📿",
                    color: "var(--color-emerald)",
                  },
                  {
                    label: "On-Time Rate",
                    value: `${onTimeRate}%`,
                    icon: "⏱️",
                    color: "var(--color-gold)",
                  },
                  {
                    label: "Best Streak",
                    value: `${streak} days`,
                    icon: "🔥",
                    color: "#dc2626",
                  },
                ].map(({ label, value, icon, color }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card card-3d p-5 text-center perspective"
                    data-ocid={`prayer_tracker.stat.${i + 1}`}
                  >
                    <div className="text-3xl mb-2">{icon}</div>
                    <div className="text-3xl font-black" style={{ color }}>
                      {value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-5"
                >
                  <h3 className="font-bold mb-4" style={{ color: "#111827" }}>
                    Weekly Completion %
                  </h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={weeklyData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(0,0,0,0.06)"
                      />
                      <XAxis
                        dataKey="label"
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar
                        dataKey="pct"
                        fill="var(--color-emerald)"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-card p-5"
                >
                  <h3 className="font-bold mb-4" style={{ color: "#111827" }}>
                    Prayer Distribution
                  </h3>
                  <div className="flex items-center gap-4">
                    <ResponsiveContainer width={140} height={140}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={62}
                          dataKey="value"
                        >
                          {pieData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-col gap-2">
                      {pieData.map((d) => (
                        <div
                          key={d.name}
                          className="flex items-center gap-2 text-sm"
                        >
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ background: d.color }}
                          />
                          <span className="text-muted-foreground">
                            {d.name}:
                          </span>
                          <span
                            className="font-semibold"
                            style={{ color: d.color }}
                          >
                            {d.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Achievement Badges ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 mt-8"
          data-ocid="prayer_tracker.achievements"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold" style={{ color: "#111827" }}>
              Achievements
            </h2>
            <span className="arabic-sm" style={{ color: "var(--color-gold)" }}>
              الإنجازات
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ACHIEVEMENTS.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55 + i * 0.07 }}
                whileHover={{ y: -4, scale: 1.04 }}
                className="rounded-xl p-4 text-center transition-smooth"
                style={{
                  background: a.unlocked
                    ? "rgba(27,107,58,0.12)"
                    : "rgba(156,163,175,0.08)",
                  border: `1px solid ${a.unlocked ? "rgba(27,107,58,0.35)" : "rgba(156,163,175,0.2)"}`,
                  opacity: a.unlocked ? 1 : 0.6,
                }}
                data-ocid={`prayer_tracker.badge.${i + 1}`}
              >
                <div
                  className="text-3xl mb-2"
                  style={{ filter: a.unlocked ? "none" : "grayscale(1)" }}
                >
                  {a.icon}
                </div>
                <p
                  className="text-xs font-bold"
                  style={{ color: a.unlocked ? "#111827" : "#9ca3af" }}
                >
                  {a.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{a.desc}</p>
                {a.unlocked && (
                  <span
                    className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: "rgba(27,107,58,0.2)",
                      color: "var(--color-emerald)",
                    }}
                  >
                    Unlocked ✓
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
