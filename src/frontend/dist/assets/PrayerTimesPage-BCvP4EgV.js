import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { u as useLogPrayer } from "./useBackend-LZeriQjh.js";
import { u as usePrayerTimes } from "./usePrayerTimes-DsAlZbvZ.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import "./hijriCalendar-wUzKeVbb.js";
import "./prayerCalculator-BYwKL6gx.js";
const PRAYER_INFO = [
  {
    key: "fajr",
    arabic: "الفجر",
    english: "Fajr",
    label: "Dawn Prayer",
    icon: "🌙",
    gradient: "from-indigo-900 via-purple-900 to-indigo-800",
    glow: "rgba(99,102,241,0.35)"
  },
  {
    key: "sunrise",
    arabic: "الشروق",
    english: "Sunrise",
    label: "Sunrise",
    icon: "🌅",
    gradient: "from-orange-400 via-amber-400 to-yellow-300",
    glow: "rgba(251,146,60,0.4)"
  },
  {
    key: "dhuhr",
    arabic: "الظهر",
    english: "Dhuhr",
    label: "Noon Prayer",
    icon: "☀️",
    gradient: "from-sky-400 via-blue-300 to-cyan-200",
    glow: "rgba(56,189,248,0.35)"
  },
  {
    key: "asr",
    arabic: "العصر",
    english: "Asr",
    label: "Afternoon Prayer",
    icon: "🌤️",
    gradient: "from-amber-500 via-orange-400 to-yellow-400",
    glow: "rgba(245,158,11,0.4)"
  },
  {
    key: "maghrib",
    arabic: "المغرب",
    english: "Maghrib",
    label: "Sunset Prayer",
    icon: "🌇",
    gradient: "from-rose-500 via-orange-400 to-amber-300",
    glow: "rgba(244,63,94,0.4)"
  },
  {
    key: "isha",
    arabic: "العشاء",
    english: "Isha",
    label: "Night Prayer",
    icon: "🌌",
    gradient: "from-slate-900 via-indigo-900 to-slate-800",
    glow: "rgba(99,102,241,0.3)"
  }
];
const PERIOD_BG = {
  fajr: "linear-gradient(135deg, #1a1a3e 0%, #2d1b4e 50%, #4a2c6e 100%)",
  sunrise: "linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FFD700 100%)",
  dhuhr: "linear-gradient(135deg, #87CEEB 0%, #98D8E8 50%, #B8E4F5 100%)",
  asr: "linear-gradient(135deg, #F5A623 0%, #F7931E 50%, #E8832A 100%)",
  maghrib: "linear-gradient(135deg, #FF4E50 0%, #FC913A 50%, #F9D423 100%)",
  isha: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)"
};
function formatTime(isoString) {
  if (!isoString) return "--:--";
  try {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "--:--";
  }
}
function CountdownRing({ hours, minutes, seconds }) {
  const totalSecs = hours * 3600 + minutes * 60 + seconds;
  const maxSecs = 6 * 3600;
  const pct = Math.max(0, Math.min(1, totalSecs / maxSecs));
  const r = 80;
  const circ = 2 * Math.PI * r;
  const dash = circ * pct;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: "200",
        height: "200",
        className: "-rotate-90",
        "aria-hidden": "true",
        role: "presentation",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "circle",
            {
              cx: "100",
              cy: "100",
              r,
              fill: "none",
              stroke: "rgba(201,168,76,0.15)",
              strokeWidth: "10"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "circle",
            {
              cx: "100",
              cy: "100",
              r,
              fill: "none",
              stroke: "url(#countdown-grad)",
              strokeWidth: "10",
              strokeLinecap: "round",
              strokeDasharray: `${dash} ${circ}`,
              style: { transition: "stroke-dasharray 1s linear" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "countdown-grad", x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#C9A84C" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "50%", stopColor: "#E8C96D" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#1B6B3A" })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "countdown-digit text-3xl font-bold text-gold-gradient",
          style: {
            background: "linear-gradient(135deg, #C9A84C, #E8C96D)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          },
          children: [
            String(hours).padStart(2, "0"),
            ":",
            String(minutes).padStart(2, "0"),
            ":",
            String(seconds).padStart(2, "0")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium opacity-60 mt-1", children: "remaining" })
    ] })
  ] });
}
function PrayerTimesPage() {
  const prayerData = usePrayerTimes();
  const logPrayer = useLogPrayer();
  const [prayerLog, setPrayerLog] = reactExports.useState({});
  const [savedKeys, setSavedKeys] = reactExports.useState([]);
  const pageRef = reactExports.useRef(null);
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const currentPeriod = prayerData.currentPeriod ?? "dhuhr";
  const bgStyle = PERIOD_BG[currentPeriod] ?? PERIOD_BG.dhuhr;
  const hijri = prayerData.hijriDate;
  const nextPrayer = prayerData.nextPrayer;
  const countdown = prayerData.countdown;
  const prayerEntries = prayerData.prayers;
  const nextPrayerInfo = PRAYER_INFO.find(
    (p) => {
      var _a;
      return p.key === ((_a = nextPrayer == null ? void 0 : nextPrayer.key) == null ? void 0 : _a.toLowerCase());
    }
  );
  function handleStatusChange(key, status) {
    setPrayerLog((prev) => ({ ...prev, [key]: status }));
  }
  async function handleSaveLog(key) {
    const status = prayerLog[key];
    if (!status) return;
    const today2 = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    await logPrayer.mutateAsync({ prayerName: key, status, date: today2 });
    setSavedKeys((prev) => [...prev, key]);
    setTimeout(
      () => setSavedKeys((prev) => prev.filter((k) => k !== key)),
      3e3
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: pageRef,
      className: "min-h-screen relative overflow-hidden",
      style: { background: "var(--color-pearl)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "fixed inset-0 pointer-events-none overflow-hidden",
            "aria-hidden": true,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.15, 1] },
                  transition: {
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  className: "absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20",
                  style: { background: bgStyle, filter: "blur(80px)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { x: [0, -30, 0], y: [0, 50, 0], scale: [1.1, 1, 1.1] },
                  transition: {
                    duration: 16,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 3
                  },
                  className: "absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-15",
                  style: { background: bgStyle, filter: "blur(100px)" }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-4xl mx-auto px-4 py-8 space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: "easeOut" },
              className: "text-center space-y-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { scale: 0.8, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    transition: { delay: 0.2, duration: 0.6 },
                    className: "inline-flex items-center gap-3 mb-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl animate-float", children: "🕌" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "h1",
                        {
                          className: "text-4xl md:text-5xl font-bold",
                          style: {
                            background: "linear-gradient(135deg, #1B6B3A, #C9A84C, #1B6B3A)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                          },
                          children: "Prayer Times"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-4xl animate-float",
                          style: { animationDelay: "1s" },
                          children: "🕌"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { delay: 0.4 },
                    className: "arabic-text text-2xl",
                    style: { color: "var(--color-gold)" },
                    children: "أوقات الصلاة"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.5 },
                    className: "flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-gray-500 mt-3",
                    children: [
                      hijri && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "arabic-sm",
                          style: { color: "var(--color-emerald)" },
                          children: [
                            hijri.day,
                            " ",
                            hijri.monthName,
                            " ",
                            hijri.year,
                            " هـ"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: today }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🌐" }),
                        " ",
                        timezone.replace("_", " ")
                      ] })
                    ]
                  }
                )
              ]
            }
          ),
          nextPrayer && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: {
                delay: 0.3,
                duration: 0.6,
                type: "spring",
                stiffness: 100
              },
              className: "glass-card-strong p-6 md:p-8 card-3d perspective",
              style: {
                background: "rgba(255,255,255,0.85)",
                boxShadow: `0 20px 60px ${(nextPrayerInfo == null ? void 0 : nextPrayerInfo.glow) ?? "rgba(201,168,76,0.3)"}, 0 4px 20px rgba(0,0,0,0.06)`
              },
              "data-ocid": "next-prayer.card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center md:items-start gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest opacity-50", children: "Next Prayer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl animate-breathe", children: (nextPrayerInfo == null ? void 0 : nextPrayerInfo.icon) ?? "🕌" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-text text-3xl leading-tight",
                          style: { color: "var(--color-emerald)" },
                          children: (nextPrayerInfo == null ? void 0 : nextPrayerInfo.arabic) ?? nextPrayer.name
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xl font-bold",
                          style: { color: "var(--color-gold)" },
                          children: (nextPrayerInfo == null ? void 0 : nextPrayerInfo.english) ?? nextPrayer.name
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-50", children: nextPrayerInfo == null ? void 0 : nextPrayerInfo.label })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-6 py-3 text-center mt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-3xl font-bold countdown-digit",
                        style: { color: "var(--color-gold)" },
                        children: formatTime(nextPrayer.time)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-50", children: "Prayer Time" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CountdownRing,
                  {
                    hours: Number(countdown.hours),
                    minutes: Number(countdown.minutes),
                    seconds: Number(countdown.seconds)
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: PRAYER_INFO.map((prayer, i) => {
            var _a;
            const timeStr = prayerEntries ? ((_a = prayerEntries.find((p) => p.key === prayer.key)) == null ? void 0 : _a.time) ?? "--:--" : "--:--";
            const isActive = currentPeriod === prayer.key;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: {
                  delay: 0.1 * i + 0.4,
                  duration: 0.55,
                  ease: "easeOut"
                },
                whileHover: {
                  rotateX: 4,
                  rotateY: 6,
                  translateZ: 12,
                  scale: 1.02
                },
                className: "glass-card p-5 card-3d perspective cursor-default relative overflow-hidden",
                style: {
                  border: isActive ? "2px solid var(--color-gold)" : void 0,
                  boxShadow: isActive ? "0 0 30px var(--gold-glow), 0 8px 32px rgba(201,168,76,0.1)" : void 0
                },
                "data-ocid": `prayer.${prayer.key}.card`,
                children: [
                  isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      className: "absolute inset-0 pointer-events-none",
                      animate: { opacity: [0.08, 0.18, 0.08] },
                      transition: {
                        duration: 2.5,
                        repeat: Number.POSITIVE_INFINITY
                      },
                      style: {
                        background: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(27,107,58,0.1))",
                        borderRadius: "16px"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        className: "text-3xl",
                        animate: isActive ? { scale: [1, 1.15, 1] } : {},
                        transition: {
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY
                        },
                        children: prayer.icon
                      }
                    ),
                    isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs font-bold px-2 py-0.5 rounded-full animate-glow-pulse",
                        style: {
                          background: "rgba(201,168,76,0.15)",
                          color: "var(--color-gold)",
                          border: "1px solid rgba(201,168,76,0.4)"
                        },
                        children: "Active"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-sm text-xl leading-snug",
                      style: { color: "var(--color-emerald)" },
                      children: prayer.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-bold text-lg",
                      style: { color: "var(--color-gold)" },
                      children: prayer.english
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-50 mb-3", children: prayer.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "rounded-xl px-4 py-2 text-center font-bold text-xl countdown-digit",
                      style: {
                        background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(27,107,58,0.08))",
                        color: "var(--color-gold)"
                      },
                      children: timeStr
                    }
                  )
                ]
              },
              prayer.key
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 40 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.9, duration: 0.6 },
              className: "glass-card-strong p-6 md:p-8",
              "data-ocid": "prayer-log.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-2xl font-bold mb-1",
                    style: {
                      background: "linear-gradient(135deg, #1B6B3A, #C9A84C)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text"
                    },
                    children: "Log Today's Prayers"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-sm mb-6",
                    style: { color: "var(--color-emerald)" },
                    children: "تسجيل صلوات اليوم"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: PRAYER_INFO.filter((p) => p.key !== "sunrise").map((prayer, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 1 + i * 0.08, duration: 0.45 },
                    className: "flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-2xl",
                    style: {
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(201,168,76,0.15)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 w-36 shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: prayer.icon }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-bold text-sm",
                              style: { color: "var(--color-gold)" },
                              children: prayer.english
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "arabic-sm text-sm",
                              style: { color: "var(--color-emerald)" },
                              children: prayer.arabic
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 flex-1", children: ["on-time", "late", "missed"].map(
                        (status) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.button,
                          {
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            onClick: () => handleStatusChange(prayer.key, status),
                            className: "px-3 py-1.5 rounded-xl text-xs font-semibold transition-smooth",
                            style: {
                              background: prayerLog[prayer.key] === status ? status === "on-time" ? "linear-gradient(135deg, #1B6B3A, #2d8f50)" : status === "late" ? "linear-gradient(135deg, #C9A84C, #E8C96D)" : "linear-gradient(135deg, #e53e3e, #c53030)" : "rgba(255,255,255,0.6)",
                              color: prayerLog[prayer.key] === status ? "white" : "#555",
                              border: prayerLog[prayer.key] === status ? "1px solid transparent" : "1px solid rgba(0,0,0,0.1)",
                              boxShadow: prayerLog[prayer.key] === status ? "0 4px 12px rgba(0,0,0,0.15)" : "none"
                            },
                            "data-ocid": `prayer-log.${prayer.key}.${status === "on-time" ? "on_time" : status}.button`,
                            children: status === "on-time" ? "✓ Prayed On Time" : status === "late" ? "⏰ Prayed Late" : "✗ Missed"
                          },
                          status
                        )
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: savedKeys.includes(prayer.key) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          initial: { opacity: 0, scale: 0.8 },
                          animate: { opacity: 1, scale: 1 },
                          exit: { opacity: 0, scale: 0.8 },
                          className: "text-xs font-bold px-3 py-1.5 rounded-xl shrink-0",
                          style: {
                            background: "rgba(27,107,58,0.1)",
                            color: "var(--color-emerald)",
                            border: "1px solid rgba(27,107,58,0.3)"
                          },
                          "data-ocid": `prayer-log.${prayer.key}.success_state`,
                          children: "✓ Saved!"
                        },
                        "saved"
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.button,
                        {
                          whileHover: { scale: 1.05 },
                          whileTap: { scale: 0.95 },
                          onClick: () => handleSaveLog(prayer.key),
                          disabled: !prayerLog[prayer.key],
                          className: "btn-emerald shrink-0 text-xs px-3 py-1.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none",
                          "data-ocid": `prayer-log.${prayer.key}.save_button`,
                          children: "Save"
                        },
                        "save"
                      ) })
                    ]
                  },
                  prayer.key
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
  PrayerTimesPage as default
};
