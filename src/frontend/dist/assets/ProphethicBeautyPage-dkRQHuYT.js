import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
const TABS = [
  "Skincare",
  "Nutrition",
  "Miswak Tracker",
  "Halal Check"
];
const SKINCARE = [
  {
    arabic: "حبة البركة",
    english: "Black Seed Oil",
    emoji: "🌿",
    ref: '"Use the Black Seed, for it contains a cure for every disease except death." — Sahih al-Bukhari',
    benefits: [
      "Antioxidant & anti-inflammatory",
      "Boosts skin radiance",
      "Antimicrobial properties"
    ],
    recipe: "Mix 2 drops in your moisturiser or apply directly to blemishes overnight.",
    grad: "from-amber-50 to-yellow-100"
  },
  {
    arabic: "العسل",
    english: "Raw Honey",
    emoji: "🍯",
    ref: '"There comes forth from their bellies a drink of varying colours wherein is healing for people." — Quran 16:69',
    benefits: [
      "Natural antibacterial wound healer",
      "Deep moisture retention",
      "Brightens & smooths skin"
    ],
    recipe: "Apply pure raw honey as a face mask for 15 min then rinse with warm water.",
    grad: "from-yellow-50 to-amber-100"
  },
  {
    arabic: "زيت الزيتون",
    english: "Olive Oil",
    emoji: "🫒",
    ref: '"...lit from a blessed tree — an olive..." — Quran 24:35',
    benefits: [
      "Rich in Vitamin E & polyphenols",
      "Deeply nourishes dry skin",
      "Natural makeup remover"
    ],
    recipe: "Blend 1 tsp olive oil + 1 tsp honey + pinch of turmeric as a DIY face glow mask.",
    grad: "from-green-50 to-lime-100"
  },
  {
    arabic: "السدر",
    english: "Sidr Leaf",
    emoji: "🌱",
    ref: '"The Prophet ﷺ used Sidr leaves for washing." — Sunan Abu Dawud',
    benefits: [
      "Natural cleanser & toner",
      "Soothes scalp & dandruff",
      "Rich in flavonoids"
    ],
    recipe: "Grind dried Sidr leaves into powder, mix with water into a paste — use as a natural shampoo.",
    grad: "from-emerald-50 to-teal-100"
  },
  {
    arabic: "ماء الورد",
    english: "Rose Water",
    emoji: "🌹",
    ref: '"The Prophet ﷺ loved beautiful fragrances." — Sahih Muslim',
    benefits: [
      "Balances skin pH & reduces redness",
      "Natural toner & refresher",
      "Calms irritated skin"
    ],
    recipe: "Spray chilled rose water on face after wudu for an instant refreshing glow boost.",
    grad: "from-rose-50 to-pink-100"
  }
];
const FOODS = [
  {
    arabic: "التمر",
    english: "Dates",
    emoji: "🫙",
    ref: '"Break your fast with dates." — Sunan Abi Dawud',
    benefits: [
      "Instant energy & fibre",
      "Rich in magnesium & potassium",
      "Strengthens bones"
    ],
    recipe: "Date energy balls: blend 10 dates + oats + almond butter, roll in coconut."
  },
  {
    arabic: "العسل",
    english: "Honey",
    emoji: "🍯",
    ref: 'Quran 16:69 — "wherein is healing for people".',
    benefits: [
      "Natural immunity booster",
      "Soothes sore throat",
      "Antifungal & probiotic"
    ],
    recipe: "Morning tonic: warm water + 1 tbsp raw honey + squeeze of lemon."
  },
  {
    arabic: "زيت الزيتون",
    english: "Olive Oil",
    emoji: "🫒",
    ref: "Quran 24:35 — blessed olive tree.",
    benefits: [
      "Heart-healthy monounsaturated fats",
      "Reduces inflammation",
      "Rich in antioxidants"
    ],
    recipe: "Drizzle over warm bread with za'atar for a Prophetic breakfast."
  },
  {
    arabic: "حبة البركة",
    english: "Black Seed",
    emoji: "🌿",
    ref: "Sahih al-Bukhari — cure for every disease.",
    benefits: [
      "Boosts immunity",
      "Anti-tumour properties studied",
      "Aids digestion"
    ],
    recipe: "Add ½ tsp ground black seed to honey — take every morning."
  },
  {
    arabic: "الرمان",
    english: "Pomegranate",
    emoji: "🍎",
    ref: 'Quran 55:68 — "fruit and palm trees and pomegranates".',
    benefits: [
      "Highest antioxidant of any fruit",
      "Fights inflammation",
      "Supports heart health"
    ],
    recipe: "Fresh pomegranate juice with mint — a Prophetic summer drink."
  },
  {
    arabic: "الشعير",
    english: "Barley",
    emoji: "🌾",
    ref: '"Talbina relieves sadness." — Sahih al-Bukhari',
    benefits: [
      "Lowers cholesterol",
      "Slow-release energy",
      "Gut microbiome support"
    ],
    recipe: "Talbina: simmer 2 tbsp barley flour in milk 10 min + drizzle honey."
  },
  {
    arabic: "التين",
    english: "Figs",
    emoji: "🫐",
    ref: 'Quran 95:1 — "By the fig and the olive!".',
    benefits: [
      "High in calcium & iron",
      "Aids digestion & constipation",
      "Natural energy sweet"
    ],
    recipe: "Slice fresh figs over Greek yoghurt with walnuts and a drizzle of honey."
  }
];
const MISWAK_TIMES = [
  { id: "before-prayer", label: "Before each prayer", arabic: "قبل الصلاة" },
  { id: "before-sleep", label: "Before sleeping", arabic: "قبل النوم" },
  { id: "after-eating", label: "After eating", arabic: "بعد الطعام" },
  { id: "upon-waking", label: "Upon waking (Fajr)", arabic: "عند الاستيقاظ" }
];
const HARAM_INGREDIENTS = /* @__PURE__ */ new Set([
  "gelatin",
  "lard",
  "carmine",
  "e120",
  "cochineal",
  "l-cysteine",
  "e910",
  "e441",
  "tallow",
  "rennet",
  "e422",
  "shellac",
  "e904",
  "isinglass",
  "pork",
  "pig",
  "swine",
  "alcohol",
  "ethanol",
  "wine",
  "beer"
]);
const CHECK_SOURCE = /* @__PURE__ */ new Set([
  "e471",
  "e472",
  "e473",
  "e474",
  "e475",
  "e481",
  "e482",
  "glycerine",
  "glycerol",
  "whey",
  "casein",
  "e120",
  "e542",
  "mono-glycerides",
  "diglycerides"
]);
function classifyIngredient(raw) {
  const val = raw.toLowerCase().trim();
  for (const h of Array.from(HARAM_INGREDIENTS))
    if (val.includes(h)) return "haram";
  for (const c of Array.from(CHECK_SOURCE)) if (val.includes(c)) return "check";
  return "halal";
}
function ProphethicBeautyPage() {
  const [tab, setTab] = reactExports.useState("Skincare");
  const [checked, setChecked] = reactExports.useState(/* @__PURE__ */ new Set());
  const [ingredient, setIngredient] = reactExports.useState("");
  const [result, setResult] = reactExports.useState(
    null
  );
  const toggle = (id) => setChecked((prev) => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });
  const checkIngredient = () => {
    if (!ingredient.trim()) return;
    setResult(classifyIngredient(ingredient));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { background: "var(--color-pearl)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg,#1B6B3A 0%,#2d8f50 50%,#C9A84C 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-10", children: ["a", "b", "c", "d", "e", "f"].map((id, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute rounded-full animate-float",
              style: {
                width: 80 + i * 30,
                height: 80 + i * 30,
                background: "rgba(255,255,255,0.3)",
                top: `${10 + i * 12}%`,
                left: `${5 + i * 15}%`,
                animationDelay: `${i * 0.4}s`
              }
            },
            id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-4xl mx-auto px-4 py-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-text text-4xl md:text-5xl text-white mb-2", children: "الجمال النبوي" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold text-white mb-3", children: "Prophetic Beauty & Wellness" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/80 text-sm md:text-base max-w-xl mx-auto", children: [
                  "The Prophet ﷺ loved cleanliness and beauty.",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-sm text-yellow-200", children: '"إن الله جميل يحب الجمال"' })
                ] })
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
            "data-ocid": `beauty.tab.${t.toLowerCase().replace(/ /g, "-")}`,
            onClick: () => setTab(t),
            className: `whitespace-nowrap px-4 py-2 rounded-xl font-semibold text-sm transition-smooth ${tab === t ? "btn-gold text-white" : "text-gray-600 hover:bg-amber-50"}`,
            children: t
          },
          t
        )) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      tab === "Skincare" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.4 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold mb-6 text-emerald-800", children: "Sunnah Skincare Ingredients" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: SKINCARE.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: i * 0.1, duration: 0.5 },
                className: `glass-card card-3d p-5 bg-gradient-to-br ${item.grad} perspective`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3 text-center", children: item.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-center text-xl mb-1",
                      style: { color: "var(--color-emerald)" },
                      children: item.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-center text-gray-800 mb-3", children: item.english }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 italic mb-3 leading-relaxed", children: item.ref }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 mb-3", children: item.benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-start gap-2 text-xs text-gray-700",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--color-gold)" }, children: "✦" }),
                        " ",
                        b
                      ]
                    },
                    b
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-3",
                      style: { background: "rgba(27,107,58,0.07)" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs font-semibold",
                            style: { color: "var(--color-emerald)" },
                            children: "DIY Recipe"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-600 mt-1", children: item.recipe })
                      ]
                    }
                  )
                ]
              },
              item.english
            )) })
          ]
        },
        "skincare"
      ),
      tab === "Nutrition" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.4 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card p-5 mb-6 text-center",
                style: {
                  background: "linear-gradient(135deg,rgba(201,168,76,0.1),rgba(27,107,58,0.1))"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-lg font-bold",
                      style: { color: "var(--color-emerald)" },
                      children: "Prophetic Diet Principle"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-2xl my-2",
                      style: { color: "var(--color-gold)" },
                      children: "ثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600", children: "Fill 1/3 with food · 1/3 with water · 1/3 with air" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: FOODS.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                transition: { delay: i * 0.08, duration: 0.4 },
                className: "glass-card card-3d p-5 perspective",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl text-center mb-3", children: item.emoji }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-center text-xl mb-1",
                      style: { color: "var(--color-gold)" },
                      children: item.arabic
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-center text-gray-800 mb-2", children: item.english }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 italic mb-3", children: item.ref }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 mb-3", children: item.benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-start gap-2 text-xs text-gray-700",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--color-emerald)" }, children: "✦" }),
                        " ",
                        b
                      ]
                    },
                    b
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-3",
                      style: { background: "rgba(201,168,76,0.07)" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs font-semibold",
                            style: { color: "var(--color-gold)" },
                            children: "Simple Recipe"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-600 mt-1", children: item.recipe })
                      ]
                    }
                  )
                ]
              },
              item.english
            )) })
          ]
        },
        "nutrition"
      ),
      tab === "Miswak Tracker" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 mb-6 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-5xl mb-3", children: "🪥" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "arabic-text text-2xl",
                  style: { color: "var(--color-gold)" },
                  children: "السِّوَاكُ مَطْهَرَةٌ لِلْفَمِ مَرْضَاةٌ لِلرَّبِّ"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-600 mt-2 italic", children: `\\"The Miswak is purifying for the mouth and pleasing to the Lord.\\" — Sunan an-Nasa'i` })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-xl font-bold mb-4",
                style: { color: "var(--color-emerald)" },
                children: "Today's Miswak Log"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-8", children: MISWAK_TIMES.map((mt, i) => {
              const done = checked.has(mt.id);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.button,
                {
                  type: "button",
                  onClick: () => toggle(mt.id),
                  "data-ocid": `beauty.miswak.checkbox.${i + 1}`,
                  whileTap: { scale: 0.97 },
                  className: `w-full glass-card p-4 flex items-center gap-4 text-left transition-smooth ${done ? "border-emerald-400" : ""}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${done ? "bg-emerald-500 shadow-lg" : "border-2 border-gray-300"}`,
                        style: done ? { boxShadow: "0 0 12px rgba(27,107,58,0.5)" } : {},
                        children: done && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.span,
                          {
                            initial: { scale: 0 },
                            animate: { scale: 1 },
                            className: "text-white font-bold text-sm",
                            children: "✓"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-gray-800", children: mt.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "arabic-sm",
                          style: { color: "var(--color-gold)" },
                          children: mt.arabic
                        }
                      )
                    ] }),
                    done && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.span,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        className: "text-emerald-600 text-xl",
                        children: "✨"
                      }
                    )
                  ]
                },
                mt.id
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-4 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-gray-600 mb-2", children: "Today's Progress" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 flex-1 rounded-full bg-gray-200 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "h-full rounded-full",
                    style: {
                      background: "linear-gradient(90deg,#1B6B3A,#C9A84C)"
                    },
                    initial: { width: 0 },
                    animate: {
                      width: `${checked.size / MISWAK_TIMES.length * 100}%`
                    },
                    transition: { duration: 0.5 }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "font-bold text-lg",
                    style: { color: "var(--color-emerald)" },
                    children: [
                      checked.size,
                      "/",
                      MISWAK_TIMES.length
                    ]
                  }
                )
              ] })
            ] })
          ] })
        },
        "miswak"
      ),
      tab === "Halal Check" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "text-xl font-bold mb-2",
                style: { color: "var(--color-emerald)" },
                children: "Halal Ingredients Checker"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-500 mb-6", children: "Enter an ingredient name or E-number to check its status." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    "data-ocid": "beauty.halal.search_input",
                    type: "text",
                    value: ingredient,
                    onChange: (e) => {
                      setIngredient(e.target.value);
                      setResult(null);
                    },
                    onKeyDown: (e) => e.key === "Enter" && checkIngredient(),
                    placeholder: "e.g. gelatin, E471, carmine...",
                    className: "flex-1 rounded-xl px-4 py-3 text-sm border outline-none transition-smooth focus:ring-2",
                    style: {
                      borderColor: "rgba(201,168,76,0.3)",
                      background: "rgba(250,250,248,0.8)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: checkIngredient,
                    "data-ocid": "beauty.halal.check_button",
                    className: "btn-gold px-5 py-3",
                    children: "Check"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: result && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0 },
                  className: "mt-4 rounded-xl p-4 flex items-center gap-4",
                  style: {
                    background: result === "halal" ? "rgba(27,107,58,0.08)" : result === "haram" ? "rgba(220,38,38,0.08)" : "rgba(245,158,11,0.08)",
                    border: `1.5px solid ${result === "halal" ? "#1B6B3A" : result === "haram" ? "#DC2626" : "#F59E0B"}`
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: result === "halal" ? "✅" : result === "haram" ? "❌" : "⚠️" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-bold",
                          style: {
                            color: result === "halal" ? "#1B6B3A" : result === "haram" ? "#DC2626" : "#D97706"
                          },
                          children: result === "halal" ? "Likely Halal" : result === "haram" ? "Haram — Avoid" : "Check Source"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 mt-0.5", children: result === "halal" ? "Not found in known haram list." : result === "haram" ? `"${ingredient}" is generally prohibited in Islam.` : "Source may be animal-derived — verify with halal authority." })
                    ] })
                  ]
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-semibold text-sm mb-3",
                  style: { color: "var(--color-emerald)" },
                  children: "Common Ingredients to Watch"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
                { name: "Gelatin", status: "haram" },
                { name: "Lard", status: "haram" },
                { name: "Carmine / E120", status: "haram" },
                { name: "L-Cysteine / E910", status: "haram" },
                { name: "E471 Emulsifiers", status: "check" },
                { name: "Glycerine", status: "check" },
                { name: "E422", status: "check" },
                { name: "Shellac / E904", status: "check" }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 text-xs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.status === "haram" ? "❌" : "⚠️" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-700", children: item.name })
                  ]
                },
                item.name
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 mt-4 italic", children: "⚠️ Always verify with a certified halal authority for final rulings." })
            ] })
          ] })
        },
        "halal"
      )
    ] }) })
  ] });
}
export {
  ProphethicBeautyPage as default
};
