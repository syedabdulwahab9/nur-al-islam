import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { d as useSunnahCompletions, e as useCompleteSunnah } from "./useBackend-LZeriQjh.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import { R as ResponsiveContainer, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, B as Bar } from "./generateCategoricalChart-BY6nU9Gf.js";
import { B as BarChart } from "./BarChart-CLGlUYuP.js";
const SUNNAH_PRACTICES = [
  {
    id: "miswak",
    title: "Use Miswak",
    arabicTitle: "السواك",
    description: "Clean your teeth with miswak (or toothbrush) especially before prayer, after waking, and entering the home.",
    reference: "Sahih al-Bukhari 887",
    category: "hygiene",
    icon: "🌿"
  },
  {
    id: "bismillah",
    title: "Say Bismillah Before Every Action",
    arabicTitle: "البسملة",
    description: "Begin every significant action with 'Bismillah' — eating, drinking, entering the home, starting work.",
    reference: "Ibn Majah 1:1",
    category: "dhikr",
    icon: "✨"
  },
  {
    id: "right-side",
    title: "Start Actions from the Right",
    arabicTitle: "البداية باليمين",
    description: "Begin with the right side when wearing clothes, shoes, entering the mosque, and other actions.",
    reference: "Sahih al-Bukhari 168",
    category: "daily",
    icon: "👉"
  },
  {
    id: "sleep-right",
    title: "Sleep on Right Side",
    arabicTitle: "النوم على الجنب الأيمن",
    description: "Sleep on your right side. This is the Prophetic position and has been confirmed by modern medicine as beneficial for the heart.",
    reference: "Sahih al-Bukhari 247",
    category: "sleep",
    icon: "😴"
  },
  {
    id: "greet-salam",
    title: "Greet with Salam",
    arabicTitle: "إلقاء السلام",
    description: "Spread the Islamic greeting — 'As-salamu alaykum' — especially to those you know and those you don't.",
    reference: "Sahih al-Bukhari 12",
    category: "social",
    icon: "🤝"
  },
  {
    id: "fajr-sunnah",
    title: "Pray Two Sunnah of Fajr",
    arabicTitle: "سنة الفجر القبلية",
    description: "The Prophet ﷺ never missed the two Sunnah rak'ah before Fajr — they are better than the world and what it contains.",
    reference: "Sahih Muslim 725",
    category: "prayer",
    icon: "🌅"
  },
  {
    id: "dates",
    title: "Eat Dates",
    arabicTitle: "أكل التمر",
    description: "Eat dates, especially on an empty stomach. The Prophet ﷺ would eat odd numbers of Ajwa dates before Fajr prayer.",
    reference: "Sahih al-Bukhari 5445",
    category: "nutrition",
    icon: "🌴"
  },
  {
    id: "surah-sajdah",
    title: "Recite Surah As-Sajdah on Friday Morning",
    arabicTitle: "سورة السجدة صباح الجمعة",
    description: "The Prophet ﷺ would not sleep until he recited Surah As-Sajdah and Surah Al-Mulk every night.",
    reference: "At-Tirmidhi 2892",
    category: "quran",
    icon: "📖"
  },
  {
    id: "charity",
    title: "Give Charity Daily",
    arabicTitle: "الصدقة اليومية",
    description: "Give in charity every day — even a small amount. Every good act is charity: a smile, removing harm from the path, kind words.",
    reference: "Sahih al-Bukhari 2989",
    category: "social",
    icon: "💝"
  },
  {
    id: "three-sips",
    title: "Drink in Three Sips While Seated",
    arabicTitle: "الشرب في ثلاثة أنفاس قاعداً",
    description: "Drink water while seated, in three separate sips, saying Bismillah before and Alhamdulillah after.",
    reference: "At-Tirmidhi 1885",
    category: "nutrition",
    icon: "💧"
  },
  {
    id: "dhikr-morning",
    title: "Recite Morning Azkar",
    arabicTitle: "أذكار الصباح",
    description: "Recite the morning remembrances (azkar) after Fajr prayer for protection, barakah, and spiritual grounding throughout the day.",
    reference: "Abu Dawud 5074",
    category: "dhikr",
    icon: "🌄"
  },
  {
    id: "surah-kahf",
    title: "Recite Surah Al-Kahf on Friday",
    arabicTitle: "قراءة سورة الكهف يوم الجمعة",
    description: "Recite Surah Al-Kahf on Friday. A light will shine between the two Fridays for the one who recites it.",
    reference: "Al-Hakim 2/399",
    category: "quran",
    icon: "📜"
  },
  {
    id: "istighfar",
    title: "Seek Forgiveness 100 Times",
    arabicTitle: "الاستغفار",
    description: "Seek forgiveness (Astaghfirullah) at least 100 times daily. The Prophet ﷺ himself did this despite being sinless.",
    reference: "Sahih al-Bukhari 6307",
    category: "dhikr",
    icon: "🤲"
  },
  {
    id: "salawat",
    title: "Send Blessings on the Prophet ﷺ",
    arabicTitle: "الصلاة على النبي",
    description: "Send abundant salawat upon the Prophet ﷺ, especially on Fridays. This brings Allah's mercy and blessings upon you.",
    reference: "Sahih Muslim 408",
    category: "dhikr",
    icon: "☮️"
  },
  {
    id: "tahajjud",
    title: "Pray Tahajjud",
    arabicTitle: "صلاة التهجد",
    description: "Rise in the last third of the night to pray Tahajjud. Allah descends to the lowest heaven asking: 'Who is calling upon Me that I may answer them?'",
    reference: "Sahih al-Bukhari 1145",
    category: "prayer",
    icon: "🌙"
  }
];
const TODAY = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
const CATEGORIES = [
  "All",
  "Prayer",
  "Nutrition",
  "Sleep",
  "Social",
  "Hygiene",
  "Dhikr",
  "Quran",
  "Daily"
];
const QUOTES = [
  {
    text: "Whoever revives my Sunnah has loved me, and whoever loves me will be with me in Paradise.",
    source: "At-Tirmidhi 2678"
  },
  {
    text: "The most beloved deed to Allah is the most regular and constant even if it were little.",
    source: "Sahih al-Bukhari 6464"
  },
  {
    text: "Take up good deeds only as much as you are able, for the best deeds are those done consistently.",
    source: "Ibn Majah 4240"
  }
];
const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function ProgressRing({
  completed,
  total
}) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const progress = total > 0 ? completed / total : 0;
  const offset = circumference * (1 - progress);
  const isComplete = completed === total;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative w-48 h-48 mx-auto flex items-center justify-center ${isComplete ? "animate-glow-pulse" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: "192",
            height: "192",
            className: "absolute inset-0 -rotate-90",
            "aria-hidden": "true",
            role: "presentation",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: "96",
                  cy: "96",
                  r: radius,
                  fill: "none",
                  stroke: "rgba(0,0,0,0.08)",
                  strokeWidth: "10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  cx: "96",
                  cy: "96",
                  r: radius,
                  fill: "none",
                  stroke: isComplete ? "var(--color-emerald)" : "var(--color-gold)",
                  strokeWidth: "10",
                  strokeDasharray: circumference,
                  strokeDashoffset: offset,
                  strokeLinecap: "round",
                  style: {
                    transition: "stroke-dashoffset 0.6s ease, stroke 0.4s ease",
                    filter: `drop-shadow(0 0 8px ${isComplete ? "rgba(27,107,58,0.5)" : "rgba(201,168,76,0.5)"})`
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-4xl font-bold",
              style: {
                color: isComplete ? "var(--color-emerald)" : "var(--color-gold)"
              },
              children: completed
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", style: { color: "#888" }, children: [
            "of ",
            total
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs font-semibold mt-1",
              style: { color: isComplete ? "var(--color-emerald)" : "#aaa" },
              children: isComplete ? "✓ Complete!" : "Today"
            }
          )
        ] })
      ]
    }
  );
}
function SunnahTrackerPage() {
  const { data: completions = [] } = useSunnahCompletions("anonymous", TODAY);
  const completeSunnah = useCompleteSunnah();
  const completedIds = reactExports.useMemo(
    () => new Set(completions.map((c) => c.practiceId)),
    [completions]
  );
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [quoteIndex] = reactExports.useState(
    () => Math.floor(Math.random() * QUOTES.length)
  );
  const [localCompleted, setLocalCompleted] = reactExports.useState(/* @__PURE__ */ new Set());
  const allCompleted = /* @__PURE__ */ new Set([...completedIds, ...localCompleted]);
  const toggle = (practiceId) => {
    setLocalCompleted((prev) => {
      const next = new Set(prev);
      if (!allCompleted.has(practiceId)) {
        next.add(practiceId);
        completeSunnah.mutate({ date: TODAY, practiceId });
      }
      return next;
    });
  };
  const filtered = SUNNAH_PRACTICES.filter(
    (p) => activeCategory === "All" || p.category.toLowerCase() === activeCategory.toLowerCase()
  );
  const completedCount = SUNNAH_PRACTICES.filter(
    (p) => allCompleted.has(p.id)
  ).length;
  const weekData = WEEK_LABELS.map((day, i) => ({
    day,
    completed: i === 6 ? completedCount : Math.floor(Math.random() * 10) + 3
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 pointer-events-none overflow-hidden",
        style: { zIndex: 0 },
        children: ["☀️", "🌙", "⭐"].map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute text-5xl opacity-5 animate-float-slow",
            style: {
              left: `${i * 33 + 5}%`,
              top: `${i * 20 + 10}%`,
              animationDelay: `${i * 2}s`
            },
            children: e
          },
          e
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", style: { zIndex: 1 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center py-12 px-4",
          initial: { opacity: 0, y: -30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl font-bold text-gold-gradient mb-2", children: "Daily Sunnah" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "arabic-text text-3xl",
                style: { color: "var(--color-emerald)" },
                children: "السنة اليومية"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold w-48 mx-auto mt-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", style: { color: "#666" }, children: "Revive the traditions of the Prophet Muhammad ﷺ" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "max-w-sm mx-auto px-4 mb-10",
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1 },
          transition: { delay: 0.3, type: "spring" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-8 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProgressRing,
              {
                completed: completedCount,
                total: SUNNAH_PRACTICES.length
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm font-medium", style: { color: "#666" }, children: completedCount === SUNNAH_PRACTICES.length ? "🎉 Mashallah! All Sunnah completed today!" : `${SUNNAH_PRACTICES.length - completedCount} practices remaining` })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass-card p-5 text-center",
          style: { border: "1px solid rgba(201,168,76,0.3)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "italic text-sm mb-2",
                style: { color: "#444", lineHeight: 1.8 },
                children: [
                  "“",
                  QUOTES[quoteIndex].text,
                  "”"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs font-semibold",
                style: { color: "var(--color-gold)" },
                children: QUOTES[quoteIndex].source
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 justify-center", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setActiveCategory(cat),
          className: "px-4 py-2 rounded-full text-sm font-semibold transition-smooth",
          style: activeCategory === cat ? {
            background: "linear-gradient(135deg, #C9A84C, #E8C96D)",
            color: "white",
            boxShadow: "0 4px 15px rgba(201,168,76,0.35)"
          } : {
            background: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(201,168,76,0.25)",
            color: "#666"
          },
          "data-ocid": `sunnah.filter.${cat.toLowerCase()}_tab`,
          children: cat
        },
        cat
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 mb-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((practice, i) => {
        const done = allCompleted.has(practice.id);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -30 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.05 },
            "data-ocid": `sunnah.item.${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card p-4 flex items-start gap-4 transition-smooth",
                style: done ? {
                  background: "rgba(27,107,58,0.12)",
                  border: "1.5px solid rgba(27,107,58,0.4)",
                  boxShadow: "0 0 20px rgba(27,107,58,0.1)"
                } : {
                  border: "1px solid rgba(201,168,76,0.2)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl mt-0.5 shrink-0", children: practice.icon ?? "☀️" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "arabic-sm text-base",
                          style: {
                            color: done ? "var(--color-emerald)" : "var(--color-gold)"
                          },
                          children: practice.arabicTitle
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-semibold text-sm",
                          style: {
                            color: done ? "var(--color-emerald-dark)" : "#333"
                          },
                          children: practice.title
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs mb-1",
                        style: { color: "#666", lineHeight: 1.7 },
                        children: practice.description
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-xs font-medium",
                        style: { color: "#aaa" },
                        children: [
                          "📖 ",
                          practice.reference
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.button,
                    {
                      type: "button",
                      onClick: () => toggle(practice.id),
                      className: "shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-lg transition-smooth",
                      style: done ? {
                        background: "linear-gradient(135deg, #1B6B3A, #2d8f50)",
                        color: "white",
                        boxShadow: "0 4px 15px rgba(27,107,58,0.4)"
                      } : {
                        background: "rgba(255,255,255,0.8)",
                        border: "2px solid rgba(201,168,76,0.5)",
                        color: "rgba(201,168,76,0.7)"
                      },
                      whileHover: { scale: 1.1 },
                      whileTap: { scale: 0.88 },
                      "aria-label": done ? "Mark incomplete" : "Mark complete",
                      "data-ocid": `sunnah.checkbox.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          initial: { scale: 0, rotate: -90 },
                          animate: { scale: 1, rotate: 0 },
                          exit: { scale: 0 },
                          transition: { type: "spring", stiffness: 300 },
                          children: "✓"
                        },
                        "check"
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.span,
                        {
                          initial: { scale: 0 },
                          animate: { scale: 1 },
                          children: "○"
                        },
                        "empty"
                      ) })
                    }
                  )
                ]
              }
            )
          },
          practice.id
        );
      }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "glass-card p-6",
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-bold mb-4 text-center text-gold-gradient", children: "Weekly Consistency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 180, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                data: weekData,
                margin: { top: 5, right: 10, left: -20, bottom: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      stroke: "rgba(201,168,76,0.15)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "day",
                      tick: { fontSize: 12, fill: "#888" },
                      axisLine: false,
                      tickLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      tick: { fontSize: 12, fill: "#888" },
                      axisLine: false,
                      tickLine: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      contentStyle: {
                        background: "rgba(255,255,255,0.95)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        borderRadius: 8
                      },
                      labelStyle: { color: "#333" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "completed",
                      fill: "var(--color-gold)",
                      radius: [6, 6, 0, 0],
                      label: false
                    }
                  )
                ]
              }
            ) })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  SunnahTrackerPage as default
};
