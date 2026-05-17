import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { g as useSaveJournal } from "./useBackend-LZeriQjh.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
const TABS = [
  "Breathing",
  "Dhikr for Anxiety",
  "Grief Companion",
  "Resources"
];
const DHIKR_ANXIETY = [
  {
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wala quwwata illa billah",
    english: "There is no power and no might except with Allah",
    source: "Agreed upon — Al-Kalim al-Tayyib",
    count: 100
  },
  {
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ",
    transliteration: "Hasbiyallahu la ilaha illa Hu, 'alayhi tawakkaltu",
    english: "Allah is sufficient for me; there is no god but He, in Him I put my trust",
    source: "Quran 9:129 — prescribed by the Prophet ﷺ for anxiety",
    count: 7
  },
  {
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    transliteration: "Ya Hayyu Ya Qayyum, bi-rahmatika astaghith",
    english: "O Ever-Living, O Sustainer of existence, by Your mercy I seek help",
    source: "Tirmidhi — graded hasan",
    count: 40
  },
  {
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bikalimatillahi at-tammati min sharri ma khalaq",
    english: "I seek refuge in the complete words of Allah from the evil of what He has created",
    source: "Sahih Muslim 2708",
    count: 3
  }
];
const COMFORT_VERSES = [
  {
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    english: "For indeed, with hardship will be ease. Indeed, with hardship will be ease.",
    ref: "Quran 94:5-6"
  },
  {
    arabic: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ",
    english: "Do not despair of the mercy of Allah. Indeed, none despair of Allah's mercy except the disbelieving people.",
    ref: "Quran 12:87"
  },
  {
    arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
    english: "And whoever relies upon Allah — then He is sufficient for him.",
    ref: "Quran 65:3"
  }
];
const RESOURCES = [
  {
    name: "Khalil Center",
    desc: "Islamically-integrated psychotherapy & spiritual counseling",
    link: "#",
    emoji: "🕌"
  },
  {
    name: "Muslim Mental Health",
    desc: "Faith-based therapy matching with Muslim therapists",
    link: "#",
    emoji: "💚"
  },
  {
    name: "Naseeha Mental Health",
    desc: "Free confidential hotline for Muslim community (1-866-NASEEHA)",
    link: "#",
    emoji: "📞"
  },
  {
    name: "Therapy Aid Coalition",
    desc: "Sliding-scale trauma therapy for underserved communities",
    link: "#",
    emoji: "🤝"
  }
];
const SELFCARE = [
  "Pray all 5 prayers today",
  "Make heartfelt dua after Fajr",
  "Read Quran for at least 15 minutes",
  "Connect with a family member or friend",
  "Go outside and take a short walk",
  "Drink plenty of water and eat nourishing food",
  "Recite morning & evening Azkar"
];
function BreathingExercise() {
  const [phase, setPhase] = reactExports.useState("idle");
  const [timer, setTimer] = reactExports.useState(0);
  const [round, setRound] = reactExports.useState(0);
  const [maxRounds] = reactExports.useState(3);
  const [running, setRunning] = reactExports.useState(false);
  const intervalRef = reactExports.useRef(null);
  const timeoutRef = reactExports.useRef(null);
  const PHASES = [
    {
      phase: "inhale",
      duration: 4,
      label: "Breathe In",
      dhikr: "سبحان الله",
      color: "#87CEEB"
    },
    {
      phase: "hold",
      duration: 7,
      label: "Hold",
      dhikr: "الحمد لله",
      color: "#C9A84C"
    },
    {
      phase: "exhale",
      duration: 8,
      label: "Breathe Out",
      dhikr: "الله أكبر",
      color: "#1B6B3A"
    }
  ];
  const stop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setPhase("idle");
    setTimer(0);
    setRound(0);
    setRunning(false);
  };
  const runCycle = (phaseIdx, roundNum) => {
    if (roundNum >= maxRounds) {
      stop();
      return;
    }
    const p = PHASES[phaseIdx];
    if (!p) return;
    setPhase(p.phase);
    let t = p.duration;
    setTimer(t);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      t--;
      setTimer(t);
      if (t <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        const next = (phaseIdx + 1) % 3;
        const newRound = next === 0 ? roundNum + 1 : roundNum;
        setRound(newRound);
        timeoutRef.current = setTimeout(() => runCycle(next, newRound), 300);
      }
    }, 1e3);
  };
  const start = () => {
    setRunning(true);
    setRound(0);
    runCycle(0, 0);
  };
  reactExports.useEffect(() => () => stop(), []);
  const activePhase = PHASES.find((p) => p.phase === phase);
  const scale = phase === "inhale" ? 1.35 : phase === "hold" ? 1.35 : 1;
  const circleColor = (activePhase == null ? void 0 : activePhase.color) ?? "#87CEEB";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md mx-auto text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-8 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative flex items-center justify-center mb-8",
          style: { height: 220 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute rounded-full",
                style: {
                  width: 200,
                  height: 200,
                  border: `2px solid ${circleColor}`,
                  opacity: 0.3
                },
                animate: { scale: phase !== "idle" ? [1, 1.08, 1] : 1 },
                transition: { duration: 2, repeat: Number.POSITIVE_INFINITY }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "absolute rounded-full flex items-center justify-center flex-col gap-1",
                style: {
                  width: 160,
                  height: 160,
                  background: `radial-gradient(circle, ${circleColor}33 0%, ${circleColor}11 100%)`,
                  border: `2px solid ${circleColor}66`
                },
                animate: { scale },
                transition: {
                  duration: phase === "inhale" ? 4 : phase === "hold" ? 0.3 : 8,
                  ease: "easeInOut"
                },
                children: phase === "idle" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "🫁" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.p,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      className: "arabic-text text-xl font-bold",
                      style: { color: circleColor },
                      children: activePhase == null ? void 0 : activePhase.dhikr
                    },
                    phase
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-3xl font-bold countdown-digit",
                      style: { color: circleColor },
                      children: timer
                    }
                  )
                ] })
              }
            )
          ]
        }
      ),
      phase !== "idle" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "mb-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold", style: { color: circleColor }, children: activePhase == null ? void 0 : activePhase.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-500 mt-1", children: [
              "Round ",
              Math.min(round + 1, maxRounds),
              " of ",
              maxRounds
            ] })
          ]
        }
      ),
      phase === "idle" && !running && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mb-4", children: "4-7-8 breathing pattern with dhikr. 3 rounds." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "mental.breathing.start_button",
          onClick: running ? stop : start,
          className: running ? "btn-gold" : "btn-emerald",
          style: { padding: "12px 32px", fontSize: "1rem" },
          children: running ? "Stop" : "Start Breathing"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 text-center text-xs", children: PHASES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `glass-card p-3 transition-smooth ${phase === p.phase ? "ring-2" : ""}`,
        style: phase === p.phase ? { outline: `2px solid ${p.color}`, outlineOffset: "2px" } : {},
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-sm mb-1", style: { color: p.color }, children: p.dhikr }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: p.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-gray-400", children: [
            p.duration,
            "s"
          ] })
        ]
      },
      p.phase
    )) })
  ] });
}
function MentalHealthPage() {
  const [tab, setTab] = reactExports.useState("Breathing");
  const [journalText, setJournalText] = reactExports.useState("");
  const [journalSaved, setJournalSaved] = reactExports.useState(false);
  const [selfcare, setSelfcare] = reactExports.useState(/* @__PURE__ */ new Set());
  const saveJournal = useSaveJournal();
  const saveEntry = async () => {
    if (!journalText.trim()) return;
    await saveJournal.mutateAsync({ entryText: journalText, mood: "grief" });
    setJournalSaved(true);
    setTimeout(() => setJournalSaved(false), 3e3);
    setJournalText("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg,#87CEEB 0%,#B8E4F5 50%,#1B6B3A 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute rounded-full animate-breathe",
              style: {
                width: 60 + i * 40,
                height: 60 + i * 40,
                background: "rgba(255,255,255,0.4)",
                top: `${15 + i * 14}%`,
                right: `${5 + i * 12}%`,
                animationDelay: `${i * 0.6}s`
              }
            },
            i
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-4xl mx-auto px-4 py-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-text text-4xl text-white mb-2", children: "الصحة الروحية" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold text-white mb-3", children: "Spiritual Wellness" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/90 text-sm md:text-base italic", children: '"Verily, in the remembrance of Allah do hearts find rest." — Quran 13:28' })
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "sticky top-0 z-20 bg-white/90 backdrop-blur-lg border-b",
        style: { borderColor: "rgba(201,168,76,0.2)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 flex gap-1 overflow-x-auto py-2", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `mental.tab.${t.toLowerCase().replace(/ /g, "-")}`,
            onClick: () => setTab(t),
            className: `whitespace-nowrap px-4 py-2 rounded-xl font-semibold text-sm transition-smooth ${tab === t ? "btn-gold" : "text-gray-600 hover:bg-sky-50"}`,
            children: t
          },
          t
        )) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      tab === "Breathing" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-xl font-bold mb-6 text-center",
                style: { color: "var(--color-sky)" },
                children: "4-7-8 Breathing with Dhikr"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(BreathingExercise, {})
          ]
        },
        "breathing"
      ),
      tab === "Dhikr for Anxiety" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-xl font-bold mb-6",
                style: { color: "var(--color-emerald)" },
                children: "Dhikr for Anxiety & Stress"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: DHIKR_ANXIETY.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -20 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: i * 0.12 },
                className: "glass-card p-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-2xl md:text-3xl mb-3 text-center",
                      style: { color: "var(--color-gold)" },
                      children: d.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm italic text-gray-500 mb-2 text-center", children: d.transliteration }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-gray-700 text-center mb-3", children: d.english }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700", children: d.source }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-xs font-bold px-3 py-1 rounded-full",
                        style: {
                          background: "rgba(201,168,76,0.15)",
                          color: "var(--color-gold)"
                        },
                        children: [
                          "×",
                          d.count
                        ]
                      }
                    )
                  ] })
                ]
              },
              d.transliteration
            )) })
          ]
        },
        "dhikr"
      ),
      tab === "Grief Companion" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card p-6 mb-6 text-center",
                style: {
                  background: "linear-gradient(135deg,rgba(135,206,235,0.1),rgba(27,107,58,0.1))"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-2xl mb-2",
                      style: { color: "var(--color-emerald)" },
                      children: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 italic", children: '"Indeed we belong to Allah, and indeed to Him we will return." — Quran 2:156' })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 mb-8", children: COMFORT_VERSES.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: i * 0.15 },
                className: "glass-card p-5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-xl mb-2",
                      style: { color: "var(--color-gold)" },
                      children: v.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700", children: v.english }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 mt-1", children: v.ref })
                ]
              },
              v.ref
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-semibold mb-3",
                  style: { color: "var(--color-emerald)" },
                  children: "Express Your Feelings"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  "data-ocid": "mental.grief.textarea",
                  value: journalText,
                  onChange: (e) => setJournalText(e.target.value),
                  placeholder: "Write what you're feeling... This is a safe, private space.",
                  className: "w-full rounded-xl p-4 text-sm resize-none border outline-none transition-smooth focus:ring-2 min-h-[120px]",
                  style: {
                    borderColor: "rgba(201,168,76,0.3)",
                    background: "rgba(250,250,248,0.8)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-400", children: "🔒 Your journal entries are private" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: saveEntry,
                    "data-ocid": "mental.grief.save_button",
                    disabled: !journalText.trim(),
                    className: "btn-emerald py-2 px-4 text-sm disabled:opacity-40",
                    children: "Save Entry"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: journalSaved && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.p,
                {
                  initial: { opacity: 0, y: 5 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0 },
                  className: "text-sm text-emerald-600 mt-2 text-center",
                  "data-ocid": "mental.grief.success_state",
                  children: "✅ Saved with care. May Allah ease your pain."
                }
              ) })
            ] })
          ] })
        },
        "grief"
      ),
      tab === "Resources" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-xl font-bold mb-6",
                style: { color: "var(--color-emerald)" },
                children: "Muslim Mental Health Resources"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8", children: RESOURCES.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                transition: { delay: i * 0.1 },
                className: "glass-card card-3d p-5 perspective",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl mb-3 block", children: r.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-gray-800 mb-1", children: r.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600", children: r.desc })
                ]
              },
              r.name
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-bold mb-4",
                  style: { color: "var(--color-emerald)" },
                  children: "Daily Self-Care Checklist"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: SELFCARE.map((item, i) => {
                const done = selfcare.has(item);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.button,
                  {
                    type: "button",
                    whileTap: { scale: 0.98 },
                    "data-ocid": `mental.selfcare.checkbox.${i + 1}`,
                    onClick: () => setSelfcare((p) => {
                      const n = new Set(p);
                      n.has(item) ? n.delete(item) : n.add(item);
                      return n;
                    }),
                    className: "w-full flex items-center gap-3 text-left transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center transition-smooth ${done ? "bg-emerald-500" : "border-2 border-gray-300"}`,
                          children: done && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-xs font-bold", children: "✓" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-sm ${done ? "line-through text-gray-400" : "text-gray-700"}`,
                          children: item
                        }
                      )
                    ]
                  },
                  item
                );
              }) })
            ] })
          ]
        },
        "resources"
      )
    ] }) })
  ] });
}
export {
  MentalHealthPage as default
};
