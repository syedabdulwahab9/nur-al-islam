import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { S as Sparkles, H as Heart } from "./sparkles-kE4zJUEv.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
import { c as createLucideIcon } from "./createLucideIcon-DV2k5B4_.js";
import { B as BookOpen } from "./book-open-Dmzq_uI8.js";
import { S as Star } from "./star-B4cR1tFO.js";
import { C as ChevronRight } from "./chevron-right-CmGa-xzY.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
];
const Moon = createLucideIcon("moon", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
  ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
  ["path", { d: "M7 21h10", key: "1b0cd5" }],
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
];
const Scale = createLucideIcon("scale", __iconNode);
const TABS = [
  {
    id: "overview",
    label: "Overview",
    arabic: "نظرة عامة",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 16 })
  },
  {
    id: "mehr",
    label: "Mehr Calculator",
    arabic: "المهر",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { size: 16 })
  },
  {
    id: "rights",
    label: "Rights",
    arabic: "الحقوق",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { size: 16 })
  },
  {
    id: "guide",
    label: "Nikah Guide",
    arabic: "دليل النكاح",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 16 })
  },
  { id: "duas", label: "Duas", arabic: "الأدعية", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 16 }) }
];
const OVERVIEW_CARDS = [
  {
    icon: "💍",
    title: "Marriage is Half of Deen",
    arabic: "النكاح نصف الدين",
    desc: "The Prophet ﷺ said: 'When a servant of Allah marries, he has completed half of his religion, so let him be conscious of Allah regarding the other half.' (Bayhaqi)",
    color: "var(--color-gold)"
  },
  {
    icon: "🌿",
    title: "Kindness is Obligatory",
    arabic: "حسن المعاملة",
    desc: "'The best of you are those who are best to their wives.' (Tirmidhi) — Treating one's spouse with gentleness and compassion is an act of worship.",
    color: "var(--color-emerald)"
  },
  {
    icon: "⚖️",
    title: "Mutual Rights & Responsibilities",
    arabic: "الحقوق المتبادلة",
    desc: "Allah says in the Quran: 'And they (women) have rights similar to those (of men) over them in kindness.' (2:228) — A marriage thrives on balance and justice.",
    color: "var(--color-sky)"
  },
  {
    icon: "🤲",
    title: "Sakinah — Tranquility in the Home",
    arabic: "السكينة في البيت",
    desc: "'And He placed between you affection and mercy.' (30:21) — The Islamic home is built on love (mawaddah) and mercy (rahmah), not just contract.",
    color: "var(--color-gold)"
  },
  {
    icon: "📖",
    title: "Publicize the Nikah",
    arabic: "إعلان النكاح",
    desc: "'Announce this marriage and beat the drums for it.' (Ibn Majah) — The Nikah must be witnessed and publicly celebrated, distinguishing it from all other relationships.",
    color: "var(--color-emerald)"
  },
  {
    icon: "🌙",
    title: "Seek Allah's Blessing First",
    arabic: "ابتغاء رضا الله",
    desc: "Marriage in Islam begins with the intention to please Allah — it is the foundation of a righteous family and a stable, merciful society.",
    color: "var(--color-sky)"
  }
];
const WIFE_RIGHTS = [
  { right: "Financial maintenance (Nafaqah)", source: "Quran 2:233" },
  { right: "Respectful and kind treatment", source: "Quran 4:19" },
  { right: "Her Mehr in full", source: "Quran 4:4" },
  { right: "Privacy and emotional safety", source: "Hadith" },
  { right: "Her own wealth is hers alone", source: "Islamic Fiqh" },
  {
    right: "The right to fair treatment between co-wives",
    source: "Quran 4:3"
  }
];
const HUSBAND_RIGHTS = [
  { right: "Obedience in what is lawful", source: "Quran 4:34" },
  { right: "Guarding the home and his trust", source: "Hadith, Bukhari" },
  { right: "Respect and honor", source: "Tirmidhi" },
  { right: "Not admitting those he dislikes", source: "Hadith" },
  { right: "Not fasting extra without permission", source: "Bukhari & Muslim" },
  { right: "Emotional support and companionship", source: "Sunnah" }
];
const DUAS = [
  {
    title: "Dua on Placing Hand on Wife's Forehead (Wedding Night)",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ",
    transliteration: "Allahumma inni as'aluka khayrahā wa khayra mā jabaltahā ʿalayh, wa aʿūdhu bika min sharrihā wa sharri mā jabaltahā ʿalayh",
    meaning: "O Allah, I ask You for the good in her and the good of what You have disposed her character upon, and I seek refuge in You from her evil and the evil of what You have disposed her character upon.",
    source: "Abu Dawud, Ibn Majah",
    emoji: "🤲"
  },
  {
    title: "Dua Before Intimacy",
    arabic: "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا",
    transliteration: "Bismillāh, Allāhumma jannibnā-sh-Shaytān, wa jannibish-Shaytāna mā razaqtanā",
    meaning: "In the name of Allah. O Allah, keep Satan away from us, and keep Satan away from what You bestow upon us (our children).",
    source: "Bukhari & Muslim",
    emoji: "🌙"
  },
  {
    title: "Dua for a Righteous Spouse",
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    transliteration: "Rabbana hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyun, wa-jʿalnā lil-muttaqīna imāmā",
    meaning: "Our Lord, grant us from our spouses and offspring comfort to our eyes and make us an example for the righteous.",
    source: "Quran 25:74",
    emoji: "💚"
  },
  {
    title: "Dua for Blessing in Marriage",
    arabic: "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    transliteration: "Bārakallāhu laka, wa bāraka ʿalayka, wa jamaʿa baynakumā fī khayr",
    meaning: "May Allah bless you, and shower His blessings upon you, and join you together in goodness.",
    source: "Abu Dawud, Tirmidhi",
    emoji: "✨"
  }
];
function FlipCard({
  front,
  back,
  color
}) {
  const [flipped, setFlipped] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: "perspective w-full cursor-pointer",
      style: {
        height: "320px",
        background: "transparent",
        border: "none",
        padding: 0,
        textAlign: "inherit"
      },
      onClick: () => setFlipped((f) => !f),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") setFlipped((f) => !f);
      },
      "data-ocid": "rights.flip_card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          animate: { rotateY: flipped ? 180 : 0 },
          transition: { duration: 0.6, type: "spring", stiffness: 80 },
          style: {
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
            position: "relative"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card absolute inset-0 flex flex-col items-center justify-center p-8 text-center",
                style: { backfaceVisibility: "hidden" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4 animate-float", children: front.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold mb-2", style: { color }, children: front.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "rgba(100,100,100,0.8)" }, children: front.subtitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "mt-6 flex items-center gap-2 text-xs",
                      style: { color: "var(--color-gold)" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Tap to reveal" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card absolute inset-0 flex flex-col p-6 overflow-auto",
                style: { backfaceVisibility: "hidden", transform: "rotateY(180deg)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-bold mb-4", style: { color }, children: front.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 flex-1", children: back.rights.map((r, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: static rights list
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg mt-0.5", style: { color }, children: "•" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-gray-800", children: r.right }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "var(--color-gold)" }, children: r.source })
                      ] })
                    ] }, i)
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs mt-3 text-center",
                      style: { color: "rgba(120,120,120,0.7)" },
                      children: "Tap to flip back"
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function MehrCalculator() {
  const [silverPrice, setSilverPrice] = reactExports.useState("0.92");
  const [customMehr, setCustomMehr] = reactExports.useState("");
  const SILVER_GRAMS = 467;
  const mehraFatimi = silverPrice ? (Number.parseFloat(silverPrice) * SILVER_GRAMS).toFixed(2) : "0.00";
  const customSilver = customMehr && silverPrice ? (Number.parseFloat(customMehr) / Number.parseFloat(silverPrice)).toFixed(1) : "0";
  const customGold = customMehr ? (Number.parseFloat(customMehr) / 92).toFixed(2) : "0";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6 },
      className: "space-y-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "📿" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "font-bold text-lg",
                  style: { color: "var(--color-gold)" },
                  children: "What is Mehr?"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600", children: "The obligatory gift a groom gives his bride" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-700 leading-relaxed", children: [
            "Mehr (مهر) is an obligatory gift from the groom to the bride — it is",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "her right" }),
            ", not a payment. Once given, it belongs solely to her. Allah commands:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "italic", style: { color: "var(--color-emerald)" }, children: '"And give the women their Mehr as a free gift." (Quran 4:4)' })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-3 p-3 rounded-xl text-sm",
              style: {
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.2)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Mehr Fatimi Reference:" }),
                " ~131.25 dirhams of silver = approximately 467g of silver — the Mehr of Fatima (RA), daughter of the Prophet ﷺ."
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-bold text-base mb-4",
              style: { color: "var(--color-emerald)" },
              children: "MehrFatimi Calculator"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "mehr-silver-input",
              className: "block text-sm font-medium text-gray-700 mb-1",
              children: "Silver price per gram (USD)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "mehr-silver-input",
              type: "number",
              step: "0.01",
              min: "0",
              value: silverPrice,
              onChange: (e) => setSilverPrice(e.target.value),
              className: "w-full border rounded-xl px-4 py-3 text-sm mb-4 focus:outline-none focus:ring-2",
              style: {
                borderColor: "rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.8)"
              },
              placeholder: "e.g. 0.92",
              "data-ocid": "mehr.silver_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { type: "spring", stiffness: 200 },
              className: "p-5 rounded-2xl text-center",
              style: {
                background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(27,107,58,0.08))"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 mb-1", children: "MehrFatimi equivalent today" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-3xl font-bold",
                    style: { color: "var(--color-gold)" },
                    children: [
                      "$",
                      mehraFatimi
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-gray-500 mt-1", children: [
                  "Based on 467g of silver at $",
                  silverPrice,
                  "/g"
                ] })
              ]
            },
            mehraFatimi
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-bold text-base mb-4",
              style: { color: "var(--color-gold)" },
              children: "Custom Mehr Equivalents"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "mehr-custom-input",
              className: "block text-sm font-medium text-gray-700 mb-1",
              children: "Enter Mehr amount (USD)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "mehr-custom-input",
              type: "number",
              min: "0",
              value: customMehr,
              onChange: (e) => setCustomMehr(e.target.value),
              className: "w-full border rounded-xl px-4 py-3 text-sm mb-4 focus:outline-none focus:ring-2",
              style: {
                borderColor: "rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.8)"
              },
              placeholder: "e.g. 5000",
              "data-ocid": "mehr.custom_input"
            }
          ),
          customMehr && /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              className: "grid grid-cols-2 gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "p-4 rounded-xl text-center",
                    style: {
                      background: "rgba(135,206,235,0.15)",
                      border: "1px solid rgba(135,206,235,0.4)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: "In Silver" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-lg font-bold",
                          style: { color: "var(--color-sky)" },
                          children: [
                            customSilver,
                            "g"
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "p-4 rounded-xl text-center",
                    style: {
                      background: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.3)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500", children: "In Gold (est.)" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-lg font-bold",
                          style: { color: "var(--color-gold)" },
                          children: [
                            customGold,
                            "g"
                          ]
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
function GuideSection() {
  const steps = [
    {
      step: 1,
      title: "Enter the Room with Peace",
      arabic: "السلام عليكم",
      icon: "🕊️",
      desc: "Greet your spouse with warmth. Offer water or dates. Allow time to change and rest — the day is exhausting. The Prophet ﷺ taught gentleness as the foundation."
    },
    {
      step: 2,
      title: "Place Hand on Forehead & Make Dua",
      arabic: "وضع اليد وقراءة الدعاء",
      icon: "🤲",
      desc: "Place your right hand gently on her forehead and recite the Sunnah dua asking Allah for goodness. This shifts the focus to divine blessing and spiritual protection."
    },
    {
      step: 3,
      title: "Pray Two Rak'ahs Together",
      arabic: "صلاة ركعتين معاً",
      icon: "🙏",
      desc: "The husband leads and the wife stands behind. After salaam, make a heartfelt joint dua for love (mawaddah), mercy (rahmah), righteous children, and Sakinah (tranquility) in your home."
    },
    {
      step: 4,
      title: "Communicate with Openness & Kindness",
      arabic: "التواصل بصدق ولطف",
      icon: "💬",
      desc: "Sit together and speak gently. Express your happiness. Reassure your spouse there is no rush, no pressure. The home of Sakinah is built on trust and emotional safety."
    },
    {
      step: 5,
      title: "The Goal: A Home of Sakinah",
      arabic: "بيت السكينة والمودة والرحمة",
      icon: "🏡",
      desc: '"And He placed between you affection and mercy." (30:21) — Everything done on this blessed night is worship when done with the right intention and the remembrance of Allah.'
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-5 text-center mb-6",
            style: {
              background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(27,107,58,0.06))"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "arabic-text text-xl mb-2",
                  style: { color: "var(--color-emerald)" },
                  children: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 italic mt-1", children: '"And He placed between you affection and mercy." — Quran 30:21' }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "mt-3 flex items-center gap-2 justify-center text-xs",
                  style: { color: "var(--color-gold)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 12 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "All guidance below is spiritual and educational in nature" })
                  ]
                }
              )
            ]
          }
        ),
        steps.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -30 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.1, duration: 0.5 },
            className: "glass-card p-5 flex gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold animate-breathe",
                  style: {
                    background: "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(27,107,58,0.15))",
                    color: "var(--color-gold)"
                  },
                  children: s.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-xs font-bold px-2 py-0.5 rounded-full",
                      style: {
                        background: "rgba(201,168,76,0.15)",
                        color: "var(--color-gold)"
                      },
                      children: [
                        "Step ",
                        s.step
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h4",
                    {
                      className: "font-semibold text-sm",
                      style: { color: "var(--color-emerald)" },
                      children: s.title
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
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700 leading-relaxed", children: s.desc })
              ] })
            ]
          },
          s.step
        ))
      ]
    }
  );
}
function NikahPage() {
  const [activeTab, setActiveTab] = reactExports.useState("overview");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-20",
      style: { background: "var(--color-pearl)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative overflow-hidden py-16 px-4 text-center",
            style: {
              background: "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(27,107,58,0.06) 50%, rgba(135,206,235,0.08) 100%)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none overflow-hidden", children: ["💍", "🌙", "✨", "🕊️", "💚"].map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "absolute text-3xl opacity-10",
                  style: { left: `${15 + i * 18}%`, top: `${20 + i % 2 * 40}%` },
                  animate: { y: [0, -16, 0], rotate: [0, 8, 0] },
                  transition: {
                    duration: 3 + i,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.5
                  },
                  children: e
                },
                e
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: -20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 20, style: { color: "var(--color-gold)" } }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-bold text-gold-gradient", children: "Marriage in Islam" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 20, style: { color: "var(--color-gold)" } })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "arabic-text text-2xl mb-4",
                        style: { color: "var(--color-emerald)" },
                        children: "النكاح"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-text text-base mb-2",
                          style: { color: "var(--color-gold)" },
                          children: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 italic", children: '"And of His signs is that He created for you from yourselves mates..." — Quran 30:21' })
                    ] })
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
              borderBottom: "1px solid rgba(201,168,76,0.15)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "max-w-3xl mx-auto flex gap-2 overflow-x-auto pb-1 scrollbar-hide",
                "data-ocid": "nikah.tabs",
                children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setActiveTab(tab.id),
                    "data-ocid": `nikah.tab.${tab.id}`,
                    className: "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-smooth",
                    style: {
                      background: activeTab === tab.id ? "linear-gradient(135deg, var(--color-gold), var(--color-emerald))" : "rgba(255,255,255,0.7)",
                      color: activeTab === tab.id ? "white" : "#555",
                      border: activeTab === tab.id ? "none" : "1px solid rgba(201,168,76,0.2)",
                      boxShadow: activeTab === tab.id ? "0 4px 15px rgba(201,168,76,0.35)" : "none"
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
          activeTab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              transition: { duration: 0.4 },
              className: "grid md:grid-cols-2 gap-4",
              children: OVERVIEW_CARDS.map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: i * 0.08, duration: 0.5 },
                  className: "glass-card card-3d p-6",
                  "data-ocid": `nikah.overview.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-3 animate-float", children: card.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "font-bold text-base mb-1",
                        style: { color: card.color },
                        children: card.title
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "arabic-sm text-sm mb-2",
                        style: { color: "var(--color-gold)" },
                        children: card.arabic
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 leading-relaxed", children: card.desc })
                  ]
                },
                card.title
              ))
            },
            "overview"
          ),
          activeTab === "mehr" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              transition: { duration: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(MehrCalculator, {})
            },
            "mehr"
          ),
          activeTab === "rights" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              transition: { duration: 0.4 },
              className: "space-y-6",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card p-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600", children: "Tap each card to reveal rights — sourced from Quran and authentic Hadith" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    FlipCard,
                    {
                      front: {
                        title: "Rights of the Wife",
                        icon: "👸",
                        subtitle: "Her rights upon the husband, from Quran & Sunnah"
                      },
                      back: { rights: WIFE_RIGHTS },
                      color: "var(--color-emerald)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    FlipCard,
                    {
                      front: {
                        title: "Rights of the Husband",
                        icon: "🤴",
                        subtitle: "His rights upon the wife, from Quran & Sunnah"
                      },
                      back: { rights: HUSBAND_RIGHTS },
                      color: "var(--color-gold)"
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
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-text text-center mb-2",
                          style: { color: "var(--color-emerald)" },
                          children: "وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 text-center italic", children: '"And they (women) have rights similar to those (of men) over them in kindness." — Quran 2:228' })
                    ]
                  }
                )
              ]
            },
            "rights"
          ),
          activeTab === "guide" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              transition: { duration: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(GuideSection, {})
            },
            "guide"
          ),
          activeTab === "duas" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 },
              transition: { duration: 0.4 },
              className: "space-y-4",
              children: DUAS.map((dua, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 25 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: i * 0.12, duration: 0.5 },
                  className: "glass-card card-3d p-6",
                  "data-ocid": `nikah.dua.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: dua.emoji }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h3",
                          {
                            className: "font-bold text-sm",
                            style: { color: "var(--color-emerald)" },
                            children: dua.title
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs px-2 py-0.5 rounded-full",
                            style: {
                              background: "rgba(201,168,76,0.1)",
                              color: "var(--color-gold)"
                            },
                            children: dua.source
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "p-4 rounded-xl mb-3",
                        style: {
                          background: "linear-gradient(135deg, rgba(27,107,58,0.06), rgba(201,168,76,0.04))"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "arabic-text text-lg leading-relaxed text-center",
                            style: { color: "var(--color-emerald)" },
                            children: dua.arabic
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs font-medium mb-1",
                        style: { color: "var(--color-gold)" },
                        children: "Transliteration"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm italic text-gray-600 mb-3", children: dua.transliteration }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs font-medium mb-1",
                        style: { color: "var(--color-sky)" },
                        children: "Meaning"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-700", children: dua.meaning })
                  ]
                },
                dua.title
              ))
            },
            "duas"
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-12 opacity-40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { size: 16, style: { color: "var(--color-gold)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "arabic-sm text-sm",
              style: { color: "var(--color-gold)" },
              children: "بسم الله الرحمن الرحيم"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { size: 16, style: { color: "var(--color-gold)" } })
        ] })
      ]
    }
  );
}
export {
  NikahPage as default
};
