import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
const CHECKLIST = [
  {
    id: "ghusl",
    label: "Take Ghusl (ritual bath)",
    arabic: "الغسل",
    emoji: "🚿"
  },
  {
    id: "clothes",
    label: "Wear best / clean clothes",
    arabic: "لبس أحسن الثياب",
    emoji: "👕"
  },
  { id: "perfume", label: "Apply perfume", arabic: "التطيب", emoji: "🌹" },
  {
    id: "masjid",
    label: "Go early to the Masjid",
    arabic: "التبكير للجمعة",
    emoji: "🕌"
  },
  {
    id: "kahf",
    label: "Read Surah Al-Kahf (first/last 10 or full)",
    arabic: "قراءة الكهف",
    emoji: "📖"
  },
  {
    id: "salawat",
    label: "Send lots of Salawat on the Prophet ﷺ",
    arabic: "الصلاة على النبي",
    emoji: "☪️"
  },
  {
    id: "dua-hour",
    label: "Make dua in the last hour before Asr",
    arabic: "الدعاء في الساعة الأخيرة",
    emoji: "🤲"
  }
];
const JUMMAH_DUAS = [
  {
    arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    transliteration: "Allahumma innaka 'afuwwun tuhibbu al-'afwa fa'fu 'anni",
    english: "O Allah, You are Pardoning, You love to pardon, so pardon me.",
    occasion: "Best dua for Laylatul Qadr & Jummah's accepted hour"
  },
  {
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhab an-nar",
    english: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    occasion: "Quran 2:201 — recommended on Fridays"
  }
];
function msToNextFriday() {
  const now = /* @__PURE__ */ new Date();
  const day = now.getDay();
  const daysUntil = day === 5 ? 7 : (5 - day + 7) % 7;
  const next = new Date(now);
  next.setDate(now.getDate() + daysUntil);
  next.setHours(12, 0, 0, 0);
  return next.getTime() - now.getTime();
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function JummahPage() {
  const isJummah = (/* @__PURE__ */ new Date()).getDay() === 5;
  const [checked, setChecked] = reactExports.useState(/* @__PURE__ */ new Set());
  const [salawat, setSalawat] = reactExports.useState(0);
  const [kahfRead, setKahfRead] = reactExports.useState(false);
  const [timeLeft, setTimeLeft] = reactExports.useState(msToNextFriday());
  reactExports.useEffect(() => {
    const t = setInterval(() => setTimeLeft(msToNextFriday()), 1e3);
    return () => clearInterval(t);
  }, []);
  const toggle = (id) => setChecked((prev) => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });
  const totalSec = Math.floor(timeLeft / 1e3);
  const d = Math.floor(totalSec / 86400);
  const h = pad(Math.floor(totalSec % 86400 / 3600));
  const m = pad(Math.floor(totalSec % 3600 / 60));
  const s = pad(totalSec % 60);
  const salawatPct = Math.min(salawat / 100 * 100, 100);
  const circumference = 2 * Math.PI * 52;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden",
        style: {
          background: isJummah ? "linear-gradient(135deg,#C9A84C 0%,#E8C96D 50%,#1B6B3A 100%)" : "linear-gradient(135deg,#1B6B3A 0%,#2d8f50 60%,#C9A84C 100%)"
        },
        children: [
          ["a", "b", "c", "d", "e", "f"].map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute animate-float opacity-15",
              style: {
                width: 40 + i * 25,
                height: 40 + i * 25,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.3)",
                top: `${8 + i * 13}%`,
                left: `${3 + i * 16}%`,
                animationDelay: `${i * 0.5}s`
              }
            },
            id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-4xl mx-auto px-4 py-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-text text-4xl md:text-5xl text-white mb-2", children: "يوم الجمعة" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold text-white mb-3", children: "Jummah Dashboard" }),
                isJummah && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { scale: 0.8, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    className: "inline-block px-6 py-2 rounded-full font-bold text-lg mt-2 animate-glow-pulse",
                    style: {
                      background: "rgba(255,255,255,0.2)",
                      border: "2px solid rgba(255,255,255,0.5)",
                      color: "white"
                    },
                    children: "🕌 Jummah Mubarak!"
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, x: -20 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: 0.1 },
          className: "glass-card p-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-lg font-bold mb-4",
                style: { color: "var(--color-emerald)" },
                children: "Jummah Checklist"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: CHECKLIST.map((item, _i) => {
              const done = checked.has(item.id);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.button,
                {
                  type: "button",
                  whileTap: { scale: 0.97 },
                  "data-ocid": `jummah.checklist.${item.id}`,
                  onClick: () => toggle(item.id),
                  className: `w-full flex items-center gap-3 p-3 rounded-xl text-left transition-smooth ${done ? "bg-emerald-50 border border-emerald-200" : "hover:bg-amber-50"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: item.emoji }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: `text-sm font-semibold ${done ? "text-emerald-700 line-through" : "text-gray-700"}`,
                          children: item.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-sm",
                          style: { color: "var(--color-gold)", fontSize: "0.9em" },
                          children: item.arabic
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-7 h-7 rounded-full flex items-center justify-center transition-smooth ${done ? "bg-emerald-500" : "border-2 border-gray-300"}`,
                        style: done ? { boxShadow: "0 0 10px rgba(27,107,58,0.5)" } : {},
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
                    )
                  ]
                },
                item.id
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 flex-1 rounded-full bg-gray-200 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "h-full rounded-full",
                  style: { background: "linear-gradient(90deg,#1B6B3A,#C9A84C)" },
                  initial: { width: 0 },
                  animate: {
                    width: `${checked.size / CHECKLIST.length * 100}%`
                  },
                  transition: { duration: 0.5 }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-sm font-bold",
                  style: { color: "var(--color-emerald)" },
                  children: [
                    checked.size,
                    "/",
                    CHECKLIST.length
                  ]
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: 0.2 },
          className: "glass-card p-6 flex flex-col items-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-lg font-bold mb-4 w-full",
                style: { color: "var(--color-gold)" },
                children: "Salawat Counter"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "arabic-text text-lg mb-4 text-center",
                style: { color: "var(--color-emerald)" },
                children: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-4", style: { width: 140, height: 140 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "140",
                  height: "140",
                  className: "-rotate-90",
                  "aria-hidden": "true",
                  role: "presentation",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "70",
                        cy: "70",
                        r: "52",
                        fill: "none",
                        stroke: "rgba(201,168,76,0.15)",
                        strokeWidth: "10"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.circle,
                      {
                        cx: "70",
                        cy: "70",
                        r: "52",
                        fill: "none",
                        stroke: "#C9A84C",
                        strokeWidth: "10",
                        strokeLinecap: "round",
                        strokeDasharray: circumference,
                        animate: {
                          strokeDashoffset: circumference - circumference * salawatPct / 100
                        },
                        transition: { duration: 0.4 }
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex items-center justify-center flex-col", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { scale: 0.8, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    className: "text-4xl font-bold countdown-digit",
                    style: { color: "var(--color-gold)" },
                    children: salawat
                  },
                  salawat
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: "/ 100" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.button,
                {
                  type: "button",
                  whileTap: { scale: 0.92 },
                  "data-ocid": "jummah.salawat.primary_button",
                  onClick: () => setSalawat((p) => p + 1),
                  className: `btn-gold px-6 py-3 text-sm ${salawat > 0 ? "animate-glow-pulse" : ""}`,
                  children: "ﷺ Salawat"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "jummah.salawat.reset_button",
                  onClick: () => setSalawat(0),
                  className: "btn-outline-gold px-4 py-3 text-sm",
                  children: "Reset"
                }
              )
            ] }),
            salawat >= 100 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, scale: 0.8 },
                animate: { opacity: 1, scale: 1 },
                className: "text-sm font-bold text-center",
                style: { color: "var(--color-gold)" },
                "data-ocid": "jummah.salawat.success_state",
                children: "✨ MashaAllah! 100 Salawat completed!"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.3 },
          className: "glass-card p-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-lg font-bold mb-3",
                style: { color: "var(--color-emerald)" },
                children: "Surah Al-Kahf 📖"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-xl p-4 mb-4",
                style: {
                  background: "linear-gradient(135deg,rgba(201,168,76,0.08),rgba(27,107,58,0.05))"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-xl text-center mb-2",
                      style: { color: "var(--color-gold)" },
                      children: "الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-center text-gray-500 italic", children: '"All praise is for Allah Who has revealed the Book to His servant..." — Al-Kahf 18:1' })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "rounded-xl p-4 mb-4",
                style: { background: "rgba(135,206,235,0.08)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-600 italic leading-relaxed", children: [
                  '\\"Whoever reads Surah Al-Kahf on Friday, a light will shine for him between the two Fridays.\\"',
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-amber-700 not-italic font-semibold", children: "— Hakim (Sahih)" })
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "jummah.kahf.toggle",
                onClick: () => setKahfRead((p) => !p),
                className: `w-full py-3 rounded-xl font-semibold text-sm transition-smooth ${kahfRead ? "bg-emerald-50 text-emerald-700 border border-emerald-300" : "btn-emerald"}`,
                children: kahfRead ? "✅ Read today — Alhamdulillah!" : "Mark as Read Today"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.4 },
          className: "glass-card p-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-lg font-bold mb-4",
                style: { color: "var(--color-gold)" },
                children: "Jummah Duas 🤲"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: JUMMAH_DUAS.map((dua, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-xl p-4",
                style: {
                  background: "rgba(201,168,76,0.05)",
                  border: "1px solid rgba(201,168,76,0.2)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-xl mb-2 text-center",
                      style: { color: "var(--color-gold)" },
                      children: dua.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs italic text-gray-500 mb-1 text-center", children: dua.transliteration }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700 text-center mb-2", children: dua.english }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 text-center", children: dua.occasion })
                ]
              },
              dua.arabic.slice(0, 20) || String(i)
            )) })
          ]
        }
      ),
      !isJummah && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.5 },
          className: "glass-card p-6 text-center lg:col-span-2",
          style: {
            background: "linear-gradient(135deg,rgba(201,168,76,0.06),rgba(27,107,58,0.06))"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-3", children: "🕌" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "text-lg font-bold mb-2",
                style: { color: "var(--color-gold)" },
                children: "Next Jummah"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-4xl font-bold countdown-digit",
                    style: { color: "var(--color-gold)" },
                    children: d
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: "days" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl text-gray-300", children: ":" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-4xl font-bold countdown-digit",
                    style: { color: "var(--color-emerald)" },
                    children: h
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: "hours" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl text-gray-300", children: ":" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-4xl font-bold countdown-digit",
                    style: { color: "var(--color-gold)" },
                    children: m
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: "min" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl text-gray-300", children: ":" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-4xl font-bold countdown-digit",
                    style: { color: "var(--color-emerald)" },
                    children: s
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: "sec" })
              ] })
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  JummahPage as default
};
