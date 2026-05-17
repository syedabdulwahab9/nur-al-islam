import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const TABS = [
  "Skincare",
  "Nutrition",
  "Miswak Tracker",
  "Halal Check",
] as const;
type Tab = (typeof TABS)[number];

const SKINCARE = [
  {
    arabic: "حبة البركة",
    english: "Black Seed Oil",
    emoji: "🌿",
    ref: '"Use the Black Seed, for it contains a cure for every disease except death." — Sahih al-Bukhari',
    benefits: [
      "Antioxidant & anti-inflammatory",
      "Boosts skin radiance",
      "Antimicrobial properties",
    ],
    recipe:
      "Mix 2 drops in your moisturiser or apply directly to blemishes overnight.",
    grad: "from-amber-50 to-yellow-100",
  },
  {
    arabic: "العسل",
    english: "Raw Honey",
    emoji: "🍯",
    ref: '"There comes forth from their bellies a drink of varying colours wherein is healing for people." — Quran 16:69',
    benefits: [
      "Natural antibacterial wound healer",
      "Deep moisture retention",
      "Brightens & smooths skin",
    ],
    recipe:
      "Apply pure raw honey as a face mask for 15 min then rinse with warm water.",
    grad: "from-yellow-50 to-amber-100",
  },
  {
    arabic: "زيت الزيتون",
    english: "Olive Oil",
    emoji: "🫒",
    ref: '"...lit from a blessed tree — an olive..." — Quran 24:35',
    benefits: [
      "Rich in Vitamin E & polyphenols",
      "Deeply nourishes dry skin",
      "Natural makeup remover",
    ],
    recipe:
      "Blend 1 tsp olive oil + 1 tsp honey + pinch of turmeric as a DIY face glow mask.",
    grad: "from-green-50 to-lime-100",
  },
  {
    arabic: "السدر",
    english: "Sidr Leaf",
    emoji: "🌱",
    ref: '"The Prophet ﷺ used Sidr leaves for washing." — Sunan Abu Dawud',
    benefits: [
      "Natural cleanser & toner",
      "Soothes scalp & dandruff",
      "Rich in flavonoids",
    ],
    recipe:
      "Grind dried Sidr leaves into powder, mix with water into a paste — use as a natural shampoo.",
    grad: "from-emerald-50 to-teal-100",
  },
  {
    arabic: "ماء الورد",
    english: "Rose Water",
    emoji: "🌹",
    ref: '"The Prophet ﷺ loved beautiful fragrances." — Sahih Muslim',
    benefits: [
      "Balances skin pH & reduces redness",
      "Natural toner & refresher",
      "Calms irritated skin",
    ],
    recipe:
      "Spray chilled rose water on face after wudu for an instant refreshing glow boost.",
    grad: "from-rose-50 to-pink-100",
  },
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
      "Strengthens bones",
    ],
    recipe:
      "Date energy balls: blend 10 dates + oats + almond butter, roll in coconut.",
  },
  {
    arabic: "العسل",
    english: "Honey",
    emoji: "🍯",
    ref: 'Quran 16:69 — "wherein is healing for people".',
    benefits: [
      "Natural immunity booster",
      "Soothes sore throat",
      "Antifungal & probiotic",
    ],
    recipe: "Morning tonic: warm water + 1 tbsp raw honey + squeeze of lemon.",
  },
  {
    arabic: "زيت الزيتون",
    english: "Olive Oil",
    emoji: "🫒",
    ref: "Quran 24:35 — blessed olive tree.",
    benefits: [
      "Heart-healthy monounsaturated fats",
      "Reduces inflammation",
      "Rich in antioxidants",
    ],
    recipe: "Drizzle over warm bread with za'atar for a Prophetic breakfast.",
  },
  {
    arabic: "حبة البركة",
    english: "Black Seed",
    emoji: "🌿",
    ref: "Sahih al-Bukhari — cure for every disease.",
    benefits: [
      "Boosts immunity",
      "Anti-tumour properties studied",
      "Aids digestion",
    ],
    recipe: "Add ½ tsp ground black seed to honey — take every morning.",
  },
  {
    arabic: "الرمان",
    english: "Pomegranate",
    emoji: "🍎",
    ref: 'Quran 55:68 — "fruit and palm trees and pomegranates".',
    benefits: [
      "Highest antioxidant of any fruit",
      "Fights inflammation",
      "Supports heart health",
    ],
    recipe: "Fresh pomegranate juice with mint — a Prophetic summer drink.",
  },
  {
    arabic: "الشعير",
    english: "Barley",
    emoji: "🌾",
    ref: '"Talbina relieves sadness." — Sahih al-Bukhari',
    benefits: [
      "Lowers cholesterol",
      "Slow-release energy",
      "Gut microbiome support",
    ],
    recipe:
      "Talbina: simmer 2 tbsp barley flour in milk 10 min + drizzle honey.",
  },
  {
    arabic: "التين",
    english: "Figs",
    emoji: "🫐",
    ref: 'Quran 95:1 — "By the fig and the olive!".',
    benefits: [
      "High in calcium & iron",
      "Aids digestion & constipation",
      "Natural energy sweet",
    ],
    recipe:
      "Slice fresh figs over Greek yoghurt with walnuts and a drizzle of honey.",
  },
];

