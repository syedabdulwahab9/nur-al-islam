import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { S as Sparkles, H as Heart } from "./sparkles-kE4zJUEv.js";
import { c as createLucideIcon } from "./createLucideIcon-DV2k5B4_.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import { a as Calendar, C as ChevronLeft } from "./chevron-left-GI8T7XtX.js";
import { B as BookOpen } from "./book-open-Dmzq_uI8.js";
import { C as ChevronRight } from "./chevron-right-CmGa-xzY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5", key: "1u7htd" }],
  ["path", { d: "M15 12h.01", key: "1k8ypt" }],
  [
    "path",
    {
      d: "M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",
      key: "11xh7x"
    }
  ],
  ["path", { d: "M9 12h.01", key: "157uk2" }]
];
const Baby = createLucideIcon("baby", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
const WTABS = [
  {
    id: "hayd",
    label: "Hayd Tracker",
    arabic: "الحيض",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 16 })
  },
  {
    id: "nifas",
    label: "Nifas Tracker",
    arabic: "النفاس",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 16 })
  },
  {
    id: "pregnancy",
    label: "Pregnancy",
    arabic: "الحمل",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Baby, { size: 16 })
  },
  {
    id: "scholars",
    label: "Scholars",
    arabic: "العالمات",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 16 })
  }
];
const PREGNANCY_WEEKS = {
  "1-8": {
    surah: "Surah Al-Fatiha",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    dua: "رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً",
    tip: "Rest abundantly. Stay hydrated. Every breath you take is worship. Your body is doing miraculous work."
  },
  "9-16": {
    surah: "Surah Maryam",
    arabic: "وَاذْكُرْ فِي الْكِتَابِ مَرْيَمَ",
    dua: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
    tip: "Surah Maryam is traditionally recited for developing the child's good character. Recite daily if possible."
  },
  "17-24": {
    surah: "Surah Yusuf",
    arabic: "نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ",
    dua: "اللَّهُمَّ احْفَظْ وَلَدِي مِنْ كُلِّ سُوءٍ",
    tip: "Surah Yusuf is recited for the child's beauty, both inner and outer. Eat nutritious foods, especially dates."
  },
  "25-32": {
    surah: "Surah Al-Insan",
    arabic: "هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ",
    dua: "رَبِّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    tip: "Rest on your left side when possible. Begin preparing the baby's name, researching the Aqeeqah tradition."
  },
  "33-40": {
    surah: "Surah Luqman",
    arabic: "وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ",
    dua: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً",
    tip: "Surah Luqman carries wisdom of parenting. Your near-arrival is a miracle. Make dua for an easy and blessed delivery."
  }
};
const SCHOLARS = [
  {
    name: "Aisha bint Abi Bakr (RA)",
    arabic: "عائشة بنت أبي بكر رضي الله عنها",
    era: "614 – 678 CE",
    contribution: "Mother of the Believers and one of the greatest scholars of Islam. She narrated over 2,000 hadith and was the foremost authority on women's jurisprudence, Islamic medicine, and prophetic biography (Seerah).",
    icon: "🌹",
    color: "var(--color-gold)"
  },
  {
    name: "Fatima al-Fihri",
    arabic: "فاطمة الفهرية",
    era: "800 – 880 CE",
    contribution: "Founded the University of al-Qarawiyyin in Fez, Morocco in 859 CE — the oldest continuously operating university in the world. She was a deeply pious and educated Muslim woman.",
    icon: "🏛️",
    color: "var(--color-emerald)"
  },
  {
    name: "Nafisa al-Tahira",
    arabic: "نفيسة الطاهرة",
    era: "762 – 824 CE",
    contribution: "Great-granddaughter of Hasan ibn Ali (RA). Imam al-Shafi'i himself sought her du'a and blessings. She memorized the Quran at age 6, memorized thousands of hadith, and was renowned for her piety and scholarship.",
    icon: "⭐",
    color: "var(--color-sky)"
  },
  {
    name: "Umm Kulthum bint Ahmad al-Marwazi",
    arabic: "أم كلثوم المروزية",
    era: "10th century CE",
    contribution: "A celebrated female scholar of hadith. Her chains of transmission (isnads) were sought by students from across the Islamic world. An example of the deep tradition of female Islamic scholarship.",
    icon: "📚",
    color: "var(--color-gold)"
  },
  {
    name: "Dr. Ingrid Mattson",
    arabic: "إنغريد ماتسون",
    era: "Contemporary (b. 1963)",
    contribution: "First female president of the Islamic Society of North America (ISNA). Author, theologian, and founder of the Hurma Project. A bridge between traditional Islamic learning and contemporary scholarship.",
    icon: "🌍",
    color: "var(--color-emerald)"
  }
];
function HaydTracker() {
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [saved, setSaved] = reactExports.useState(false);
  const daysDuration = reactExports.useMemo(() => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : null;
  }, [startDate, endDate]);
  const isActive = reactExports.useMemo(() => {
    if (!startDate) return false;
    const today = /* @__PURE__ */ new Date();
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : null;
    return today >= start && (!end || today <= end);
  }, [startDate, endDate]);
  function handleSave() {
    if (!startDate) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 3e3);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-5 text-center",
            style: {
              background: "linear-gradient(135deg, rgba(27,107,58,0.08), rgba(201,168,76,0.06))"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "arabic-text text-base mb-1",
                  style: { color: "var(--color-emerald)" },
                  children: "الحيض من فطرة الله"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 italic", children: `"Hayd is from Allah — it is not impure, you are in His mercy." Women in hayd are fully in Allah's grace and excused from salah without penalty.` })
            ]
          }
        ),
        isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            className: "glass-card p-4 flex items-center gap-3",
            style: { border: "1.5px solid rgba(27,107,58,0.4)" },
            "data-ocid": "wellness.hayd.active_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-3 h-3 rounded-full animate-ping-gold flex-shrink-0",
                  style: { background: "var(--color-emerald)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm font-semibold",
                    style: { color: "var(--color-emerald)" },
                    children: "Currently in Hayd"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-600", children: "Prayer exempt · You are excused with full reward preserved" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "ml-auto px-3 py-1 rounded-full text-xs font-bold",
                  style: {
                    background: "rgba(27,107,58,0.12)",
                    color: "var(--color-emerald)"
                  },
                  children: "Prayer Exempt"
                }
              )
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-bold text-base mb-4",
              style: { color: "var(--color-gold)" },
              children: "Log Cycle"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "hayd-start",
                  className: "block text-sm font-medium text-gray-700 mb-1",
                  children: "Start Date"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "hayd-start",
                  type: "date",
                  value: startDate,
                  onChange: (e) => setStartDate(e.target.value),
                  className: "w-full border rounded-xl px-4 py-3 text-sm focus:outline-none",
                  style: {
                    borderColor: "rgba(201,168,76,0.4)",
                    background: "rgba(255,255,255,0.8)"
                  },
                  "data-ocid": "wellness.hayd.start_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "hayd-end",
                  className: "block text-sm font-medium text-gray-700 mb-1",
                  children: "End Date"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "hayd-end",
                  type: "date",
                  value: endDate,
                  onChange: (e) => setEndDate(e.target.value),
                  className: "w-full border rounded-xl px-4 py-3 text-sm focus:outline-none",
                  style: {
                    borderColor: "rgba(201,168,76,0.4)",
                    background: "rgba(255,255,255,0.8)"
                  },
                  "data-ocid": "wellness.hayd.end_input"
                }
              )
            ] })
          ] }),
          daysDuration && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              className: "mt-4 p-4 rounded-xl text-center",
              style: {
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.2)"
              },
              "data-ocid": "wellness.hayd.duration_result",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-2xl font-bold",
                    style: { color: "var(--color-gold)" },
                    children: [
                      daysDuration,
                      " days"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: "Average hayd: 6–7 days. Your log is private." })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "btn-emerald mt-4 w-full justify-center",
              onClick: handleSave,
              "data-ocid": "wellness.hayd.save_button",
              children: saved ? "✓ Saved" : "Save Cycle"
            }
          ),
          saved && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              className: "text-center text-xs mt-2",
              style: { color: "var(--color-emerald)" },
              "data-ocid": "wellness.hayd.success_state",
              children: "Cycle saved. JazakAllah khayran."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h4",
            {
              className: "font-semibold text-sm mb-3",
              style: { color: "var(--color-emerald)" },
              children: "Prayers Exempt During Hayd"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Jumu'ah"].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "p-3 rounded-xl text-center text-sm font-medium",
              style: {
                background: "rgba(27,107,58,0.08)",
                color: "var(--color-emerald)"
              },
              children: p
            },
            p
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 mt-3 text-center", children: "No makeup required for prayers missed during hayd" })
        ] })
      ]
    }
  );
}
function NifasTracker() {
  const [nifasStart, setNifasStart] = reactExports.useState("");
  const stats = reactExports.useMemo(() => {
    if (!nifasStart) return null;
    const start = new Date(nifasStart);
    const today = /* @__PURE__ */ new Date();
    const day = Math.ceil((today.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24)) + 1;
    const maxDays = 40;
    const remaining = Math.max(0, maxDays - day + 1);
    const resumeDate = new Date(start);
    resumeDate.setDate(resumeDate.getDate() + maxDays);
    return {
      day: Math.min(day, maxDays + 1),
      remaining,
      resumeDate: resumeDate.toLocaleDateString(),
      progress: Math.min(100, (day - 1) / maxDays * 100)
    };
  }, [nifasStart]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-5 text-center",
            style: {
              background: "linear-gradient(135deg, rgba(135,206,235,0.12), rgba(27,107,58,0.06))"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "arabic-text text-base mb-1",
                  style: { color: "var(--color-sky)" },
                  children: "نِعْمَ الأَجْرُ لِلأُمَّهَاتِ"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 italic", children: "The Prophet ﷺ said the pains of childbirth are an expiation and a source of immense reward. Rest fully — this period is a mercy from Allah." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-bold text-base mb-4",
              style: { color: "var(--color-gold)" },
              children: "Postpartum (Nifas) Tracker"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "nifas-start",
              className: "block text-sm font-medium text-gray-700 mb-1",
              children: "Delivery / Nifas Start Date"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "nifas-start",
              type: "date",
              value: nifasStart,
              onChange: (e) => setNifasStart(e.target.value),
              className: "w-full border rounded-xl px-4 py-3 text-sm focus:outline-none mb-4",
              style: {
                borderColor: "rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.8)"
              },
              "data-ocid": "wellness.nifas.start_input"
            }
          ),
          stats && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              className: "space-y-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "p-4 rounded-xl text-center",
                      style: {
                        background: "rgba(201,168,76,0.1)",
                        border: "1px solid rgba(201,168,76,0.25)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "text-2xl font-bold",
                            style: { color: "var(--color-gold)" },
                            children: [
                              "Day ",
                              stats.day
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: "of 40" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "p-4 rounded-xl text-center",
                      style: {
                        background: "rgba(135,206,235,0.12)",
                        border: "1px solid rgba(135,206,235,0.3)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-2xl font-bold",
                            style: { color: "var(--color-sky)" },
                            children: stats.remaining
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: "days left" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "p-4 rounded-xl text-center",
                      style: {
                        background: "rgba(27,107,58,0.08)",
                        border: "1px solid rgba(27,107,58,0.2)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs font-bold",
                            style: { color: "var(--color-emerald)" },
                            children: "Resume prayer"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: stats.resumeDate })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-gray-500 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Nifas progress" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      stats.progress.toFixed(0),
                      "%"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-full h-3 rounded-full",
                      style: { background: "rgba(201,168,76,0.1)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { width: 0 },
                          animate: { width: `${stats.progress}%` },
                          transition: { duration: 1, ease: "easeOut" },
                          className: "h-3 rounded-full",
                          style: {
                            background: "linear-gradient(90deg, var(--color-gold), var(--color-emerald))"
                          }
                        }
                      )
                    }
                  )
                ] }),
                stats.remaining === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "p-4 rounded-xl text-center",
                    style: {
                      background: "rgba(27,107,58,0.1)",
                      border: "1px solid rgba(27,107,58,0.3)"
                    },
                    "data-ocid": "wellness.nifas.complete_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-bold",
                          style: { color: "var(--color-emerald)" },
                          children: "Alhamdulillah — Nifas period complete!"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600", children: "You may resume prayer and fasting. Welcome back." })
                    ]
                  }
                )
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "arabic-text text-center mb-2",
              style: { color: "var(--color-sky)" },
              children: "وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَىٰ وَهْنٍ"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 text-center italic", children: '"And We enjoined upon man to be dutiful to his parents. His mother carried him in weakness upon weakness." — Quran 31:14' })
        ] })
      ]
    }
  );
}
function PregnancyCompanion() {
  const [week, setWeek] = reactExports.useState(1);
  const weekRange = reactExports.useMemo(() => {
    if (week <= 8) return "1-8";
    if (week <= 16) return "9-16";
    if (week <= 24) return "17-24";
    if (week <= 32) return "25-32";
    return "33-40";
  }, [week]);
  const data = PREGNANCY_WEEKS[weekRange];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-bold text-base mb-4",
              style: { color: "var(--color-gold)" },
              children: "Pregnancy Week Selector"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setWeek((w) => Math.max(1, w - 1)),
                className: "w-10 h-10 rounded-full flex items-center justify-center transition-smooth",
                style: {
                  background: "rgba(201,168,76,0.12)",
                  color: "var(--color-gold)"
                },
                "data-ocid": "wellness.pregnancy.week_prev",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-4xl font-bold",
                  style: { color: "var(--color-gold)" },
                  children: week
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500", children: "Week of 40" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setWeek((w) => Math.min(40, w + 1)),
                className: "w-10 h-10 rounded-full flex items-center justify-center transition-smooth",
                style: {
                  background: "rgba(201,168,76,0.12)",
                  color: "var(--color-gold)"
                },
                "data-ocid": "wellness.pregnancy.week_next",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "mt-4 w-full h-3 rounded-full",
              style: { background: "rgba(201,168,76,0.1)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { width: `${week / 40 * 100}%` },
                  transition: { type: "spring", stiffness: 100 },
                  className: "h-3 rounded-full",
                  style: {
                    background: "linear-gradient(90deg, var(--color-sky), var(--color-emerald), var(--color-gold))"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-center mt-1 text-gray-500", children: [
            "Weeks ",
            weekRange
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 15 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -10 },
            transition: { duration: 0.4 },
            className: "space-y-4",
            "data-ocid": "wellness.pregnancy.week_content",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card card-3d p-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "📖" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: "Recommended Surah" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h4",
                      {
                        className: "font-bold",
                        style: { color: "var(--color-emerald)" },
                        children: data.surah
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-text text-lg text-center",
                    style: { color: "var(--color-emerald)" },
                    children: data.arabic
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🤲" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-semibold text-sm",
                      style: { color: "var(--color-gold)" },
                      children: "Weekly Dua"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-text text-base text-center mb-3",
                    style: { color: "var(--color-gold)" },
                    children: data.dua
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "glass-card p-5",
                  style: {
                    background: "linear-gradient(135deg, rgba(135,206,235,0.1), rgba(27,107,58,0.06))"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "💡" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-semibold text-sm",
                          style: { color: "var(--color-sky)" },
                          children: "Wellness Tip"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700 leading-relaxed", children: data.tip })
                  ]
                }
              )
            ]
          },
          weekRange
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "arabic-text text-sm mb-2",
              style: { color: "var(--color-emerald)" },
              children: "رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 italic", children: '"My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication." — Quran 3:38' })
        ] })
      ]
    }
  );
}
function FemaleScholars() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600", children: "Islam has a rich tradition of female scholarship. These women shaped Islamic law, education, and spirituality." }) }),
        SCHOLARS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: i % 2 === 0 ? -25 : 25 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.1, duration: 0.5 },
            className: "glass-card card-3d p-6",
            "data-ocid": `wellness.scholars.item.${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 animate-breathe",
                  style: { background: `${s.color}18` },
                  children: s.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold", style: { color: s.color }, children: s.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs px-2 py-0.5 rounded-full",
                      style: { background: `${s.color}15`, color: s.color },
                      children: s.era
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-sm text-sm mb-2",
                    style: { color: "var(--color-gold)" },
                    children: s.arabic
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700 leading-relaxed", children: s.contribution })
              ] })
            ] })
          },
          s.name
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-5 text-center",
            style: {
              background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(27,107,58,0.06))"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm font-medium mb-1",
                  style: { color: "var(--color-gold)" },
                  children: "Seeking Knowledge is an Obligation"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "arabic-text text-base",
                  style: { color: "var(--color-emerald)" },
                  children: "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 italic mt-1", children: '"Seeking knowledge is an obligation upon every Muslim." — Ibn Majah' })
            ]
          }
        )
      ]
    }
  );
}
function WellnessPage() {
  const [activeTab, setActiveTab] = reactExports.useState("hayd");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-20",
      style: { background: "var(--color-pearl)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative overflow-hidden py-14 px-4 text-center",
            style: {
              background: "linear-gradient(135deg, rgba(135,206,235,0.1) 0%, rgba(27,107,58,0.07) 50%, rgba(201,168,76,0.08) 100%)"
            },
            children: [
              ["🌸", "🌿", "💚", "⭐", "🌙"].map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute text-2xl opacity-10 pointer-events-none",
                  style: { left: `${10 + i * 20}%`, top: `${25 + i % 2 * 35}%` },
                  animate: { y: [0, -12, 0], rotate: [0, 5, 0] },
                  transition: {
                    duration: 3 + i * 0.5,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.6
                  },
                  children: e
                },
                e
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: -20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, style: { color: "var(--color-sky)" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-bold text-emerald-gradient", children: "Women's Wellness" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, style: { color: "var(--color-sky)" } })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "arabic-text text-xl mb-3",
                        style: { color: "var(--color-gold)" },
                        children: "صحة المرأة"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "inline-flex items-center gap-2 px-4 py-2 rounded-full",
                        style: {
                          background: "rgba(27,107,58,0.1)",
                          border: "1px solid rgba(27,107,58,0.2)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 12, style: { color: "var(--color-emerald)" } }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs font-medium",
                              style: { color: "var(--color-emerald)" },
                              children: "Your data is private and secured"
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "sticky top-0 z-20 py-3 px-4",
            style: {
              background: "rgba(250,250,248,0.94)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid rgba(27,107,58,0.12)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "max-w-3xl mx-auto flex gap-2 overflow-x-auto pb-1",
                "data-ocid": "wellness.tabs",
                children: WTABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setActiveTab(tab.id),
                    "data-ocid": `wellness.tab.${tab.id}`,
                    className: "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-smooth",
                    style: {
                      background: activeTab === tab.id ? "linear-gradient(135deg, var(--color-emerald), var(--color-sky))" : "rgba(255,255,255,0.7)",
                      color: activeTab === tab.id ? "white" : "#555",
                      border: activeTab === tab.id ? "none" : "1px solid rgba(27,107,58,0.15)",
                      boxShadow: activeTab === tab.id ? "0 4px 15px rgba(27,107,58,0.3)" : "none"
                    },
                    children: [
                      tab.icon,
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tab.label })
                    ]
                  },
                  tab.id
                ))
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
          activeTab === "hayd" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(HaydTracker, {})
            },
            "hayd"
          ),
          activeTab === "nifas" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(NifasTracker, {})
            },
            "nifas"
          ),
          activeTab === "pregnancy" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(PregnancyCompanion, {})
            },
            "pregnancy"
          ),
          activeTab === "scholars" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FemaleScholars, {})
            },
            "scholars"
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-12 opacity-40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14, style: { color: "var(--color-emerald)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "arabic-sm text-sm",
              style: { color: "var(--color-emerald)" },
              children: "صحة وعافية بإذن الله"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14, style: { color: "var(--color-emerald)" } })
        ] })
      ]
    }
  );
}
export {
  WellnessPage as default
};
