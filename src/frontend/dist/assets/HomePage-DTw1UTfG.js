import { j as jsxRuntimeExports, L as Link } from "./index-D9xzzaT0.js";
import { u as usePrayerTimes } from "./usePrayerTimes-DsAlZbvZ.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import "./hijriCalendar-wUzKeVbb.js";
import "./prayerCalculator-BYwKL6gx.js";
const FEATURES = [
  {
    path: "/prayer",
    emoji: "🕌",
    title: "Prayer Times",
    desc: "Auto-calculated times for your city, no location needed",
    color: "#1B6B3A"
  },
  {
    path: "/tasbih",
    emoji: "📿",
    title: "Tasbih Counter",
    desc: "Digital dhikr counter with haptic feedback and targets",
    color: "#C9A84C"
  },
  {
    path: "/quran",
    emoji: "📖",
    title: "Holy Quran",
    desc: "Al-Fatiha, Al-Baqarah with translation and word meanings",
    color: "#1B6B3A"
  },
  {
    path: "/asma",
    emoji: "✨",
    title: "99 Names of Allah",
    desc: "Interactive cards with Arabic, meanings and audio",
    color: "#C9A84C"
  },
  {
    path: "/duas",
    emoji: "🤲",
    title: "Daily Duas",
    desc: "Morning, evening, and occasion-specific supplications",
    color: "#87CEEB"
  },
  {
    path: "/calendar",
    emoji: "📅",
    title: "Hijri Calendar",
    desc: "Dual Gregorian-Islamic calendar with holy days highlighted",
    color: "#1B6B3A"
  },
  {
    path: "/tracker",
    emoji: "📊",
    title: "Prayer Tracker",
    desc: "Log on-time, late, or missed prayers to build consistency",
    color: "#C9A84C"
  },
  {
    path: "/zakat",
    emoji: "⚡",
    title: "Zakat Calculator",
    desc: "Gold, silver, cash and business assets zakat calculator",
    color: "#1B6B3A"
  },
  {
    path: "/qibla",
    emoji: "🧭",
    title: "Qibla Finder",
    desc: "Accurate compass direction to the Holy Kaaba",
    color: "#C9A84C"
  },
  {
    path: "/hadith",
    emoji: "💬",
    title: "Hadith Database",
    desc: "Verified hadiths from Bukhari, Muslim and more",
    color: "#1B6B3A"
  },
  {
    path: "/mood",
    emoji: "❤️",
    title: "Verse for My Mood",
    desc: "Find Quranic comfort matched to how you feel right now",
    color: "#C9A84C"
  },
  {
    path: "/sunnah",
    emoji: "⭐",
    title: "Sunnah Tracker",
    desc: "Daily checklist of Prophetic habits with progress",
    color: "#87CEEB"
  },
  {
    path: "/nikah",
    emoji: "💍",
    title: "Nikah Guide",
    desc: "Complete halal matchmaking and marriage guidance",
    color: "#C9A84C"
  },
  {
    path: "/wellness",
    emoji: "🌸",
    title: "Women's Wellness",
    desc: "Spiritual and physical wellness for Muslimahs",
    color: "#1B6B3A"
  },
  {
    path: "/beauty",
    emoji: "🌿",
    title: "Prophetic Beauty",
    desc: "Sunnah skincare, nutrition and natural remedies",
    color: "#C9A84C"
  },
  {
    path: "/analytics",
    emoji: "📈",
    title: "Spiritual Analytics",
    desc: "Year-in-review of your worship and consistency",
    color: "#1B6B3A"
  },
  {
    path: "/mental-health",
    emoji: "🧘",
    title: "Mental Health",
    desc: "Dhikr-integrated mindfulness and spiritual counseling",
    color: "#87CEEB"
  },
  {
    path: "/ramadan",
    emoji: "🌙",
    title: "Ramadan Planner",
    desc: "Taraweeh, Laylatul Qadr tracker and Ramadan journal",
    color: "#C9A84C"
  },
  {
    path: "/jummah",
    emoji: "🕋",
    title: "Jummah Routine",
    desc: "Surah Al-Kahf, salawat, ghusl and accepted supplication",
    color: "#1B6B3A"
  }
];
const QUICK = [
  {
    path: "/prayer",
    emoji: "🕌",
    title: "Prayer Times",
    subtitle: "Next prayer countdown"
  },
  {
    path: "/tasbih",
    emoji: "📿",
    title: "Tasbih",
    subtitle: "Track your dhikr"
  },
  { path: "/quran", emoji: "📖", title: "Quran", subtitle: "Read Al-Fatiha" },
  { path: "/asma", emoji: "✨", title: "99 Names", subtitle: "Asma ul-Husna" }
];
function getGreeting() {
  const h = (/* @__PURE__ */ new Date()).getHours();
  if (h < 5) return "Assalamu Alaykum — Late Night Blessings";
  if (h < 12) return "Assalamu Alaykum — Good Morning";
  if (h < 17) return "Assalamu Alaykum — Good Afternoon";
  if (h < 20) return "Assalamu Alaykum — Good Evening";
  return "Assalamu Alaykum — Good Night";
}
function HomePage() {
  const { prayers, nextPrayer, countdown, hijriDate, city } = usePrayerTimes();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto space-y-8 pb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
        className: "relative overflow-hidden rounded-3xl",
        style: {
          background: "linear-gradient(135deg, rgba(255,255,255,0.85), rgba(245,233,200,0.6))",
          border: "1px solid rgba(201,168,76,0.3)",
          boxShadow: "0 8px 40px rgba(201,168,76,0.15)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-20",
              style: {
                backgroundImage: "url(/assets/generated/islamic-hero.dim_1400x600.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-6 md:p-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.2 },
                  className: "text-sm font-semibold tracking-widest uppercase mb-2",
                  style: { color: "var(--color-emerald)" },
                  children: getGreeting()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.h1,
                {
                  initial: { opacity: 0, x: -30 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.35 },
                  className: "text-3xl md:text-4xl font-bold leading-tight",
                  style: { color: "#1a1a1a" },
                  children: [
                    "Your Complete",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold-gradient ml-2", children: "Islamic Companion" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, x: -20 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.5 },
                  className: "mt-3 text-base",
                  style: { color: "#4b5563" },
                  children: "Prayer times · Quran · Duas · Tasbih · Zakat · and 100+ features — all in one beautiful app."
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.65 },
                  className: "mt-4 flex flex-wrap gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "inline-flex items-center gap-1.5 text-sm px-4 py-1.5 rounded-full font-medium",
                        style: {
                          background: "rgba(201,168,76,0.15)",
                          border: "1px solid rgba(201,168,76,0.4)",
                          color: "var(--color-gold)"
                        },
                        children: [
                          "📍 ",
                          city
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "inline-flex items-center gap-1.5 text-sm px-4 py-1.5 rounded-full font-medium arabic-sm",
                        style: {
                          background: "rgba(27,107,58,0.1)",
                          border: "1px solid rgba(27,107,58,0.3)",
                          color: "var(--color-emerald)"
                        },
                        children: hijriDate.arabicFormatted
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.6, rotate: -20 },
                animate: { opacity: 1, scale: 1, rotate: 0 },
                transition: { delay: 0.3, duration: 0.8, type: "spring" },
                className: "hidden md:flex flex-col items-center gap-2 flex-shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-28 h-28 flex items-center justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      className: "absolute animate-spin-slow",
                      width: "112",
                      height: "112",
                      viewBox: "0 0 112 112",
                      "aria-hidden": "true",
                      role: "presentation",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "rect",
                          {
                            x: "20",
                            y: "20",
                            width: "72",
                            height: "72",
                            fill: "none",
                            stroke: "rgba(201,168,76,0.3)",
                            strokeWidth: "1"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "rect",
                          {
                            x: "20",
                            y: "20",
                            width: "72",
                            height: "72",
                            fill: "rgba(201,168,76,0.07)",
                            stroke: "rgba(201,168,76,0.25)",
                            strokeWidth: "1",
                            transform: "rotate(45 56 56)"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "svg",
                    {
                      className: "absolute animate-spin-reverse",
                      width: "80",
                      height: "80",
                      viewBox: "0 0 80 80",
                      "aria-hidden": "true",
                      role: "presentation",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "polygon",
                        {
                          points: "40,5 50,28 75,28 55,43 62,67 40,52 18,67 25,43 5,28 30,28",
                          fill: "none",
                          stroke: "rgba(27,107,58,0.3)",
                          strokeWidth: "1"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl animate-breathe", children: "🕌" })
                ] })
              }
            )
          ] })
        ]
      }
    ),
    nextPrayer && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        transition: { delay: 0.4, duration: 0.5 },
        className: "rounded-2xl p-1",
        style: {
          background: "linear-gradient(135deg, var(--color-gold), var(--color-emerald))"
        },
        "data-ocid": "home.next-prayer.card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center gap-4",
            style: {
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(20px)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-16 h-16 flex-shrink-0 flex items-center justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "svg",
                  {
                    className: "absolute inset-0 animate-spin-slow",
                    width: "64",
                    height: "64",
                    viewBox: "0 0 64 64",
                    "aria-hidden": "true",
                    role: "presentation",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "32",
                        cy: "32",
                        r: "28",
                        fill: "none",
                        stroke: "rgba(201,168,76,0.25)",
                        strokeWidth: "2",
                        strokeDasharray: "8 4"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-12 h-12 rounded-full flex items-center justify-center animate-glow-pulse",
                    style: {
                      background: "linear-gradient(135deg, var(--color-gold), var(--color-emerald-light))"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: nextPrayer.emoji })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-semibold uppercase tracking-widest mb-0.5",
                    style: { color: "#9ca3af" },
                    children: "Next Prayer"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-bold", style: { color: "#1a1a1a" }, children: [
                  nextPrayer.name,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "ml-2 arabic-sm text-base",
                      style: { color: "var(--color-gold)" },
                      children: nextPrayer.arabicName
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", style: { color: "#6b7280" }, children: [
                  "at ",
                  nextPrayer.time
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-semibold uppercase tracking-widest mb-1",
                    style: { color: "#9ca3af" },
                    children: "Starts in"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-1 text-3xl font-bold countdown-digit",
                    style: {
                      color: "var(--color-gold)",
                      fontFamily: "var(--font-mono)"
                    },
                    "data-ocid": "home.countdown.display",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: countdown.hours }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "animate-breathe text-2xl",
                          style: { color: "var(--color-emerald)" },
                          children: ":"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: countdown.minutes }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "animate-breathe text-2xl",
                          style: { color: "var(--color-emerald)" },
                          children: ":"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: countdown.seconds })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.h2,
        {
          initial: { opacity: 0, x: -20 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: 0.5 },
          className: "text-xl font-bold mb-4",
          style: { color: "#1a1a1a" },
          children: "Quick Access"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: QUICK.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.55 + i * 0.1, duration: 0.5 },
          className: "perspective",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: item.path,
              className: "card-3d glass-card block p-4 text-center hover:border-[rgba(201,168,76,0.5)]",
              "data-ocid": `home.quick-access.${item.title.toLowerCase().replace(/\s+/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-2 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "animate-float",
                    style: { animationDelay: `${i * 0.8}s` },
                    children: item.emoji
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold", style: { color: "#1a1a1a" }, children: item.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-0.5", style: { color: "#9ca3af" }, children: item.subtitle })
              ]
            }
          )
        },
        item.path
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.6 },
        className: "glass-card p-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold mb-4", style: { color: "#1a1a1a" }, children: "Today's Prayer Times" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 md:grid-cols-6 gap-3", children: prayers.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.8 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.65 + i * 0.07 },
              className: "flex flex-col items-center gap-1 py-3 px-2 rounded-xl transition-smooth hover:scale-105",
              style: {
                background: (nextPrayer == null ? void 0 : nextPrayer.key) === p.key ? "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(27,107,58,0.15))" : "rgba(255,255,255,0.5)",
                border: (nextPrayer == null ? void 0 : nextPrayer.key) === p.key ? "1px solid rgba(201,168,76,0.5)" : "1px solid rgba(201,168,76,0.15)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: p.emoji }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs font-bold",
                    style: {
                      color: (nextPrayer == null ? void 0 : nextPrayer.key) === p.key ? "var(--color-gold)" : "#374151"
                    },
                    children: p.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-sm font-mono font-semibold countdown-digit",
                    style: {
                      color: (nextPrayer == null ? void 0 : nextPrayer.key) === p.key ? "var(--color-gold)" : "var(--color-emerald)"
                    },
                    children: p.time
                  }
                )
              ]
            },
            p.key
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.7 },
          className: "mb-6 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold", style: { color: "#1a1a1a" }, children: "Explore All Features" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", style: { color: "#6b7280" }, children: "100+ Islamic tools in one beautiful place" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mt-4 max-w-xs mx-auto" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4", children: FEATURES.map((feat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { delay: i % 5 * 0.06, duration: 0.5 },
          className: "perspective",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: feat.path,
              className: "card-3d glass-card block p-4 h-full text-center hover:border-[rgba(201,168,76,0.45)] group transition-smooth",
              "data-ocid": `home.feature.${feat.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl transition-smooth group-hover:scale-110 group-hover:rotate-3",
                    style: {
                      background: `${feat.color}18`,
                      border: `1px solid ${feat.color}30`
                    },
                    children: feat.emoji
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-bold leading-tight mb-1",
                    style: { color: "#1a1a1a" },
                    children: feat.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-[10px] leading-snug line-clamp-2",
                    style: { color: "#9ca3af" },
                    children: feat.desc
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "mt-3 text-[10px] font-semibold uppercase tracking-widest transition-smooth group-hover:gap-2 flex items-center justify-center gap-1",
                    style: { color: feat.color },
                    children: [
                      "Explore",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "transition-transform group-hover:translate-x-1", children: "→" })
                    ]
                  }
                )
              ]
            }
          )
        },
        feat.path
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { delay: 0.2 },
        className: "text-center py-8",
        style: { borderTop: "1px solid rgba(201,168,76,0.2)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "arabic-text text-2xl animate-breathe",
              style: {
                color: "var(--color-gold)",
                textShadow: "0 2px 12px rgba(201,168,76,0.25)"
              },
              children: "بارك الله فيكم"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm mt-2 italic",
              style: { color: "var(--color-emerald)" },
              children: "May Allah bless you and your family"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs mt-4", style: { color: "#9ca3af" }, children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            ". Built with love using",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "underline transition-smooth hover:text-[var(--color-gold)]",
                children: "caffeine.ai"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
