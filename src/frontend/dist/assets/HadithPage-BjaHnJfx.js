import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
const HADITHS = [
  {
    id: 1,
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
    english: "Actions are but by intentions, and every man shall have only that which he intended.",
    source: "Sahih al-Bukhari",
    bookNumber: "1:1"
  },
  {
    id: 2,
    arabic: "الدِّينُ النَّصِيحَةُ",
    english: "The religion is sincere advice (nasihah).",
    source: "Sahih Muslim",
    bookNumber: "55:37"
  },
  {
    id: 3,
    arabic: "أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ",
    english: "The most beloved deeds to Allah are those done consistently, even if they are few.",
    source: "Sahih al-Bukhari",
    bookNumber: "8:472"
  },
  {
    id: 4,
    arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    english: "None of you truly believes until he loves for his brother what he loves for himself.",
    source: "Sahih al-Bukhari",
    bookNumber: "2:13"
  },
  {
    id: 5,
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    english: "A Muslim is one from whose tongue and hand other Muslims are safe.",
    source: "Sahih al-Bukhari",
    bookNumber: "2:9"
  },
  {
    id: 6,
    arabic: "الطَّهُورُ شَطْرُ الإِيمَانِ",
    english: "Cleanliness is half of faith.",
    source: "Sahih Muslim",
    bookNumber: "2:432"
  },
  {
    id: 7,
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    english: "The best among you are those who learn the Quran and teach it.",
    source: "Sahih al-Bukhari",
    bookNumber: "66:49"
  },
  {
    id: 8,
    arabic: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا",
    english: "Fear Allah wherever you are, and follow a bad deed with a good one — it will erase it.",
    source: "At-Tirmidhi",
    bookNumber: "27:55"
  },
  {
    id: 9,
    arabic: "إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ",
    english: "Verily Allah is beautiful and loves beauty.",
    source: "Sahih Muslim",
    bookNumber: "1:147"
  },
  {
    id: 10,
    arabic: "الصِّدْقُ يَهْدِي إِلَى الْبِرِّ، وَالْبِرُّ يَهْدِي إِلَى الْجَنَّةِ",
    english: "Truthfulness leads to righteousness, and righteousness leads to Paradise.",
    source: "Sahih al-Bukhari",
    bookNumber: "8:116"
  },
  {
    id: 11,
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    english: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
    source: "Sahih al-Bukhari",
    bookNumber: "8:158"
  },
  {
    id: 12,
    arabic: "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ",
    english: "The strong believer is better and more beloved to Allah than the weak believer.",
    source: "Sahih Muslim",
    bookNumber: "46:52"
  },
  {
    id: 13,
    arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    english: "The strong man is not the one who wrestles, but the one who controls himself when angry.",
    source: "Sahih al-Bukhari",
    bookNumber: "8:135"
  },
  {
    id: 14,
    arabic: "الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",
    english: "This world is a prison for the believer and a paradise for the disbeliever.",
    source: "Sahih Muslim",
    bookNumber: "53:1"
  },
  {
    id: 15,
    arabic: "كُلُّ أَمْرٍ ذِي بَالٍ لاَ يُبْدَأُ فِيهِ بِبِسْمِ اللهِ فَهُوَ أَقْطَعُ",
    english: "Every matter of importance not begun with Bismillah is cut off from blessing.",
    source: "Ibn Majah",
    bookNumber: "1:1"
  },
  {
    id: 16,
    arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ",
    english: "Your smile for your brother is a charity.",
    source: "At-Tirmidhi",
    bookNumber: "26:36"
  },
  {
    id: 17,
    arabic: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
    english: "Whoever fasts Ramadan out of faith and seeking reward, his previous sins are forgiven.",
    source: "Sahih al-Bukhari",
    bookNumber: "2:37"
  },
  {
    id: 18,
    arabic: "إِنَّ مِنْ أَكْمَلِ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا",
    english: "The most complete of believers in faith are those with the best character.",
    source: "Abu Dawud",
    bookNumber: "13:18"
  },
  {
    id: 19,
    arabic: "إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    english: "Allah does not look at your appearance or wealth, but He looks at your hearts and deeds.",
    source: "Sahih Muslim",
    bookNumber: "45:34"
  },
  {
    id: 20,
    arabic: "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا، وَخِيَارُكُمْ خِيَارُكُمْ لِنِسَائِهِمْ",
    english: "The most perfect believer in faith is the one with the best character; the best of you are those who are best to their women.",
    source: "At-Tirmidhi",
    bookNumber: "27:11"
  }
];
const dayOfYear = () => {
  const now = /* @__PURE__ */ new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 864e5);
};
const SOURCES = {
  "Sahih al-Bukhari": "gold",
  "Sahih Muslim": "emerald",
  "At-Tirmidhi": "sky",
  "Abu Dawud": "sky",
  "Ibn Majah": "sky"
};
function SourceBadge({ source }) {
  const color = SOURCES[source] ?? "sky";
  const styles = {
    gold: "background:rgba(201,168,76,0.18);color:#8a6d12;border:1px solid rgba(201,168,76,0.5)",
    emerald: "background:rgba(27,107,58,0.15);color:#1B6B3A;border:1px solid rgba(27,107,58,0.4)",
    sky: "background:rgba(135,206,235,0.2);color:#1a7ba0;border:1px solid rgba(135,206,235,0.5)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "text-xs font-semibold px-3 py-1 rounded-full",
      style: { cssText: styles[color] },
      dangerouslySetInnerHTML: void 0,
      children: source
    }
  );
}
function HadithCard({
  hadith,
  isFeature = false
}) {
  const copyToClipboard = reactExports.useCallback(() => {
    void navigator.clipboard.writeText(
      `${hadith.arabic}

${hadith.english}

— ${hadith.source} ${hadith.bookNumber ?? ""}`
    );
  }, [hadith]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `glass-card card-3d relative ${isFeature ? "p-8" : "p-4"}`,
      style: isFeature ? {
        border: "1.5px solid rgba(201,168,76,0.5)",
        boxShadow: "0 0 60px rgba(201,168,76,0.12), 0 16px 48px rgba(0,0,0,0.08)"
      } : {},
      children: [
        isFeature && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          [
            "top-3 left-3",
            "top-3 right-3",
            "bottom-3 left-3",
            "bottom-3 right-3"
          ].map((pos) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `absolute ${pos} w-6 h-6 opacity-40`,
              style: {
                background: "radial-gradient(circle, #C9A84C 0%, transparent 70%)"
              }
            },
            pos
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-2xl pointer-events-none animate-shimmer opacity-20" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `arabic-text text-center mb-4 ${isFeature ? "text-4xl leading-loose" : "text-xl leading-loose"}`,
            style: {
              color: "var(--color-gold)",
              textShadow: "0 0 20px rgba(201,168,76,0.3)"
            },
            dir: "rtl",
            children: hadith.arabic
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold my-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: `text-center italic ${isFeature ? "text-lg" : "text-sm"}`,
            style: { color: "#3a3a3a", lineHeight: 1.8 },
            children: [
              "“",
              hadith.english,
              "”"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center justify-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SourceBadge, { source: hadith.source }),
          hadith.bookNumber && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs px-2 py-0.5 rounded-full",
              style: { background: "rgba(0,0,0,0.06)", color: "#666" },
              children: hadith.bookNumber
            }
          )
        ] }),
        isFeature && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "btn-outline-gold text-sm",
            onClick: copyToClipboard,
            "data-ocid": "hadith.share_button",
            children: "📋 Share Hadith"
          }
        ) })
      ]
    }
  );
}
function HadithPage() {
  var _a;
  const todayIndex = dayOfYear() % HADITHS.length;
  const [currentIndex, setCurrentIndex] = reactExports.useState(todayIndex);
  const [direction, setDirection] = reactExports.useState(0);
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [favoriteIds, setFavoriteIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const current = HADITHS[currentIndex];
  const navigate = (dir) => {
    setDirection(dir);
    setCurrentIndex((i) => (i + dir + HADITHS.length) % HADITHS.length);
  };
  const toggleFav = (id) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const filtered = HADITHS.filter((h) => {
    const q = searchQuery.toLowerCase();
    return !q || h.english.toLowerCase().includes(q) || h.arabic.includes(q) || h.source.toLowerCase().includes(q);
  });
  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80 })
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 pointer-events-none overflow-hidden",
        style: { zIndex: 0 },
        children: ["✦", "☽", "✦-2", "☪", "✦-3"].map((sym, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute text-4xl opacity-5 animate-float-slow",
            style: {
              left: `${i * 22 + 5}%`,
              top: `${i % 3 * 30 + 10}%`,
              animationDelay: `${i * 1.2}s`
            },
            children: sym
          },
          sym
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-5xl font-bold text-gold-gradient mb-2", children: "Hadith Collection" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "arabic-text text-3xl",
                style: { color: "var(--color-emerald)" },
                children: "أحاديث شريفة"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold w-48 mx-auto mt-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm", style: { color: "#666" }, children: "Authentic narrations from the Prophet Muhammad ﷺ" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.span,
        {
          className: "inline-block px-5 py-2 rounded-full text-sm font-semibold animate-glow-pulse",
          style: {
            background: "linear-gradient(135deg, #C9A84C, #E8C96D)",
            color: "white"
          },
          initial: { scale: 0 },
          animate: { scale: 1 },
          transition: { delay: 0.4, type: "spring" },
          children: [
            "🌟 Hadith of the Day — Day ",
            dayOfYear(),
            " of",
            " ",
            (/* @__PURE__ */ new Date()).getFullYear()
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              className: "btn-outline-gold",
              onClick: () => navigate(-1),
              "data-ocid": "hadith.prev_button",
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.95 },
              children: "← Previous"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium", style: { color: "#888" }, children: [
            currentIndex + 1,
            " / ",
            HADITHS.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              className: "btn-outline-gold",
              onClick: () => navigate(1),
              "data-ocid": "hadith.next_button",
              whileHover: { scale: 1.05 },
              whileTap: { scale: 0.95 },
              children: "Next →"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", custom: direction, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            custom: direction,
            variants,
            initial: "enter",
            animate: "center",
            exit: "exit",
            transition: { duration: 0.4, ease: "easeInOut" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(HadithCard, { hadith: current, isFeature: true }),
              current.id === ((_a = HADITHS[todayIndex]) == null ? void 0 : _a.id) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 -right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "inline-block text-xs font-bold px-3 py-1 rounded-full animate-glow-pulse",
                  style: {
                    background: "linear-gradient(135deg, #1B6B3A, #2d8f50)",
                    color: "white"
                  },
                  children: "Today's Hadith"
                }
              ) })
            ] })
          },
          currentIndex
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-3 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🔍" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "search",
            placeholder: "Search by keyword, source, or Arabic...",
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value),
            className: "flex-1 bg-transparent outline-none text-sm",
            style: { color: "#333" },
            "data-ocid": "hadith.search_input"
          }
        ),
        searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearchQuery(""),
            className: "text-xs",
            style: { color: "#aaa" },
            children: "Clear"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 pb-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h2,
          {
            className: "text-2xl font-bold mb-6 text-center text-gold-gradient",
            initial: { opacity: 0 },
            whileInView: { opacity: 1 },
            viewport: { once: true },
            children: "Browse All Hadiths"
          }
        ),
        filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-12", style: { color: "#999" }, children: [
          "No hadiths found for “",
          searchQuery,
          "”"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5", children: filtered.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i % 9 * 0.06 },
            className: "relative",
            "data-ocid": `hadith.item.${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "glass-card card-3d p-5 cursor-pointer h-full w-full text-left",
                onClick: () => {
                  setCurrentIndex(HADITHS.indexOf(h));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                },
                style: {
                  background: "transparent",
                  ...favoriteIds.has(h.id) ? { border: "1.5px solid rgba(201,168,76,0.6)" } : {}
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-center mb-3 text-lg",
                      style: { color: "var(--color-gold)" },
                      dir: "rtl",
                      children: h.arabic.length > 80 ? `${h.arabic.slice(0, 80)}...` : h.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold my-2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs italic text-center mb-3",
                      style: { color: "#555", lineHeight: 1.7 },
                      children: [
                        "“",
                        h.english.length > 120 ? `${h.english.slice(0, 120)}...` : h.english,
                        "”"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SourceBadge, { source: h.source }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "text-lg transition-smooth",
                        onClick: (e) => {
                          e.stopPropagation();
                          toggleFav(h.id);
                        },
                        "data-ocid": `hadith.favorite.${i + 1}`,
                        children: favoriteIds.has(h.id) ? "⭐" : "☆"
                      }
                    )
                  ] })
                ]
              }
            )
          },
          h.id
        )) })
      ] })
    ] })
  ] });
}
export {
  HadithPage as default
};