const MISWAK_TIMES = [
  { id: "before-prayer", label: "Before each prayer", arabic: "قبل الصلاة" },
  { id: "before-sleep", label: "Before sleeping", arabic: "قبل النوم" },
  { id: "after-eating", label: "After eating", arabic: "بعد الطعام" },
  { id: "upon-waking", label: "Upon waking (Fajr)", arabic: "عند الاستيقاظ" },
];

const HARAM_INGREDIENTS = new Set([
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
  "beer",
]);
const CHECK_SOURCE = new Set([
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
  "diglycerides",
]);

function classifyIngredient(raw: string): "halal" | "check" | "haram" {
  const val = raw.toLowerCase().trim();
  for (const h of Array.from(HARAM_INGREDIENTS))
    if (val.includes(h)) return "haram";
  for (const c of Array.from(CHECK_SOURCE)) if (val.includes(c)) return "check";
  return "halal";
}

export default function ProphethicBeautyPage() {
  const [tab, setTab] = useState<Tab>("Skincare");
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [ingredient, setIngredient] = useState("");
  const [result, setResult] = useState<"halal" | "check" | "haram" | null>(
    null,
  );

  const toggle = (id: string) =>
    setChecked((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const checkIngredient = () => {
    if (!ingredient.trim()) return;
    setResult(classifyIngredient(ingredient));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--color-pearl)" }}>
      {/* Header */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#1B6B3A 0%,#2d8f50 50%,#C9A84C 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-10">
          {["a", "b", "c", "d", "e", "f"].map((id, i) => (
            <div
              key={id}
              className="absolute rounded-full animate-float"
              style={{
                width: 80 + i * 30,
                height: 80 + i * 30,
                background: "rgba(255,255,255,0.3)",
                top: `${10 + i * 12}%`,
                left: `${5 + i * 15}%`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="arabic-text text-4xl md:text-5xl text-white mb-2">
              الجمال النبوي
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Prophetic Beauty & Wellness
            </h1>
            <p className="text-white/80 text-sm md:text-base max-w-xl mx-auto">
              The Prophet ﷺ loved cleanliness and beauty.{" "}
              <span className="arabic-sm text-yellow-200">
                "إن الله جميل يحب الجمال"
              </span>
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="sticky top-0 z-20 bg-white/90 backdrop-blur-lg border-b"
        style={{ borderColor: "rgba(201,168,76,0.2)" }}
      >
        <div className="max-w-4xl mx-auto px-4 flex gap-1 overflow-x-auto py-2">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              data-ocid={`beauty.tab.${t.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setTab(t)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl font-semibold text-sm transition-smooth ${
                tab === t
                  ? "btn-gold text-white"
                  : "text-gray-600 hover:bg-amber-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Tab 1 — Skincare */}
          {tab === "Skincare" && (
            <motion.div
              key="skincare"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-xl font-bold mb-6 text-emerald-800">
                Sunnah Skincare Ingredients
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {SKINCARE.map((item, i) => (
                  <motion.div
                    key={item.english}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className={`glass-card card-3d p-5 bg-gradient-to-br ${item.grad} perspective`}
                  >
                    <div className="text-4xl mb-3 text-center">
                      {item.emoji}
                    </div>
                    <p
                      className="arabic-text text-center text-xl mb-1"
                      style={{ color: "var(--color-emerald)" }}
                    >
                      {item.arabic}
                    </p>
                    <h3 className="font-bold text-center text-gray-800 mb-3">
                      {item.english}
                    </h3>
                    <div className="divider-gold" />
                    <p className="text-xs text-amber-700 italic mb-3 leading-relaxed">
                      {item.ref}
                    </p>
                    <ul className="space-y-1 mb-3">
                      {item.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-gray-700"
                        >
                          <span style={{ color: "var(--color-gold)" }}>✦</span>{" "}
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div
                      className="rounded-xl p-3"
                      style={{ background: "rgba(27,107,58,0.07)" }}
                    >
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "var(--color-emerald)" }}
                      >
                        DIY Recipe
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {item.recipe}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tab 2 — Nutrition */}
          {tab === "Nutrition" && (
            <motion.div
              key="nutrition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="glass-card p-5 mb-6 text-center"
                style={{
                  background:
                    "linear-gradient(135deg,rgba(201,168,76,0.1),rgba(27,107,58,0.1))",
                }}
              >
                <p
                  className="text-lg font-bold"
                  style={{ color: "var(--color-emerald)" }}
                >
                  Prophetic Diet Principle
                </p>
                <p
                  className="arabic-text text-2xl my-2"
                  style={{ color: "var(--color-gold)" }}
                >
                  ثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ
                </p>
                <p className="text-sm text-gray-600">
                  Fill 1/3 with food · 1/3 with water · 1/3 with air
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {FOODS.map((item, i) => (
                  <motion.div
                    key={item.english}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="glass-card card-3d p-5 perspective"
                  >
                    <div className="text-4xl text-center mb-3">
                      {item.emoji}
                    </div>
                    <p
                      className="arabic-text text-center text-xl mb-1"
                      style={{ color: "var(--color-gold)" }}
                    >
                      {item.arabic}
                    </p>
                    <h3 className="font-bold text-center text-gray-800 mb-2">
                      {item.english}
                    </h3>
                    <p className="text-xs text-amber-700 italic mb-3">
                      {item.ref}
                    </p>
                    <ul className="space-y-1 mb-3">
                      {item.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-gray-700"
                        >
                          <span style={{ color: "var(--color-emerald)" }}>
                            ✦
                          </span>{" "}
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div
                      className="rounded-xl p-3"
                      style={{ background: "rgba(201,168,76,0.07)" }}
                    >
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "var(--color-gold)" }}
                      >
                        Simple Recipe
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {item.recipe}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tab 3 — Miswak Tracker */}
          {tab === "Miswak Tracker" && (
            <motion.div
              key="miswak"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <div className="max-w-lg mx-auto">
                <div className="glass-card p-6 mb-6 text-center">
                  <p className="text-5xl mb-3">🪥</p>
                  <p
                    className="arabic-text text-2xl"
                    style={{ color: "var(--color-gold)" }}
                  >
                    السِّوَاكُ مَطْهَرَةٌ لِلْفَمِ مَرْضَاةٌ لِلرَّبِّ
                  </p>
                  <p className="text-sm text-gray-600 mt-2 italic">
                    \"The Miswak is purifying for the mouth and pleasing to the
                    Lord.\" — Sunan an-Nasa'i
                  </p>
                </div>

                <h2
                  className="text-xl font-bold mb-4"
                  style={{ color: "var(--color-emerald)" }}
                >
                  Today's Miswak Log
                </h2>
                <div className="space-y-3 mb-8">
                  {MISWAK_TIMES.map((mt, i) => {
                    const done = checked.has(mt.id);
                    return (
                      <motion.button
                        key={mt.id}
                        type="button"
                        onClick={() => toggle(mt.id)}
                        data-ocid={`beauty.miswak.checkbox.${i + 1}`}
                        whileTap={{ scale: 0.97 }}
                        className={`w-full glass-card p-4 flex items-center gap-4 text-left transition-smooth ${
                          done ? "border-emerald-400" : ""
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-smooth ${
                            done
                              ? "bg-emerald-500 shadow-lg"
                              : "border-2 border-gray-300"
                          }`}
                          style={
                            done
                              ? { boxShadow: "0 0 12px rgba(27,107,58,0.5)" }
                              : {}
                          }
                        >
                          {done && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="text-white font-bold text-sm"
                            >
                              ✓
                            </motion.span>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">
                            {mt.label}
                          </p>
                          <p
                            className="arabic-sm"
                            style={{ color: "var(--color-gold)" }}
                          >
                            {mt.arabic}
                          </p>
                        </div>
                        {done && (
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-emerald-600 text-xl"
                          >
                            ✨
                          </motion.span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="glass-card p-4 text-center">
                  <p className="text-sm font-semibold text-gray-600 mb-2">
                    Today's Progress
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="h-3 flex-1 rounded-full bg-gray-200 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: "linear-gradient(90deg,#1B6B3A,#C9A84C)",
                        }}
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(checked.size / MISWAK_TIMES.length) * 100}%`,
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <span
                      className="font-bold text-lg"
                      style={{ color: "var(--color-emerald)" }}
                    >
                      {checked.size}/{MISWAK_TIMES.length}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Tab 4 — Halal Checker */}
          {tab === "Halal Check" && (
            <motion.div
              key="halal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <div className="max-w-lg mx-auto">
                <h2
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--color-emerald)" }}
                >
                  Halal Ingredients Checker
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  Enter an ingredient name or E-number to check its status.
                </p>

                <div className="glass-card p-5 mb-5">
                  <div className="flex gap-3">
                    <input
                      data-ocid="beauty.halal.search_input"
                      type="text"
                      value={ingredient}
                      onChange={(e) => {
                        setIngredient(e.target.value);
                        setResult(null);
                      }}
                      onKeyDown={(e) => e.key === "Enter" && checkIngredient()}
                      placeholder="e.g. gelatin, E471, carmine..."
                      className="flex-1 rounded-xl px-4 py-3 text-sm border outline-none transition-smooth focus:ring-2"
                      style={{
                        borderColor: "rgba(201,168,76,0.3)",
                        background: "rgba(250,250,248,0.8)",
                      }}
                    />
                    <button
                      type="button"
                      onClick={checkIngredient}
                      data-ocid="beauty.halal.check_button"
                      className="btn-gold px-5 py-3"
                    >
                      Check
                    </button>
                  </div>

                  <AnimatePresence>
                    {result && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 rounded-xl p-4 flex items-center gap-4"
                        style={{
                          background:
                            result === "halal"
                              ? "rgba(27,107,58,0.08)"
                              : result === "haram"
                                ? "rgba(220,38,38,0.08)"
                                : "rgba(245,158,11,0.08)",
                          border: `1.5px solid ${result === "halal" ? "#1B6B3A" : result === "haram" ? "#DC2626" : "#F59E0B"}`,
                        }}
                      >
                        <span className="text-3xl">
                          {result === "halal"
                            ? "✅"
                            : result === "haram"
                              ? "❌"
                              : "⚠️"}
                        </span>
                        <div>
                          <p
                            className="font-bold"
                            style={{
                              color:
                                result === "halal"
                                  ? "#1B6B3A"
                                  : result === "haram"
                                    ? "#DC2626"
                                    : "#D97706",
                            }}
                          >
                            {result === "halal"
                              ? "Likely Halal"
                              : result === "haram"
                                ? "Haram — Avoid"
                                : "Check Source"}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {result === "halal"
                              ? "Not found in known haram list."
                              : result === "haram"
                                ? `"${ingredient}" is generally prohibited in Islam.`
                                : "Source may be animal-derived — verify with halal authority."}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="glass-card p-5">
                  <p
                    className="font-semibold text-sm mb-3"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    Common Ingredients to Watch
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { name: "Gelatin", status: "haram" },
                      { name: "Lard", status: "haram" },
                      { name: "Carmine / E120", status: "haram" },
                      { name: "L-Cysteine / E910", status: "haram" },
                      { name: "E471 Emulsifiers", status: "check" },
                      { name: "Glycerine", status: "check" },
                      { name: "E422", status: "check" },
                      { name: "Shellac / E904", status: "check" },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span>{item.status === "haram" ? "❌" : "⚠️"}</span>
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-amber-700 mt-4 italic">
                    ⚠️ Always verify with a certified halal authority for final
                    rulings.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
