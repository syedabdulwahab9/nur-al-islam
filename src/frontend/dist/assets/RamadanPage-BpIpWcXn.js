import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { g as useSaveJournal } from "./useBackend-LZeriQjh.js";
import { u as usePrayerTimes } from "./usePrayerTimes-DsAlZbvZ.js";
import { g as gregorianToHijri } from "./hijriCalendar-wUzKeVbb.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import "./prayerCalculator-BYwKL6gx.js";
const RAMADAN_QUOTES = [
  {
    text: "Whoever fasts in Ramadan out of faith and in hope of reward, his past sins will be forgiven.",
    source: "Sahih al-Bukhari & Muslim"
  },
  {
    text: "When Ramadan begins, the gates of Paradise are opened, the gates of Hell are closed, and the devils are chained.",
    source: "Sahih al-Bukhari"
  },
  {
    text: "Ramadan has come to you — a blessed month. Allah has made fasting it obligatory upon you.",
    source: "Sunan an-Nasa'i"
  },
  {
    text: "The best charity is that given in Ramadan.",
    source: "Tirmidhi — graded hasan"
  }
];
const DAILY_DEEDS = [
  { id: "quran", label: "Read Quran", arabic: "قراءة القرآن" },
  { id: "sadaqah", label: "Gave Sadaqah", arabic: "أعطيت الصدقة" },
  { id: "dua", label: "Made extra dua", arabic: "دعاء إضافي" },
  { id: "fed", label: "Fed someone", arabic: "أطعمت شخصاً" },
  { id: "dhikr", label: "Dhikr 100 times", arabic: "الذكر مئة مرة" }
];
function pad(n) {
  return String(n).padStart(2, "0");
}
function msToCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1e3));
  return {
    h: pad(Math.floor(total / 3600)),
    m: pad(Math.floor(total % 3600 / 60)),
    s: pad(total % 60)
  };
}
function RamadanPage() {
  var _a, _b;
  const { prayers, hijriDate } = usePrayerTimes();
  const today = /* @__PURE__ */ new Date();
  const hijri = gregorianToHijri(today);
  const isRamadan = hijri.month === 9;
  const [taraweeh, setTaraweeh] = reactExports.useState(/* @__PURE__ */ new Set());
  const [deeds, setDeeds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [quoteIdx, setQuoteIdx] = reactExports.useState(0);
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  const saveJournal = useSaveJournal();
  reactExports.useEffect(() => {
    const t = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(t);
  }, []);
  reactExports.useEffect(() => {
    const t = setInterval(
      () => setQuoteIdx((i) => (i + 1) % RAMADAN_QUOTES.length),
      8e3
    );
    return () => clearInterval(t);
  }, []);
  const toggleTaraweeh = (n) => setTaraweeh((p) => {
    const s = new Set(p);
    s.has(n) ? s.delete(n) : s.add(n);
    return s;
  });
  const toggleDeed = (id) => setDeeds((p) => {
    const s = new Set(p);
    s.has(id) ? s.delete(id) : s.add(id);
    return s;
  });
  const daysToRamadan = (() => {
    if (isRamadan) return 0;
    const monthsLeft = hijri.month < 9 ? 9 - hijri.month : 12 - hijri.month + 9;
    return Math.round(monthsLeft * 29.5);
  })();
  const fajrEntry = prayers.find((p) => p.key === "fajr");
  const maghribEntry = prayers.find((p) => p.key === "maghrib");
  const timeToMs = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    const target = new Date(now);
    target.setHours(h ?? 0, m ?? 0, 0, 0);
    if (target.getTime() < now.getTime()) target.setDate(target.getDate() + 1);
    return target.getTime() - now.getTime();
  };
  const suhoorCd = fajrEntry ? msToCountdown(timeToMs(fajrEntry.time)) : { h: "--", m: "--", s: "--" };
  const iftarCd = maghribEntry ? msToCountdown(timeToMs(maghribEntry.time)) : { h: "--", m: "--", s: "--" };
  const ODD_NIGHTS = [21, 23, 25, 27, 29];
  const currentNight = isRamadan ? (hijriDate == null ? void 0 : hijriDate.day) ?? 0 : 0;
  const remainingOdds = ODD_NIGHTS.filter((n) => n >= currentNight);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg,#0f2027 0%,#134d2a 40%,#C9A84C 100%)"
        },
        children: [
          ["a", "b", "c", "d", "e", "f", "g", "h"].map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                width: 6 + i * 4,
                height: 6 + i * 4,
                background: "#C9A84C",
                borderRadius: "50%",
                top: `${10 + i * 10}%`,
                left: `${5 + i * 12}%`,
                animationDelay: `${i * 0.5}s`
              }
            },
            id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-4xl mx-auto px-4 py-12 text-center", children: isRamadan ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.8 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.8 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-text text-5xl md:text-7xl animate-glow-pulse mb-3",
                    style: { color: "var(--color-gold)" },
                    children: "رمضان مبارك"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl md:text-3xl font-bold text-white", children: "Ramadan Mubarak" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/70 mt-2", children: [
                  hijriDate.day,
                  " ",
                  hijriDate.monthName,
                  " ",
                  hijriDate.year,
                  " AH"
                ] })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mb-2 uppercase tracking-widest", children: "Next Ramadan in approximately" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-6xl font-bold",
                style: { color: "var(--color-gold)" },
                children: daysToRamadan
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xl", children: "days" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-text text-3xl mt-4 text-white/80", children: "رمضان كريم" })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.1 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-lg font-bold mb-4",
                style: { color: "var(--color-emerald)" },
                children: "Suhoor & Iftar Timers"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "glass-card p-6 text-center",
                  style: {
                    background: "linear-gradient(135deg,rgba(15,12,41,0.06),rgba(30,30,70,0.04))"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-2", children: "🌙" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg text-gray-700", children: "Suhoor ends at" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500 mb-2", children: [
                      "(Fajr: ",
                      (fajrEntry == null ? void 0 : fajrEntry.time) ?? "--:--",
                      ")"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-2", children: [suhoorCd.h, suhoorCd.m, suhoorCd.s].map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-3xl font-bold countdown-digit",
                              style: { color: "var(--color-gold)" },
                              children: v
                            }
                          ),
                          i < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold text-gray-400", children: ":" })
                        ]
                      },
                      ["sh", "sm", "ss"][i]
                    )) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "glass-card p-6 text-center",
                  style: {
                    background: "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(27,107,58,0.06))"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-2", children: "🌅" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg text-gray-700", children: "Iftar at" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500 mb-2", children: [
                      "(Maghrib: ",
                      (maghribEntry == null ? void 0 : maghribEntry.time) ?? "--:--",
                      ")"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-2", children: [iftarCd.h, iftarCd.m, iftarCd.s].map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-3xl font-bold countdown-digit",
                              style: { color: "var(--color-emerald)" },
                              children: v
                            }
                          ),
                          i < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-bold text-gray-400", children: ":" })
                        ]
                      },
                      ["ih", "im", "is"][i]
                    )) })
                  ]
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.2 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "text-lg font-bold",
                  style: { color: "var(--color-gold)" },
                  children: "Taraweeh Tracker"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-sm font-semibold px-3 py-1 rounded-full",
                  style: {
                    background: "rgba(201,168,76,0.15)",
                    color: "var(--color-gold)"
                  },
                  children: [
                    taraweeh.size,
                    "/20 rak'ahs"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-10 gap-2", children: Array.from({ length: 20 }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.button,
              {
                type: "button",
                whileTap: { scale: 0.85 },
                "data-ocid": `ramadan.taraweeh.${n}`,
                onClick: () => toggleTaraweeh(n),
                className: "aspect-square rounded-full flex items-center justify-center text-xs font-bold transition-smooth",
                style: {
                  background: taraweeh.has(n) ? "linear-gradient(135deg,#C9A84C,#E8C96D)" : "rgba(201,168,76,0.1)",
                  color: taraweeh.has(n) ? "white" : "#C9A84C",
                  boxShadow: taraweeh.has(n) ? "0 0 12px rgba(201,168,76,0.6)" : "none"
                },
                children: n
              },
              n
            )) })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.3 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card p-6 text-center animate-glow-pulse",
              style: {
                background: "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(15,12,41,0.06))"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-3", children: "✨" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-lg font-bold mb-1",
                    style: { color: "var(--color-gold)" },
                    children: "Laylatul Qadr"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-text text-2xl mb-2",
                    style: { color: "var(--color-gold)" },
                    children: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 italic mb-4", children: '"The Night of Power is better than a thousand months." — Quran 97:3' }),
                isRamadan ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-gray-600 mb-3", children: "Remaining odd nights in last 10:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-3 flex-wrap", children: ODD_NIGHTS.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      animate: remainingOdds.includes(n) ? { scale: [1, 1.05, 1] } : {},
                      transition: {
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY
                      },
                      className: "w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm",
                      style: {
                        background: remainingOdds.includes(n) ? "linear-gradient(135deg,#C9A84C,#E8C96D)" : "rgba(0,0,0,0.05)",
                        color: remainingOdds.includes(n) ? "white" : "#999",
                        boxShadow: remainingOdds.includes(n) ? "0 0 20px rgba(201,168,76,0.8)" : "none"
                      },
                      children: n
                    },
                    n
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500 mt-3", children: [
                    remainingOdds.length,
                    " odd night",
                    remainingOdds.length !== 1 ? "s" : "",
                    " remaining"
                  ] })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: "Begin your spiritual journey in Ramadan to seek Laylatul Qadr." })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-lg font-bold mb-4",
                style: { color: "var(--color-emerald)" },
                children: "Daily Good Deeds"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: DAILY_DEEDS.map((deed, _i) => {
              const done = deeds.has(deed.id);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.button,
                {
                  type: "button",
                  whileTap: { scale: 0.97 },
                  "data-ocid": `ramadan.deed.${deed.id}`,
                  onClick: () => toggleDeed(deed.id),
                  className: `w-full flex items-center gap-4 p-3 rounded-xl text-left transition-smooth ${done ? "bg-emerald-50" : "hover:bg-amber-50"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-8 h-8 rounded-full flex items-center justify-center transition-smooth ${done ? "bg-emerald-500" : "border-2 border-gray-300"}`,
                        style: done ? { boxShadow: "0 0 10px rgba(27,107,58,0.4)" } : {},
                        children: done && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.span,
                          {
                            initial: { scale: 0 },
                            animate: { scale: 1 },
                            className: "text-white text-sm font-bold",
                            children: "✓"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `font-semibold text-sm ${done ? "text-emerald-700" : "text-gray-700"}`,
                          children: deed.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-sm",
                          style: {
                            color: "var(--color-gold)",
                            fontSize: "0.95em"
                          },
                          children: deed.arabic
                        }
                      )
                    ] }),
                    done && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "✨" })
                  ]
                },
                deed.id
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "ramadan.deeds.save_button",
                onClick: () => saveJournal.mutate({
                  entryText: `Ramadan deeds: ${Array.from(deeds).join(", ")}`,
                  mood: "grateful"
                }),
                disabled: deeds.size === 0,
                className: "mt-4 w-full btn-emerald justify-center disabled:opacity-40",
                children: "Save Today's Deeds"
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.5 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card p-6 text-center",
              style: {
                background: "linear-gradient(135deg,rgba(201,168,76,0.06),rgba(27,107,58,0.06))"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-4", children: "🕌" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -10 },
                    transition: { duration: 0.5 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-gray-700 italic mb-2 leading-relaxed", children: [
                        '\\"',
                        (_a = RAMADAN_QUOTES[quoteIdx]) == null ? void 0 : _a.text,
                        '\\"'
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 font-semibold", children: (_b = RAMADAN_QUOTES[quoteIdx]) == null ? void 0 : _b.source })
                    ]
                  },
                  quoteIdx
                ) })
              ]
            }
          )
        }
      )
    ] })
  ] });
}
export {
  RamadanPage as default
};
