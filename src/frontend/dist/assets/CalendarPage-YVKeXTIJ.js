import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { g as gregorianToHijri, H as HIJRI_MONTHS } from "./hijriCalendar-wUzKeVbb.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { C as ChevronLeft, a as Calendar } from "./chevron-left-GI8T7XtX.js";
import { C as ChevronRight } from "./chevron-right-CmGa-xzY.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import { c as createLucideIcon } from "./createLucideIcon-DV2k5B4_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
const ISLAMIC_EVENTS = [
  {
    name: "Muharram",
    arabicName: "مُحَرَّم",
    hijriMonth: 1,
    hijriDay: 1,
    color: "var(--color-sky)",
    icon: "🌙"
  },
  {
    name: "Mawlid al-Nabi ﷺ",
    arabicName: "المولد النبوي",
    hijriMonth: 3,
    hijriDay: 12,
    color: "var(--color-sky)",
    icon: "⭐"
  },
  {
    name: "Isra & Mi'raj",
    arabicName: "الإسراء والمعراج",
    hijriMonth: 7,
    hijriDay: 27,
    color: "#b48aff",
    icon: "✨"
  },
  {
    name: "Start of Ramadan",
    arabicName: "بداية رمضان",
    hijriMonth: 9,
    hijriDay: 1,
    color: "var(--color-emerald-light)",
    icon: "🌙"
  },
  {
    name: "Laylat al-Qadr",
    arabicName: "ليلة القدر",
    hijriMonth: 9,
    hijriDay: 27,
    color: "var(--color-gold)",
    icon: "✦"
  },
  {
    name: "Eid al-Fitr",
    arabicName: "عيد الفطر",
    hijriMonth: 10,
    hijriDay: 1,
    color: "var(--color-gold)",
    icon: "🎉"
  },
  {
    name: "Day of Arafah",
    arabicName: "يوم عرفة",
    hijriMonth: 12,
    hijriDay: 9,
    color: "var(--color-emerald)",
    icon: "🕋"
  },
  {
    name: "Eid al-Adha",
    arabicName: "عيد الأضحى",
    hijriMonth: 12,
    hijriDay: 10,
    color: "var(--color-gold)",
    icon: "🎊"
  }
];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES_AR = [
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت"
];
function getHolyClass(hMonth, hDay) {
  if (hMonth === 9)
    return { cls: "bg-emerald-50 border-emerald-200", label: "Ramadan" };
  if (hMonth === 10 && hDay === 1)
    return {
      cls: "bg-amber-50 border-amber-300 ring-1 ring-amber-400",
      label: "Eid al-Fitr"
    };
  if (hMonth === 12 && hDay === 10)
    return {
      cls: "bg-amber-50 border-amber-300 ring-1 ring-amber-400",
      label: "Eid al-Adha"
    };
  if (hMonth === 12 && hDay === 9)
    return { cls: "border-2 border-emerald-400", label: "Day of Arafah" };
  if (hMonth === 3 && hDay === 12)
    return { cls: "bg-sky-50 border-sky-300", label: "Mawlid" };
  if ([13, 14, 15].includes(hDay))
    return { cls: "bg-slate-50 border-slate-200", label: "White Day" };
  return { cls: null, label: null };
}
function buildCalendarGrid(year, month) {
  const today = /* @__PURE__ */ new Date();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay();
  const days = [];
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
      holyLabel: label
    });
  }
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d);
    const h = gregorianToHijri(date);
    const { cls, label } = getHolyClass(h.month, h.day);
    const isToday = date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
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
      holyLabel: label
    });
  }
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
      holyLabel: label
    });
  }
  return days;
}
function getUpcomingEvents() {
  var _a;
  const today = /* @__PURE__ */ new Date();
  const results = [];
  for (let i = 0; i < 400; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const h = gregorianToHijri(d);
    for (const ev of ISLAMIC_EVENTS) {
      if (ev.hijriMonth === h.month && ev.hijriDay === h.day) {
        const alreadyAdded = results.some(
          (r) => r.name === ev.name && Math.abs(r.diff - i) < 360
        );
        if (!alreadyAdded) {
          results.push({
            name: ev.name,
            arabicName: ev.arabicName,
            icon: ev.icon,
            color: ev.color,
            date: d,
            hijriStr: `${ev.hijriDay} ${(_a = HIJRI_MONTHS[ev.hijriMonth - 1]) == null ? void 0 : _a.en}`,
            diff: i
          });
        }
      }
    }
    if (results.length >= 5) break;
  }
  return results.map(({ diff: _diff, ...r }) => r);
}
function TodayFlipCard() {
  const [flipped, setFlipped] = reactExports.useState(false);
  const today = /* @__PURE__ */ new Date();
  const hijri = gregorianToHijri(today);
  const gregStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: "perspective cursor-pointer select-none mx-auto",
      style: {
        width: "100%",
        maxWidth: 420,
        height: 180,
        background: "transparent",
        border: "none",
        padding: 0
      },
      onClick: () => setFlipped((f) => !f),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          style: {
            transformStyle: "preserve-3d",
            position: "relative",
            width: "100%",
            height: "100%"
          },
          animate: { rotateY: flipped ? 180 : 0 },
          transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card-strong absolute inset-0 flex flex-col items-center justify-center gap-2",
                style: { backfaceVisibility: "hidden" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs font-semibold uppercase tracking-widest",
                      style: { color: "var(--color-gold)" },
                      children: "Hijri Date"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text",
                      style: { color: "var(--color-emerald)", fontSize: "1.8rem" },
                      children: hijri.arabicFormatted
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "#666" }, children: hijri.formatted }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", style: { color: "#bbb" }, children: "Tap to see Gregorian →" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card-strong absolute inset-0 flex flex-col items-center justify-center gap-2",
                style: { backfaceVisibility: "hidden", transform: "rotateY(180deg)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs font-semibold uppercase tracking-widest",
                      style: { color: "var(--color-sky)" },
                      children: "Gregorian Date"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold", style: { color: "#333" }, children: gregStr }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", style: { color: "#bbb" }, children: "← Tap to see Hijri" })
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function CalendarPage() {
  const today = /* @__PURE__ */ new Date();
  const [currentMonth, setCurrentMonth] = reactExports.useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [slideDir, setSlideDir] = reactExports.useState(1);
  const [converterInput, setConverterInput] = reactExports.useState("");
  const [converterResult, setConverterResult] = reactExports.useState(null);
  const calYear = currentMonth.getFullYear();
  const calMonth = currentMonth.getMonth();
  const calDays = reactExports.useMemo(
    () => buildCalendarGrid(calYear, calMonth),
    [calYear, calMonth]
  );
  const upcomingEvents = reactExports.useMemo(() => getUpcomingEvents(), []);
  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
  const hijriMonthInfo = reactExports.useMemo(() => {
    const midDate = new Date(calYear, calMonth, 15);
    return gregorianToHijri(midDate);
  }, [calYear, calMonth]);
  const navigate = (dir) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: {
        background: "linear-gradient(160deg, #FAFAF8 0%, rgba(135,206,235,0.08) 40%, rgba(201,168,76,0.06) 100%)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "fixed inset-0 overflow-hidden pointer-events-none",
            style: { zIndex: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-10 left-1/4 w-80 h-80 rounded-full opacity-8 animate-morph",
                  style: {
                    background: "radial-gradient(circle, var(--color-sky) 0%, transparent 70%)",
                    animationDelay: "1s"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute bottom-20 right-1/4 w-64 h-64 rounded-full opacity-8 animate-morph",
                  style: {
                    background: "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
                    animationDelay: "4s"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "text-center mb-10",
              initial: { opacity: 0, y: -30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    className: "arabic-text mb-2",
                    style: { fontSize: "2rem", color: "var(--color-gold)" },
                    animate: { opacity: [0.8, 1, 0.8] },
                    transition: { duration: 3, repeat: Number.POSITIVE_INFINITY },
                    children: "التقويم الإسلامي"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl sm:text-4xl font-bold text-gold-gradient", children: "Islamic Calendar" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-2", style: { color: "#888" }, children: "Hijri & Gregorian dual calendar with Islamic events" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mt-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "mb-10",
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.2 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(TodayFlipCard, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "glass-card-strong p-5 sm:p-7 mb-8",
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.35 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.button,
                    {
                      type: "button",
                      onClick: () => navigate(-1),
                      className: "btn-outline-gold p-2.5 rounded-xl",
                      whileHover: { scale: 1.08 },
                      whileTap: { scale: 0.92 },
                      "data-ocid": "calendar.pagination_prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.h2,
                      {
                        className: "text-xl font-bold",
                        style: { color: "#333" },
                        initial: { opacity: 0, y: slideDir * 12 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.35 },
                        children: monthLabel
                      },
                      monthLabel
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.p,
                      {
                        className: "arabic-sm text-xs",
                        style: { color: "var(--color-gold)" },
                        initial: { opacity: 0, y: slideDir * 8 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.35, delay: 0.05 },
                        children: [
                          hijriMonthInfo.arabicMonthName,
                          " ",
                          hijriMonthInfo.year,
                          " هـ"
                        ]
                      },
                      hijriMonthInfo.arabicMonthName
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.button,
                    {
                      type: "button",
                      onClick: () => navigate(1),
                      className: "btn-outline-gold p-2.5 rounded-xl",
                      whileHover: { scale: 1.08 },
                      whileTap: { scale: 0.92 },
                      "data-ocid": "calendar.pagination_next",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 mb-2", children: DAY_NAMES.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs font-bold",
                      style: { color: i === 5 ? "var(--color-emerald)" : "#666" },
                      children: d
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs arabic-sm",
                      style: {
                        color: i === 5 ? "var(--color-emerald)" : "#bbb",
                        fontSize: "0.6rem"
                      },
                      children: DAY_NAMES_AR[i]
                    }
                  )
                ] }, d)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "grid grid-cols-7 gap-0.5",
                    initial: { opacity: 0, x: slideDir * 40 },
                    animate: { opacity: 1, x: 0 },
                    exit: { opacity: 0, x: slideDir * -40 },
                    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
                    children: calDays.map((day, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        className: [
                          "relative p-1 sm:p-1.5 rounded-lg text-center cursor-default transition-smooth",
                          day.isCurrentMonth ? "" : "opacity-30",
                          day.holyClass ?? "",
                          day.isToday ? "ring-2 ring-offset-1" : ""
                        ].join(" "),
                        onClick: () => {
                        },
                        onKeyDown: (e) => {
                          if (e.key === "Enter" || e.key === " ") ;
                        },
                        style: {
                          minHeight: 52,
                          outline: day.isToday ? "2px solid var(--color-gold)" : void 0,
                          outlineOffset: day.isToday ? "1px" : void 0,
                          background: day.isToday ? "linear-gradient(135deg, rgba(201,168,76,0.25), rgba(27,107,58,0.15))" : day.holyClass ? void 0 : "transparent",
                          border: day.isToday ? "2px solid var(--color-gold)" : day.holyClass ? void 0 : "none",
                          boxShadow: day.isToday ? "0 0 12px rgba(201,168,76,0.4)" : "none"
                        },
                        whileHover: day.isCurrentMonth ? { scale: 1.06 } : {},
                        initial: { opacity: 0, scale: 0.85 },
                        animate: { opacity: day.isCurrentMonth ? 1 : 0.3, scale: 1 },
                        transition: { delay: idx * 5e-3, duration: 0.25 },
                        title: day.holyLabel ?? void 0,
                        "data-ocid": day.isCurrentMonth ? `calendar.item.${idx + 1}` : void 0,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs sm:text-sm font-bold leading-none",
                              style: {
                                color: day.isToday ? "var(--color-gold)" : day.isCurrentMonth ? "#333" : "#aaa"
                              },
                              children: day.gregorianDay
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs leading-none mt-0.5",
                              style: {
                                color: day.isToday ? "var(--color-emerald)" : "#999",
                                fontSize: "0.6rem"
                              },
                              children: day.hijriDay
                            }
                          ),
                          day.holyLabel && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full",
                              style: { background: "var(--color-gold)" }
                            }
                          )
                        ]
                      },
                      `${day.date.toISOString()}-${idx}`
                    ))
                  },
                  `${calYear}-${calMonth}`
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-wrap gap-3 mt-5 pt-4 border-t border-dashed",
                    style: { borderColor: "rgba(201,168,76,0.2)" },
                    children: [
                      [
                        { color: "#dcfce7", border: "#bbf7d0", label: "Ramadan" },
                        { color: "#fef3c7", border: "#fcd34d", label: "Eid Days" },
                        { color: "#e0f2fe", border: "#7dd3fc", label: "Mawlid" },
                        { color: "#f1f5f9", border: "#cbd5e1", label: "White Days" }
                      ].map((leg) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-3 h-3 rounded-sm border",
                            style: { background: leg.color, borderColor: leg.border }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#888" }, children: leg.label })
                      ] }, leg.label)),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-3 h-3 rounded-sm border-2",
                            style: { borderColor: "var(--color-emerald)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "#888" }, children: "Arafah" })
                      ] })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "glass-card p-5",
                initial: { opacity: 0, x: -30 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.5 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18, style: { color: "var(--color-gold)" } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-base", style: { color: "#333" }, children: "Upcoming Islamic Events" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "calendar.list", children: upcomingEvents.map((ev, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      className: "flex items-center gap-3 p-3 rounded-xl",
                      style: {
                        background: "rgba(255,255,255,0.65)",
                        border: "1px solid rgba(201,168,76,0.15)"
                      },
                      initial: { opacity: 0, x: -20 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 0.55 + i * 0.08 },
                      whileHover: { x: 4 },
                      "data-ocid": `calendar.event.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: ev.icon }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-sm font-semibold truncate",
                              style: { color: "#333" },
                              children: ev.name
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "arabic-sm",
                              style: { fontSize: "0.8rem", color: "var(--color-gold)" },
                              children: ev.arabicName
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs", style: { color: "#888" }, children: [
                            ev.date.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            }),
                            " ",
                            "· ",
                            ev.hijriStr
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-2 h-8 rounded-full flex-shrink-0",
                            style: { background: ev.color }
                          }
                        )
                      ]
                    },
                    ev.name
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "glass-card p-5",
                initial: { opacity: 0, x: 30 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.55 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 18, style: { color: "var(--color-emerald)" } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-base", style: { color: "#333" }, children: "Hijri Date Converter" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "gregorian-date-input",
                          className: "text-xs font-semibold mb-1 block",
                          style: { color: "#666" },
                          children: "Enter Gregorian Date"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: "gregorian-date-input",
                          type: "date",
                          value: converterInput,
                          onChange: (e) => {
                            setConverterInput(e.target.value);
                            setConverterResult(null);
                          },
                          className: "w-full glass-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-gold)] rounded-xl",
                          style: { border: "1.5px solid rgba(201,168,76,0.3)" },
                          "data-ocid": "calendar.converter_input"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: handleConvert,
                          className: "btn-gold flex-1 py-2.5 text-sm justify-center",
                          "data-ocid": "calendar.converter_submit_button",
                          children: "Convert to Hijri"
                        }
                      ),
                      converterResult && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: resetConverter,
                          className: "btn-outline-gold px-3 py-2.5 rounded-xl",
                          "data-ocid": "calendar.converter_reset_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 14 })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: converterResult && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        className: "glass-card-strong p-4 rounded-2xl text-center",
                        initial: { opacity: 0, scale: 0.9, y: 10 },
                        animate: { opacity: 1, scale: 1, y: 0 },
                        exit: { opacity: 0, scale: 0.9, y: 10 },
                        transition: { duration: 0.35 },
                        "data-ocid": "calendar.converter_result",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "arabic-text mb-1 animate-breathe",
                              style: { color: "var(--color-gold)", fontSize: "1.5rem" },
                              children: converterResult.arabicFormatted
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-sm font-semibold",
                              style: { color: "#444" },
                              children: converterResult.formatted
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              className: "text-xs mt-1",
                              style: { color: "var(--color-emerald)" },
                              children: [
                                converterResult.monthName,
                                " —",
                                " ",
                                converterResult.arabicMonthName
                              ]
                            }
                          )
                        ]
                      }
                    ) }),
                    !converterResult && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.p,
                      {
                        className: "text-center text-xs",
                        style: { color: "#bbb" },
                        animate: { opacity: [0.5, 1, 0.5] },
                        transition: {
                          duration: 2.5,
                          repeat: Number.POSITIVE_INFINITY
                        },
                        children: "Select any Gregorian date to instantly see the Hijri equivalent"
                      }
                    )
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "mt-12 text-center",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.9 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex-1 h-px",
                      style: {
                        background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "arabic-text",
                      style: { color: "var(--color-gold)", fontSize: "1.2rem" },
                      children: "☾ ✦ ☾"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex-1 h-px",
                      style: {
                        background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)"
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "#aaa" }, children: "Islamic calendar dates are approximate based on astronomical calculations" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  CalendarPage as default
};
