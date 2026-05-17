import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import { R as ResponsiveContainer, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, B as Bar, a as Cell } from "./generateCategoricalChart-BY6nU9Gf.js";
import { B as BarChart } from "./BarChart-CLGlUYuP.js";
import { P as PieChart, a as Pie } from "./PieChart-36db3YBz.js";
const PRAYERS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
const PRAYER_ARABIC = {
  Fajr: "الفجر",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء"
};
function buildMockLogs() {
  const logs = {};
  const today = /* @__PURE__ */ new Date();
  const statuses = [
    "on-time",
    "on-time",
    "on-time",
    "late",
    "missed"
  ];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const day = {};
    for (const p of PRAYERS) {
      day[p] = statuses[Math.floor(Math.random() * statuses.length)];
    }
    logs[key] = day;
  }
  return logs;
}
const MOCK_LOGS = buildMockLogs();
const STATUS_META = {
  "on-time": {
    label: "On Time",
    icon: "✓",
    color: "#1B6B3A",
    bg: "rgba(27,107,58,0.15)"
  },
  late: {
    label: "Late",
    icon: "~",
    color: "#C9A84C",
    bg: "rgba(201,168,76,0.15)"
  },
  missed: {
    label: "Missed",
    icon: "✗",
    color: "#dc2626",
    bg: "rgba(220,38,38,0.12)"
  },
  unlogged: {
    label: "Not Logged",
    icon: "·",
    color: "#9ca3af",
    bg: "rgba(156,163,175,0.12)"
  }
};
const CYCLE = ["unlogged", "on-time", "late", "missed"];
const ACHIEVEMENTS = [
  {
    id: "perfect-week",
    icon: "🌟",
    label: "Perfect Week",
    desc: "7 days all 5 prayers",
    unlocked: true
  },
  {
    id: "fajr-champion",
    icon: "🌙",
    label: "Fajr Champion",
    desc: "30 consecutive Fajr prayers",
    unlocked: false
  },
  {
    id: "streak-30",
    icon: "🔥",
    label: "30-Day Warrior",
    desc: "30-day prayer streak",
    unlocked: false
  },
  {
    id: "consistent-1",
    icon: "💎",
    label: "Diamond Devotee",
    desc: "100 prayers on time",
    unlocked: true
  },
  {
    id: "night-prayer",
    icon: "⭐",
    label: "Night Guardian",
    desc: "Isha on time for 14 days",
    unlocked: false
  },
  {
    id: "dhuhr-master",
    icon: "☀️",
    label: "Midday Master",
    desc: "Dhuhr on time for 21 days",
    unlocked: true
  }
];
function calcStreak(logs) {
  const today = /* @__PURE__ */ new Date();
  let streak = 0;
  for (let i = 0; i < 60; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const day = logs[key];
    if (!day) break;
    const prayed = PRAYERS.filter(
      (p) => day[p] === "on-time" || day[p] === "late"
    ).length;
    if (prayed > 0) streak++;
    else break;
  }
  return streak;
}
function PrayerButton({
  name,
  status,
  onToggle
}) {
  const m = STATUS_META[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      onClick: onToggle,
      whileTap: { scale: 0.92 },
      whileHover: { y: -3, scale: 1.04 },
      className: "flex flex-col items-center gap-2 px-3 py-3 rounded-2xl transition-smooth",
      style: { background: m.bg, border: `1.5px solid ${m.color}40` },
      "data-ocid": `prayer_tracker.prayer_${name.toLowerCase()}_button`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold", style: { color: m.color }, children: m.icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", style: { color: "#374151" }, children: name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-sm text-xs", style: { color: m.color }, children: PRAYER_ARABIC[name] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs px-2 py-0.5 rounded-full font-medium",
            style: {
              background: m.bg,
              color: m.color,
              border: `1px solid ${m.color}40`
            },
            children: m.label
          }
        )
      ]
    }
  );
}
function CalendarCell({
  day,
  log,
  isToday
}) {
  const [hovered, setHovered] = reactExports.useState(false);
  const scored = log ? PRAYERS.filter((p) => log[p] === "on-time" || log[p] === "late").length : 0;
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative rounded-xl p-1.5 cursor-default transition-smooth",
      style: { background: bg, border: `1px solid ${border}`, minHeight: 60 },
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "text-xs font-bold",
            style: { color: isToday ? "var(--color-gold)" : "#374151" },
            children: day
          }
        ),
        isToday && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "absolute top-1 right-1 w-2 h-2 rounded-full animate-ping-gold",
            style: { background: "var(--color-gold)" }
          }
        ),
        log && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-0.5 mt-1", children: PRAYERS.map((p) => {
          const s = log[p];
          const c = s === "on-time" ? "#1B6B3A" : s === "late" ? "#C9A84C" : s === "missed" ? "#dc2626" : "#d1d5db";
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-2 h-2 rounded-full",
              style: { background: c }
            },
            p
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: hovered && log && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 6, scale: 0.92 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: 6, scale: 0.92 },
            className: "absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 glass-card-strong p-2 w-32 text-xs",
            style: { pointerEvents: "none" },
            children: PRAYERS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between gap-1 py-0.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#374151" }, children: p }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: STATUS_META[log[p]].color }, children: STATUS_META[log[p]].label })
                ]
              },
              p
            ))
          }
        ) })
      ]
    }
  );
}
const CustomTooltip = ({
  active,
  payload,
  label
}) => {
  var _a;
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card-strong px-3 py-2 text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#374151", fontWeight: 600 }, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { color: "var(--color-emerald)" }, children: [
      "Completion: ",
      (_a = payload[0]) == null ? void 0 : _a.value,
      "%"
    ] })
  ] });
};
function PrayerTrackerPage() {
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const [todayLog, setTodayLog] = reactExports.useState(() => {
    const base = {};
    for (const p of PRAYERS) {
      base[p] = "unlogged";
    }
    return base;
  });
  const [viewTab, setViewTab] = reactExports.useState("calendar");
  const allLogs = reactExports.useMemo(
    () => ({
      ...MOCK_LOGS,
      [today]: todayLog
    }),
    [todayLog, today]
  );
  const streak = reactExports.useMemo(() => calcStreak(allLogs), [allLogs]);
  const handleToggle = (prayer) => {
    setTodayLog((prev) => {
      const cur = prev[prayer];
      const next = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length];
      return { ...prev, [prayer]: next };
    });
  };
  const calendarDays = reactExports.useMemo(() => {
    const days = [];
    const now = /* @__PURE__ */ new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      days.push({ day: d.getDate(), date: d.toISOString().slice(0, 10) });
    }
    return days;
  }, []);
  const weeklyData = reactExports.useMemo(() => {
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const now = /* @__PURE__ */ new Date();
    const dow = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - (dow + 6) % 7);
    return labels.map((label, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const log = allLogs[key];
      if (!log) return { label, pct: 0 };
      const done = PRAYERS.filter(
        (p) => log[p] === "on-time" || log[p] === "late"
      ).length;
      return { label, pct: Math.round(done / 5 * 100) };
    });
  }, [allLogs]);
  const pieData = reactExports.useMemo(() => {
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
      { name: "Missed", value: missed, color: "#dc2626" }
    ];
  }, [allLogs]);
  const totalLogged = pieData[0].value + pieData[1].value + pieData[2].value;
  const onTimeRate = totalLogged ? Math.round(pieData[0].value / totalLogged * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-12",
      style: { background: "var(--color-pearl)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 pointer-events-none overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-20 -left-20 w-96 h-96 rounded-full animate-float-slow opacity-20",
              style: {
                background: "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/3 -right-24 w-80 h-80 rounded-full animate-float opacity-15",
              style: {
                background: "radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)",
                animationDelay: "2s"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-1/3 w-64 h-64 rounded-full animate-float-slow opacity-10",
              style: {
                background: "radial-gradient(circle, var(--color-sky) 0%, transparent 70%)",
                animationDelay: "4s"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
              className: "text-center mb-10",
              "data-ocid": "prayer_tracker.page",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-text text-4xl mb-2",
                    style: { color: "var(--color-emerald)" },
                    children: "متتبع الصلاة"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-5xl font-bold text-gold-gradient mb-3", children: "Prayer Tracker" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Track your 5 daily prayers and build consistent habits" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mt-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.85 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.2, duration: 0.6 },
              className: "glass-card animate-glow-pulse mb-8 p-6 flex flex-col sm:flex-row items-center gap-6 justify-center text-center",
              "data-ocid": "prayer_tracker.streak_display",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      initial: { scale: 0.5, opacity: 0 },
                      animate: { scale: 1, opacity: 1 },
                      className: "text-7xl sm:text-8xl font-black leading-none",
                      style: {
                        color: "var(--color-gold)",
                        fontVariantNumeric: "tabular-nums"
                      },
                      children: streak
                    },
                    streak
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-lg font-bold mt-1",
                      style: { color: "#374151" },
                      children: "🔥 Day Streak!"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold sm:hidden" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "hidden sm:block w-px h-16 opacity-30",
                    style: { background: "var(--color-gold)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Today's Completion" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-3xl font-bold",
                      style: { color: "var(--color-emerald)" },
                      children: [
                        PRAYERS.filter(
                          (p) => todayLog[p] !== "unlogged" && todayLog[p] !== "missed"
                        ).length,
                        "/5"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mt-1", children: PRAYERS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-3 h-3 rounded-full transition-smooth",
                      style: {
                        background: todayLog[p] === "on-time" ? "#1B6B3A" : todayLog[p] === "late" ? "#C9A84C" : todayLog[p] === "missed" ? "#dc2626" : "#d1d5db"
                      }
                    },
                    p
                  )) })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.35, duration: 0.6 },
              className: "glass-card p-6 mb-8",
              "data-ocid": "prayer_tracker.today_log",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", style: { color: "#111827" }, children: "Today's Prayers" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Tap to cycle: Unlogged → On Time → Late → Missed" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-sm", style: { color: "var(--color-gold)" }, children: "صلاة اليوم" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-5 gap-2 sm:gap-4", children: PRAYERS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.4 + i * 0.08 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      PrayerButton,
                      {
                        name: p,
                        status: todayLog[p],
                        onToggle: () => handleToggle(p)
                      }
                    )
                  },
                  p
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-6", "data-ocid": "prayer_tracker.view_tab", children: ["calendar", "stats"].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setViewTab(tab),
              className: "px-6 py-2.5 rounded-xl font-semibold text-sm transition-smooth capitalize",
              style: viewTab === tab ? {
                background: "var(--color-gold)",
                color: "white",
                boxShadow: "0 4px 15px rgba(201,168,76,0.4)"
              } : {
                background: "rgba(201,168,76,0.1)",
                color: "var(--color-gold)",
                border: "1px solid rgba(201,168,76,0.3)"
              },
              "data-ocid": `prayer_tracker.${tab}_tab`,
              children: tab === "calendar" ? "📅 Calendar" : "📊 Statistics"
            },
            tab
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
            viewTab === "calendar" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -20 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: 20 },
                transition: { duration: 0.4 },
                "data-ocid": "prayer_tracker.calendar_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3 mb-4", children: [
                    { label: "All 5 On Time", color: "rgba(27,107,58,0.25)" },
                    { label: "All 5 Prayed", color: "rgba(27,107,58,0.14)" },
                    { label: "Some Prayed", color: "rgba(201,168,76,0.18)" },
                    { label: "Few Prayed", color: "rgba(245,158,11,0.14)" },
                    { label: "None Prayed", color: "rgba(220,38,38,0.10)" },
                    { label: "No Data", color: "rgba(156,163,175,0.08)" }
                  ].map(({ label, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-1.5 text-xs text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-4 h-4 rounded",
                            style: {
                              background: color,
                              border: "1px solid rgba(0,0,0,0.1)"
                            }
                          }
                        ),
                        label
                      ]
                    },
                    label
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "grid gap-1.5",
                      style: { gridTemplateColumns: "repeat(7, 1fr)" },
                      children: [
                        ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                          (d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "text-center text-xs font-semibold py-1 text-muted-foreground",
                              children: d
                            },
                            d
                          )
                        ),
                        calendarDays.map(({ day, date }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          CalendarCell,
                          {
                            day,
                            log: allLogs[date],
                            isToday: date === today
                          },
                          date
                        ))
                      ]
                    }
                  ) })
                ]
              },
              "calendar"
            ),
            viewTab === "stats" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: 20 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: -20 },
                transition: { duration: 0.4 },
                "data-ocid": "prayer_tracker.stats_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: [
                    {
                      label: "Total Prayers Logged",
                      value: totalLogged,
                      icon: "📿",
                      color: "var(--color-emerald)"
                    },
                    {
                      label: "On-Time Rate",
                      value: `${onTimeRate}%`,
                      icon: "⏱️",
                      color: "var(--color-gold)"
                    },
                    {
                      label: "Best Streak",
                      value: `${streak} days`,
                      icon: "🔥",
                      color: "#dc2626"
                    }
                  ].map(({ label, value, icon, color }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: i * 0.1 },
                      className: "glass-card card-3d p-5 text-center perspective",
                      "data-ocid": `prayer_tracker.stat.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-2", children: icon }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-black", style: { color }, children: value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground mt-1", children: label })
                      ]
                    },
                    label
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, y: 20 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.2 },
                        className: "glass-card p-5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold mb-4", style: { color: "#111827" }, children: "Weekly Completion %" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 180, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: weeklyData, children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              CartesianGrid,
                              {
                                strokeDasharray: "3 3",
                                stroke: "rgba(0,0,0,0.06)"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              XAxis,
                              {
                                dataKey: "label",
                                tick: { fontSize: 12, fill: "#6b7280" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              YAxis,
                              {
                                domain: [0, 100],
                                tick: { fontSize: 12, fill: "#6b7280" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomTooltip, {}) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Bar,
                              {
                                dataKey: "pct",
                                fill: "var(--color-emerald)",
                                radius: [6, 6, 0, 0]
                              }
                            )
                          ] }) })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, y: 20 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.3 },
                        className: "glass-card p-5",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold mb-4", style: { color: "#111827" }, children: "Prayer Distribution" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: 140, height: 140, children: /* @__PURE__ */ jsxRuntimeExports.jsx(PieChart, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Pie,
                              {
                                data: pieData,
                                cx: "50%",
                                cy: "50%",
                                innerRadius: 40,
                                outerRadius: 62,
                                dataKey: "value",
                                children: pieData.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: entry.color }, entry.name))
                              }
                            ) }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: pieData.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                className: "flex items-center gap-2 text-sm",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "w-3 h-3 rounded-full",
                                      style: { background: d.color }
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                                    d.name,
                                    ":"
                                  ] }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "font-semibold",
                                      style: { color: d.color },
                                      children: d.value
                                    }
                                  )
                                ]
                              },
                              d.name
                            )) })
                          ] })
                        ]
                      }
                    )
                  ] })
                ]
              },
              "stats"
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.5 },
              className: "glass-card p-6 mt-8",
              "data-ocid": "prayer_tracker.achievements",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", style: { color: "#111827" }, children: "Achievements" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-sm", style: { color: "var(--color-gold)" }, children: "الإنجازات" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: ACHIEVEMENTS.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.85 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { delay: 0.55 + i * 0.07 },
                    whileHover: { y: -4, scale: 1.04 },
                    className: "rounded-xl p-4 text-center transition-smooth",
                    style: {
                      background: a.unlocked ? "rgba(27,107,58,0.12)" : "rgba(156,163,175,0.08)",
                      border: `1px solid ${a.unlocked ? "rgba(27,107,58,0.35)" : "rgba(156,163,175,0.2)"}`,
                      opacity: a.unlocked ? 1 : 0.6
                    },
                    "data-ocid": `prayer_tracker.badge.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "text-3xl mb-2",
                          style: { filter: a.unlocked ? "none" : "grayscale(1)" },
                          children: a.icon
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs font-bold",
                          style: { color: a.unlocked ? "#111827" : "#9ca3af" },
                          children: a.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: a.desc }),
                      a.unlocked && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-block mt-2 text-xs px-2 py-0.5 rounded-full font-medium",
                          style: {
                            background: "rgba(27,107,58,0.2)",
                            color: "var(--color-emerald)"
                          },
                          children: "Unlocked ✓"
                        }
                      )
                    ]
                  },
                  a.id
                )) })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  PrayerTrackerPage as default
};
