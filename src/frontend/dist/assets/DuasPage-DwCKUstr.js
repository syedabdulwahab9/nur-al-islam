import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { c as useBookmarkDua } from "./useBackend-LZeriQjh.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { S as Search } from "./search-DpC_zATW.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import { S as Star } from "./star-B4cR1tFO.js";
import { c as createLucideIcon } from "./createLucideIcon-DV2k5B4_.js";
import { B as Bookmark } from "./bookmark-CrkbQLj6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode);
const DUA_CATEGORIES = [
  {
    id: "morning",
    name: "Morning Azkar",
    arabicName: "أذكار الصباح",
    icon: "🌅",
    duas: [
      {
        id: "morning-1",
        category: "morning",
        title: "Morning Remembrance",
        arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
        transliteration: "Asbahna wa asbahal mulku lillah, wal hamdu lillah, la ilaha illallahu wahdahu la shareeka lah",
        translation: "We have entered a new morning and with it all dominion belongs to Allah. Praise is to Allah. None has the right to be worshipped except Allah, alone, without partner.",
        source: "Abu Dawud 4/317",
        benefit: "Recite once each morning for protection throughout the day"
      },
      {
        id: "morning-2",
        category: "morning",
        title: "Seeking Refuge",
        arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
        transliteration: "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namootu wa ilaykan-nushoor",
        translation: "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the Resurrection.",
        source: "At-Tirmidhi 5/466"
      },
      {
        id: "morning-3",
        category: "morning",
        title: "Ayat al-Kursi Morning",
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
        transliteration: "Allahu la ilaha illa huwal-hayyul qayyoom",
        translation: "Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence.",
        source: "Quran 2:255",
        benefit: "Recite Ayat al-Kursi every morning for protection"
      }
    ]
  },
  {
    id: "evening",
    name: "Evening Azkar",
    arabicName: "أذكار المساء",
    icon: "🌙",
    duas: [
      {
        id: "evening-1",
        category: "evening",
        title: "Evening Remembrance",
        arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
        transliteration: "Amsayna wa amsal mulku lillah, wal hamdu lillah, la ilaha illallahu wahdahu la shareeka lah",
        translation: "We have entered a new evening and with it all dominion belongs to Allah. Praise is to Allah. None has the right to be worshipped except Allah, alone, without partner.",
        source: "Abu Dawud 4/317"
      },
      {
        id: "evening-2",
        category: "evening",
        title: "Evening Protection",
        arabic: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ",
        transliteration: "Allahumma inni amsaytu ushhiduka wa ushidu hamalata arshik wa mala'ikataka wa jami'a khalqik",
        translation: "O Allah, as I enter this evening I ask You, the bearers of Your throne, Your angels and all of Your creation to witness that You are Allah, none has the right to be worshipped except You, alone, without partner.",
        source: "Abu Dawud 4/317"
      },
      {
        id: "evening-3",
        category: "evening",
        title: "Seeking Forgiveness Evening",
        arabic: "أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        transliteration: "Astaghfirullaha alladhi la ilaha illa huwal-hayyul qayyomu wa atoobu ilaih",
        translation: "I seek the forgiveness of Allah, besides Whom none has the right to be worshipped, the Ever-Living, the Sustainer, and I repent to Him.",
        source: "Abu Dawud & At-Tirmidhi",
        benefit: "Whoever says this will be forgiven even if they fled from the battlefield."
      }
    ]
  },
  {
    id: "sleep",
    name: "Before Sleep",
    arabicName: "دعاء النوم",
    icon: "😴",
    duas: [
      {
        id: "sleep-1",
        category: "sleep",
        title: "Before Sleeping",
        arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        transliteration: "Bismika Allahumma amootu wa ahya",
        translation: "In Your name O Allah, I die and I live.",
        source: "Al-Bukhari 11/113"
      },
      {
        id: "sleep-2",
        category: "sleep",
        title: "Al-Kafirun Before Sleep",
        arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ — لَا أَعْبُدُ مَا تَعْبُدُونَ",
        transliteration: "Qul ya ayyuhal kafiroon, la a'budu ma ta'budoon",
        translation: "Recite Surah Al-Kafirun before sleeping — it is a declaration of disavowal from polytheism.",
        source: "Abu Dawud & At-Tirmidhi",
        benefit: "The Prophet ﷺ used to recite the last two Surahs of Quran before sleeping."
      }
    ]
  },
  {
    id: "waking",
    name: "After Waking",
    arabicName: "دعاء الاستيقاظ",
    icon: "🌄",
    duas: [
      {
        id: "waking-1",
        category: "waking",
        title: "Upon Waking",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        transliteration: "Alhamdu lillahil ladhi ahyana ba'da ma amatana wa ilayhin-nushoor",
        translation: "Praise is to Allah Who gives us life after He has caused us to die and to Him is the return.",
        source: "Al-Bukhari 11/113"
      },
      {
        id: "waking-2",
        category: "waking",
        title: "Praise on Waking",
        arabic: "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ",
        transliteration: "Allahumma lakal-hamd, anta nooris-samawati wal-ardi wa man feehinn",
        translation: "O Allah, praise be to You. You are the Light of the heavens and the earth and whoever is in them.",
        source: "Al-Bukhari 3/3"
      }
    ]
  },
  {
    id: "meals",
    name: "Meals",
    arabicName: "دعاء الطعام",
    icon: "🍽️",
    duas: [
      {
        id: "meals-1",
        category: "meals",
        title: "Before Eating",
        arabic: "بِسْمِ اللَّهِ",
        transliteration: "Bismillah",
        translation: "In the name of Allah.",
        source: "At-Tirmidhi 2/346",
        benefit: "Say this before eating. If you forget, say: Bismillahi fi awwalihi wa akhirih"
      },
      {
        id: "meals-2",
        category: "meals",
        title: "After Eating",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا، وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        transliteration: "Alhamdu lillahil ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
        translation: "Praise be to Allah Who fed me this and provided it for me without any might or power on my part.",
        source: "At-Tirmidhi 5/507",
        benefit: "Whoever recites this after eating, his past sins will be forgiven."
      }
    ]
  },
  {
    id: "travel",
    name: "Travel",
    arabicName: "دعاء السفر",
    icon: "✈️",
    duas: [
      {
        id: "travel-1",
        category: "travel",
        title: "Beginning a Journey",
        arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
        transliteration: "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrineen wa inna ila rabbina lamunqaliboon",
        translation: "Glory be to Him Who has provided this for us though we could never have had it by our own efforts. Surely, unto our Lord we are returning.",
        source: "Abu Dawud 3/34"
      },
      {
        id: "travel-2",
        category: "travel",
        title: "Returning from Travel",
        arabic: "آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ",
        transliteration: "Ayiboona ta'iboona 'abidoona lirabbina hamidoon",
        translation: "We return repentant, worshipping, and praising our Lord.",
        source: "Al-Bukhari 3/1089"
      }
    ]
  },
  {
    id: "mosque",
    name: "Entering Mosque",
    arabicName: "دخول المسجد",
    icon: "🕌",
    duas: [
      {
        id: "mosque-1",
        category: "mosque",
        title: "Entering the Mosque",
        arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        transliteration: "Allahummaf-tah li abwaba rahmatik",
        translation: "O Allah, open for me the gates of Your mercy.",
        source: "Muslim 1/494",
        benefit: "Enter with right foot and recite this supplication"
      }
    ]
  }
];
function IslamicBorder() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 my-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex-1 h-px",
        style: {
          background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", style: { color: "var(--color-gold)" }, children: "✦" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "arabic-sm",
        style: { color: "var(--color-emerald)", fontSize: "1rem" },
        children: "بِسْمِ اللَّه"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", style: { color: "var(--color-gold)" }, children: "✦" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex-1 h-px",
        style: {
          background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)"
        }
      }
    )
  ] });
}
function DuaCard({
  dua,
  index
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const [bookmarked, setBookmarked] = reactExports.useState(false);
  const bookmark = useBookmarkDua();
  const handleCopy = () => {
    navigator.clipboard.writeText(dua.arabic).catch(() => {
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  const handleBookmark = () => {
    setBookmarked(true);
    bookmark.mutate({ duaId: dua.id, category: dua.category });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "glass-card card-3d p-6 relative overflow-hidden",
      initial: { opacity: 0, y: 40 },
      animate: { opacity: 1, y: 0 },
      transition: {
        delay: index * 0.08,
        duration: 0.55,
        ease: [0.4, 0, 0.2, 1]
      },
      "data-ocid": `dua.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 left-0 right-0 h-px",
            style: {
              background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.6), transparent)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "arabic-text text-right mb-4 leading-loose",
            style: { color: "var(--color-gold)", fontSize: "1.55rem" },
            children: dua.arabic
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-sm italic mb-2",
            style: { color: "#7a6a40", lineHeight: 1.7 },
            children: dua.transliteration
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mb-3", style: { color: "#444", lineHeight: 1.7 }, children: dua.translation }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-2 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold",
            style: {
              background: "rgba(27,107,58,0.12)",
              color: "var(--color-emerald)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 10 }),
              dua.source
            ]
          }
        ) }),
        dua.benefit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-xs italic mb-4",
            style: { color: "var(--color-emerald-light)" },
            children: [
              "✨ ",
              dua.benefit
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.button,
            {
              type: "button",
              onClick: handleCopy,
              className: "btn-gold text-xs px-4 py-2",
              whileTap: { scale: 0.94 },
              animate: copied ? { scale: [1, 1.12, 1] } : {},
              "data-ocid": `dua.copy_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.span,
                {
                  initial: { opacity: 0, y: -8 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: 8 },
                  className: "flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 13 }),
                    " Copied!"
                  ]
                },
                "copied"
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.span,
                {
                  initial: { opacity: 0, y: -8 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: 8 },
                  className: "flex items-center gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 }),
                    " Copy"
                  ]
                },
                "copy"
              ) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              type: "button",
              onClick: handleBookmark,
              className: bookmarked ? "btn-emerald text-xs px-4 py-2" : "btn-outline-gold text-xs px-4 py-2",
              whileTap: { scale: 0.94 },
              "data-ocid": `dua.bookmark_button.${index + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 13, fill: bookmarked ? "currentColor" : "none" }),
                bookmarked ? "Saved" : "Bookmark"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function DuasPage() {
  const [selectedCategory, setSelectedCategory] = reactExports.useState("morning");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const activeCategory = DUA_CATEGORIES.find((c) => c.id === selectedCategory);
  const filteredDuas = reactExports.useMemo(() => {
    if (!searchQuery.trim()) return (activeCategory == null ? void 0 : activeCategory.duas) ?? [];
    const q = searchQuery.toLowerCase();
    const allDuas = DUA_CATEGORIES.flatMap((c) => c.duas);
    return allDuas.filter(
      (d) => {
        var _a;
        return d.arabic.includes(searchQuery) || d.transliteration.toLowerCase().includes(q) || d.translation.toLowerCase().includes(q) || (((_a = d.benefit) == null ? void 0 : _a.toLowerCase().includes(q)) ?? false);
      }
    );
  }, [searchQuery, activeCategory]);
  const isSearching = searchQuery.trim().length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: {
        background: "linear-gradient(160deg, #FAFAF8 0%, rgba(201,168,76,0.07) 40%, rgba(27,107,58,0.05) 100%)"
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
                  className: "absolute top-20 right-10 w-72 h-72 rounded-full opacity-10 animate-morph",
                  style: {
                    background: "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute bottom-40 left-10 w-56 h-56 rounded-full opacity-8 animate-morph",
                  style: {
                    background: "radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)",
                    animationDelay: "3s"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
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
                    className: "arabic-text mb-2 animate-breathe",
                    style: { fontSize: "2rem", color: "var(--color-gold)" },
                    animate: { opacity: [0.8, 1, 0.8] },
                    transition: {
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    },
                    children: "الأدعية والأذكار"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl sm:text-4xl font-bold text-gold-gradient", children: "Daily Duas & Azkar" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-2", style: { color: "#888" }, children: "Authentic supplications from the Quran & Sunnah" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mt-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "relative mb-8",
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.2, duration: 0.5 },
              "data-ocid": "dua.search_input",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Search,
                  {
                    size: 18,
                    className: "absolute left-4 top-1/2 -translate-y-1/2",
                    style: { color: "var(--color-gold)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "Search duas in Arabic, transliteration, or English…",
                    value: searchQuery,
                    onChange: (e) => setSearchQuery(e.target.value),
                    className: "w-full glass-card-strong pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-gold)] rounded-2xl placeholder:opacity-50",
                    style: { border: "1.5px solid rgba(201,168,76,0.3)" }
                  }
                ),
                searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    type: "button",
                    className: "absolute right-4 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded-lg",
                    style: { color: "#999" },
                    onClick: () => setSearchQuery(""),
                    initial: { opacity: 0, scale: 0.8 },
                    animate: { opacity: 1, scale: 1 },
                    whileTap: { scale: 0.9 },
                    children: "✕"
                  }
                )
              ]
            }
          ),
          !isSearching && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "mb-8 overflow-x-auto pb-2 hide-scrollbar",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3 },
              "data-ocid": "dua.filter.tab",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 min-w-max px-1", children: DUA_CATEGORIES.map((cat, i) => {
                const isActive = cat.id === selectedCategory;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.button,
                  {
                    type: "button",
                    onClick: () => setSelectedCategory(cat.id),
                    className: "relative flex flex-col items-center gap-1 px-5 py-3 rounded-2xl text-sm font-semibold transition-smooth",
                    style: {
                      background: isActive ? "linear-gradient(135deg, rgba(201,168,76,0.22), rgba(27,107,58,0.15))" : "rgba(255,255,255,0.65)",
                      border: isActive ? "1.5px solid rgba(201,168,76,0.55)" : "1.5px solid rgba(201,168,76,0.15)",
                      color: isActive ? "var(--color-gold)" : "#666",
                      backdropFilter: "blur(10px)"
                    },
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.1 + i * 0.07 },
                    whileHover: { scale: 1.04, y: -2 },
                    whileTap: { scale: 0.96 },
                    "data-ocid": `dua.tab.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: cat.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "whitespace-nowrap", children: cat.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "arabic-sm text-xs",
                          style: {
                            color: isActive ? "var(--color-emerald)" : "#aaa"
                          },
                          children: cat.arabicName
                        }
                      ),
                      isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          layoutId: "category-indicator",
                          className: "absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full",
                          style: {
                            background: "linear-gradient(90deg, var(--color-gold), var(--color-emerald))"
                          },
                          transition: {
                            type: "spring",
                            stiffness: 400,
                            damping: 30
                          }
                        }
                      )
                    ]
                  },
                  cat.id
                );
              }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
            !isSearching && activeCategory && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "mb-6 text-center",
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.94 },
                transition: { duration: 0.4 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl animate-float", children: activeCategory.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", style: { color: "#333" }, children: activeCategory.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-sm",
                          style: { color: "var(--color-gold)" },
                          children: activeCategory.arabicName
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, {})
                ]
              },
              activeCategory.id
            ),
            isSearching && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "mb-6 text-center",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", style: { color: "#888" }, children: [
                    "Found",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: "var(--color-gold)" }, children: filteredDuas.length }),
                    " ",
                    "dua",
                    filteredDuas.length !== 1 ? "s" : "",
                    ' matching "',
                    searchQuery,
                    '"'
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, {})
                ]
              },
              "search-header"
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "grid gap-5",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              transition: { duration: 0.3 },
              children: filteredDuas.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "glass-card p-10 text-center",
                  initial: { opacity: 0, scale: 0.9 },
                  animate: { opacity: 1, scale: 1 },
                  "data-ocid": "dua.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "arabic-text mb-2",
                        style: { color: "var(--color-gold)" },
                        children: "لا نتيجة"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "#888" }, children: "No duas found for your search." })
                  ]
                }
              ) : filteredDuas.map((dua, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DuaCard, { dua, index: i }, dua.id))
            },
            isSearching ? `search-${searchQuery}` : selectedCategory
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "mt-12",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.8 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs mt-4", style: { color: "#aaa" }, children: "All duas sourced from authentic hadith collections" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  DuasPage as default
};
