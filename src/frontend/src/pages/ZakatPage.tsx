import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

// ── Constants ─────────────────────────────────────────────────────────
const GOLD_PRICE_PER_GRAM = 60; // USD
const SILVER_PRICE_PER_GRAM = 0.85; // USD
const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;
const GOLD_NISAB_VALUE = GOLD_NISAB_GRAMS * GOLD_PRICE_PER_GRAM; // $5,248.80
const SILVER_NISAB_VALUE = SILVER_NISAB_GRAMS * SILVER_PRICE_PER_GRAM; // $520.51
const ZAKAT_RATE = 0.025;

// ── Types ─────────────────────────────────────────────────────────────
interface ZakatInputs {
  goldGrams: string;
  silverGrams: string;
  cash: string;
  businessAssets: string;
  investments: string;
}

interface HistoryEntry {
  date: string;
  total: number;
  zakat: number;
  aboveNisab: boolean;
}

const MOCK_HISTORY: HistoryEntry[] = [
  { date: "2026-04-01", total: 12500, zakat: 312.5, aboveNisab: true },
  { date: "2025-04-12", total: 430, zakat: 0, aboveNisab: false },
  { date: "2024-04-20", total: 8900, zakat: 222.5, aboveNisab: true },
];

const STEP_META = [
  {
    step: 1,
    label: "Gold",
    arabic: "الذهب",
    icon: "🥇",
    desc: "Gold you own for one lunar year",
  },
  {
    step: 2,
    label: "Silver",
    arabic: "الفضة",
    icon: "🥈",
    desc: "Silver you own for one lunar year",
  },
  {
    step: 3,
    label: "Cash & Savings",
    arabic: "النقود",
    icon: "💵",
    desc: "Liquid cash, bank accounts, savings",
  },
  {
    step: 4,
    label: "Business & Invest",
    arabic: "الاستثمار",
    icon: "📈",
    desc: "Business assets and investments",
  },
];

const ZAKAT_FACTS = [
  {
    q: "What is Zakat?",
    a: "Zakat is the third pillar of Islam — an obligatory annual charity of 2.5% on qualifying wealth. It purifies your wealth and supports those in need.",
  },
  {
    q: "Who must pay Zakat?",
    a: "Every adult Muslim who has held wealth above the Nisab threshold for one full lunar year (Hawl) must pay Zakat.",
  },
  {
    q: "Where does Zakat go?",
    a: "Zakat must be distributed to eight categories: the poor, the needy, those in debt, travelers in need, new Muslims, those working to collect Zakat, for freeing enslaved people, and for the cause of Allah.",
  },
  {
    q: "What is Nisab?",
    a: "Nisab is the minimum wealth threshold. It equals 87.48g of gold or 612.36g of silver. Scholars recommend using silver Nisab as it benefits more people.",
  },
];

// ── Helper ────────────────────────────────────────────────────────────
function parse(v: string): number {
  const n = Number.parseFloat(v);
  return Number.isNaN(n) || n < 0 ? 0 : n;
}

function fmt(n: number): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// ── Sub-components ────────────────────────────────────────────────────
function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEP_META.map(({ step, label }) => (
        <div key={step} className="flex items-center gap-1">
          <motion.div
            animate={
              current === step
                ? { scale: 1.15, background: "var(--color-gold)" }
                : current > step
                  ? { scale: 1, background: "var(--color-emerald)" }
                  : { scale: 1, background: "rgba(156,163,175,0.3)" }
            }
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
          >
            {current > step ? "✓" : step}
          </motion.div>
          <span
            className="hidden sm:block text-xs font-medium"
            style={{ color: current >= step ? "var(--color-gold)" : "#9ca3af" }}
          >
            {label}
          </span>
          {step < 4 && (
            <div
              className="w-4 sm:w-8 h-px mx-1"
              style={{
                background:
                  current > step
                    ? "var(--color-emerald)"
                    : "rgba(156,163,175,0.3)",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function GoldInput({
  grams,
  onGrams,
  usdValue,
}: { grams: string; onGrams: (v: string) => void; usdValue: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label
          htmlFor="gold-grams"
          className="block text-sm font-semibold mb-2"
          style={{ color: "#374151" }}
        >
          Weight (grams)
        </label>
        <input
          id="gold-grams"
          type="number"
          min="0"
          value={grams}
          onChange={(e) => onGrams(e.target.value)}
          placeholder="e.g. 50"
          className="w-full px-4 py-3 rounded-xl text-base outline-none transition-smooth"
          style={{
            border: "2px solid rgba(201,168,76,0.4)",
            background: "rgba(255,255,255,0.85)",
            color: "#111827",
          }}
          data-ocid="zakat.gold_grams_input"
        />
      </div>
      <div>
        <label
          htmlFor="gold-usd"
          className="block text-sm font-semibold mb-2"
          style={{ color: "#374151" }}
        >
          Value (USD){" "}
          <span className="text-muted-foreground font-normal">
            auto-calculated
          </span>
        </label>
        <div
          className="w-full px-4 py-3 rounded-xl text-base font-semibold"
          style={{
            border: "2px solid rgba(27,107,58,0.3)",
            background: "rgba(27,107,58,0.06)",
            color: "var(--color-emerald)",
          }}
        >
          ${fmt(usdValue)}
        </div>
      </div>
    </div>
  );
}

function CurrencyInput({
  label,
  value,
  onChange,
  ocid,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  ocid: string;
}) {
  const inputId = ocid.replace(/\./g, "-");
  return (
    <div>
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold mb-2"
        style={{ color: "#374151" }}
      >
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">
          $
        </span>
        <input
          id={inputId}
          type="number"
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
          className="w-full pl-8 pr-4 py-3 rounded-xl text-base outline-none transition-smooth"
          style={{
            border: "2px solid rgba(201,168,76,0.4)",
            background: "rgba(255,255,255,0.85)",
            color: "#111827",
          }}
          data-ocid={ocid}
        />
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────
export default function ZakatPage() {
  const [step, setStep] = useState(1);
  const [inputs, setInputs] = useState<ZakatInputs>({
    goldGrams: "",
    silverGrams: "",
    cash: "",
    businessAssets: "",
    investments: "",
  });
  const [saved, setSaved] = useState(false);

  const set = (k: keyof ZakatInputs) => (v: string) =>
    setInputs((prev) => ({ ...prev, [k]: v }));

  const goldValue = parse(inputs.goldGrams) * GOLD_PRICE_PER_GRAM;
  const silverValue = parse(inputs.silverGrams) * SILVER_PRICE_PER_GRAM;
  const cashValue = parse(inputs.cash);
  const businessValue = parse(inputs.businessAssets);
  const investValue = parse(inputs.investments);
  const totalWealth =
    goldValue + silverValue + cashValue + businessValue + investValue;
  const aboveNisab = totalWealth >= SILVER_NISAB_VALUE;
  const zakatDue = aboveNisab ? totalWealth * ZAKAT_RATE : 0;

  const breakdown = useMemo(
    () => [
      { label: "Gold", value: goldValue, zakat: goldValue * ZAKAT_RATE },
      { label: "Silver", value: silverValue, zakat: silverValue * ZAKAT_RATE },
      {
        label: "Cash & Savings",
        value: cashValue,
        zakat: cashValue * ZAKAT_RATE,
      },
      {
        label: "Business Assets",
        value: businessValue,
        zakat: businessValue * ZAKAT_RATE,
      },
      {
        label: "Investments",
        value: investValue,
        zakat: investValue * ZAKAT_RATE,
      },
    ],
    [goldValue, silverValue, cashValue, businessValue, investValue],
  );

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const stepContent: Record<number, React.ReactNode> = {
    1: (
      <div className="flex flex-col gap-4">
        <p className="text-muted-foreground text-sm">
          Enter the weight of gold you have owned for one full lunar year.
        </p>
        <p className="text-xs" style={{ color: "var(--color-gold)" }}>
          Current price: ${GOLD_PRICE_PER_GRAM}/gram
        </p>
        <GoldInput
          grams={inputs.goldGrams}
          onGrams={set("goldGrams")}
          usdValue={goldValue}
        />
      </div>
    ),
    2: (
      <div className="flex flex-col gap-4">
        <p className="text-muted-foreground text-sm">
          Enter the weight of silver you have owned for one full lunar year.
        </p>
        <p className="text-xs" style={{ color: "var(--color-gold)" }}>
          Current price: ${SILVER_PRICE_PER_GRAM}/gram
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="silver-grams"
              className="block text-sm font-semibold mb-2"
              style={{ color: "#374151" }}
            >
              Weight (grams)
            </label>
            <input
              id="silver-grams"
              type="number"
              min="0"
              value={inputs.silverGrams}
              onChange={(e) => set("silverGrams")(e.target.value)}
              placeholder="e.g. 200"
              className="w-full px-4 py-3 rounded-xl text-base outline-none transition-smooth"
              style={{
                border: "2px solid rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.85)",
                color: "#111827",
              }}
              data-ocid="zakat.silver_grams_input"
            />
          </div>
          <div>
            <label
              htmlFor="silver-usd"
              className="block text-sm font-semibold mb-2"
              style={{ color: "#374151" }}
            >
              Value (USD)
            </label>
            <div
              className="w-full px-4 py-3 rounded-xl text-base font-semibold"
              style={{
                border: "2px solid rgba(27,107,58,0.3)",
                background: "rgba(27,107,58,0.06)",
                color: "var(--color-emerald)",
              }}
            >
              ${fmt(silverValue)}
            </div>
          </div>
        </div>
      </div>
    ),
    3: (
      <div className="flex flex-col gap-4">
        <p className="text-muted-foreground text-sm">
          Include all liquid cash: bank accounts, savings, cash on hand,
          receivables.
        </p>
        <CurrencyInput
          label="Total Liquid Cash & Savings (USD)"
          value={inputs.cash}
          onChange={set("cash")}
          ocid="zakat.cash_input"
        />
      </div>
    ),
    4: (
      <div className="flex flex-col gap-4">
        <p className="text-muted-foreground text-sm">
          Include business inventory, equipment value, and stock investments at
          market value.
        </p>
        <CurrencyInput
          label="Business Assets (USD)"
          value={inputs.businessAssets}
          onChange={set("businessAssets")}
          ocid="zakat.business_input"
        />
        <CurrencyInput
          label="Investments / Stocks (USD)"
          value={inputs.investments}
          onChange={set("investments")}
          ocid="zakat.investments_input"
        />
      </div>
    ),
  };

  return (
    <div
      className="min-h-screen pb-16"
      style={{ background: "var(--color-pearl)" }}
    >
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-20 right-0 w-96 h-96 rounded-full opacity-20 animate-float"
          style={{
            background:
              "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-20 -left-20 w-72 h-72 rounded-full opacity-15 animate-float-slow"
          style={{
            background:
              "radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)",
            animationDelay: "3s",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
          data-ocid="zakat.page"
        >
          <p
            className="arabic-text text-4xl mb-2"
            style={{ color: "var(--color-emerald)" }}
          >
            حاسبة الزكاة
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gold-gradient mb-3">
            Zakat Calculator
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Zakat is 2.5% of wealth held for one lunar year above the Nisab
            threshold. It is the third pillar of Islam and an obligation on
            every eligible Muslim.
          </p>
          <div className="divider-gold mt-4" />
        </motion.div>

        {/* ── Nisab Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {[
            {
              metal: "Gold Nisab",
              arabic: "نصاب الذهب",
              icon: "🥇",
              grams: GOLD_NISAB_GRAMS,
              value: GOLD_NISAB_VALUE,
              color: "var(--color-gold)",
              bg: "rgba(201,168,76,0.1)",
              border: "rgba(201,168,76,0.35)",
            },
            {
              metal: "Silver Nisab",
              arabic: "نصاب الفضة",
              icon: "🥈",
              grams: SILVER_NISAB_GRAMS,
              value: SILVER_NISAB_VALUE,
              color: "var(--color-emerald)",
              bg: "rgba(27,107,58,0.1)",
              border: "rgba(27,107,58,0.35)",
            },
          ].map(({ metal, arabic, icon, grams, value, color, bg, border }) => (
            <motion.div
              key={metal}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-card animate-float p-5 text-center perspective card-3d"
              style={{ border: `1.5px solid ${border}`, background: bg }}
              data-ocid={`zakat.nisab_${metal.split(" ")[0].toLowerCase()}_card`}
            >
              <div className="text-4xl mb-2">{icon}</div>
              <p className="arabic-sm mb-1" style={{ color }}>
                {arabic}
              </p>
              <h3 className="font-bold text-lg" style={{ color }}>
                {metal}
              </h3>
              <p className="text-sm text-muted-foreground">{grams}g</p>
              <p className="text-2xl font-black mt-2" style={{ color }}>
                ${fmt(value)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Recommended threshold (scholars use silver)
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── Step Form ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 sm:p-8 mb-8"
          data-ocid="zakat.form"
        >
          <StepIndicator current={step} />

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
            >
              {/* Step header */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                  style={{
                    background: "rgba(201,168,76,0.15)",
                    border: "1.5px solid rgba(201,168,76,0.4)",
                  }}
                >
                  {STEP_META[step - 1].icon}
                </div>
                <div>
                  <h2
                    className="text-2xl font-bold"
                    style={{ color: "#111827" }}
                  >
                    Step {step}: {STEP_META[step - 1].label}
                  </h2>
                  <p
                    className="arabic-sm"
                    style={{ color: "var(--color-gold)" }}
                  >
                    {STEP_META[step - 1].arabic}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {STEP_META[step - 1].desc}
                  </p>
                </div>
              </div>

              {stepContent[step]}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-outline-gold"
                data-ocid="zakat.back_button"
              >
                ← Back
              </button>
            ) : (
              <div />
            )}
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="btn-gold"
                data-ocid="zakat.next_button"
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-emerald"
                data-ocid="zakat.recalculate_button"
              >
                ↺ Recalculate
              </button>
            )}
          </div>
        </motion.div>

        {/* ── Results ── */}
        <AnimatePresence>
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.5 }}
              className="glass-card-strong p-6 sm:p-8 mb-8 animate-glow-pulse"
              data-ocid="zakat.results"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold" style={{ color: "#111827" }}>
                  Calculation Results
                </h2>
                <span
                  className="arabic-sm"
                  style={{ color: "var(--color-gold)" }}
                >
                  نتائج الحساب
                </span>
              </div>

              {/* Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.3)",
                  }}
                >
                  <p className="text-xs text-muted-foreground mb-1">
                    Total Zakatable Wealth
                  </p>
                  <p
                    className="text-2xl font-black"
                    style={{ color: "var(--color-gold)" }}
                  >
                    ${fmt(totalWealth)}
                  </p>
                </div>
                <div
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: "rgba(135,206,235,0.15)",
                    border: "1px solid rgba(135,206,235,0.4)",
                  }}
                >
                  <p className="text-xs text-muted-foreground mb-1">
                    Nisab Threshold (Silver)
                  </p>
                  <p
                    className="text-2xl font-black"
                    style={{ color: "#0284c7" }}
                  >
                    ${fmt(SILVER_NISAB_VALUE)}
                  </p>
                </div>
                <div
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: aboveNisab
                      ? "rgba(201,168,76,0.15)"
                      : "rgba(27,107,58,0.1)",
                    border: `1px solid ${aboveNisab ? "rgba(201,168,76,0.4)" : "rgba(27,107,58,0.3)"}`,
                  }}
                >
                  <p className="text-xs text-muted-foreground mb-1">
                    {aboveNisab ? "Zakat Due" : "Status"}
                  </p>
                  {aboveNisab ? (
                    <p
                      className="text-2xl font-black"
                      style={{ color: "var(--color-gold)" }}
                    >
                      ${fmt(zakatDue)}
                    </p>
                  ) : (
                    <p
                      className="text-lg font-bold"
                      style={{ color: "var(--color-emerald)" }}
                    >
                      Not due yet ✓
                    </p>
                  )}
                </div>
              </div>

              {!aboveNisab && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl p-4 mb-6 text-center"
                  style={{
                    background: "rgba(27,107,58,0.1)",
                    border: "1px solid rgba(27,107,58,0.3)",
                  }}
                >
                  <p
                    className="font-semibold"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    ✓ Zakat not due yet — your wealth is below the Nisab
                    threshold.
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Continue saving and may Allah bless your wealth with
                    Barakah.
                  </p>
                </motion.div>
              )}

              {aboveNisab && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl p-4 mb-6 text-center animate-glow-pulse"
                  style={{
                    background: "rgba(201,168,76,0.12)",
                    border: "2px solid rgba(201,168,76,0.5)",
                  }}
                >
                  <p className="text-sm text-muted-foreground">
                    Total Zakat Due (2.5%)
                  </p>
                  <p
                    className="text-5xl font-black mt-1"
                    style={{ color: "var(--color-gold)" }}
                  >
                    ${fmt(zakatDue)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    May Allah accept your Zakat and multiply your blessings.
                  </p>
                </motion.div>
              )}

              {/* Breakdown table */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(201,168,76,0.25)" }}
              >
                <div
                  className="px-4 py-3"
                  style={{ background: "rgba(201,168,76,0.15)" }}
                >
                  <p className="font-bold text-sm" style={{ color: "#374151" }}>
                    Breakdown by Category
                  </p>
                </div>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "rgba(201,168,76,0.06)" }}>
                      <th
                        className="text-left px-4 py-2 font-semibold"
                        style={{ color: "#6b7280" }}
                      >
                        Category
                      </th>
                      <th
                        className="text-right px-4 py-2 font-semibold"
                        style={{ color: "#6b7280" }}
                      >
                        Value
                      </th>
                      <th
                        className="text-right px-4 py-2 font-semibold"
                        style={{ color: "#6b7280" }}
                      >
                        Zakat (2.5%)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {breakdown.map(({ label, value, zakat }, i) => (
                      <tr
                        key={label}
                        style={{
                          background:
                            i % 2 === 0
                              ? "transparent"
                              : "rgba(201,168,76,0.03)",
                          borderTop: "1px solid rgba(201,168,76,0.12)",
                        }}
                      >
                        <td
                          className="px-4 py-2.5"
                          style={{ color: "#374151" }}
                        >
                          {label}
                        </td>
                        <td
                          className="text-right px-4 py-2.5 font-medium"
                          style={{ color: "#111827" }}
                        >
                          ${fmt(value)}
                        </td>
                        <td
                          className="text-right px-4 py-2.5 font-semibold"
                          style={{
                            color:
                              aboveNisab && zakat > 0
                                ? "var(--color-gold)"
                                : "#9ca3af",
                          }}
                        >
                          {aboveNisab ? `$${fmt(zakat)}` : "—"}
                        </td>
                      </tr>
                    ))}
                    <tr
                      style={{
                        background: "rgba(201,168,76,0.1)",
                        borderTop: "2px solid rgba(201,168,76,0.3)",
                      }}
                    >
                      <td
                        className="px-4 py-2.5 font-bold"
                        style={{ color: "#111827" }}
                      >
                        Total
                      </td>
                      <td
                        className="text-right px-4 py-2.5 font-bold"
                        style={{ color: "#111827" }}
                      >
                        ${fmt(totalWealth)}
                      </td>
                      <td
                        className="text-right px-4 py-2.5 font-bold"
                        style={{ color: "var(--color-gold)" }}
                      >
                        ${fmt(zakatDue)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex justify-center mt-6">
                <motion.button
                  type="button"
                  onClick={handleSave}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-gold px-8 py-3 text-base"
                  disabled={saved}
                  data-ocid="zakat.save_button"
                >
                  {saved ? "✓ Saved!" : "💾 Save Calculation"}
                </motion.button>
              </div>

              <AnimatePresence>
                {saved && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 text-center text-sm font-medium"
                    style={{ color: "var(--color-emerald)" }}
                    data-ocid="zakat.success_state"
                  >
                    ✓ Calculation saved successfully! May Allah bless your
                    wealth.
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Educational Section ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 sm:p-8 mb-8"
          data-ocid="zakat.education"
        >
          <div className="text-center mb-8">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: "#111827" }}
            >
              About Zakat
            </h2>
            <p
              className="arabic-text text-2xl"
              style={{ color: "var(--color-gold)" }}
            >
              وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              "Establish prayer and give Zakat" — Quran 2:43
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ZAKAT_FACTS.map(({ q, a }, i) => (
              <motion.div
                key={q}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.1 }}
                className="rounded-xl p-4"
                style={{
                  background: "rgba(201,168,76,0.08)",
                  border: "1px solid rgba(201,168,76,0.2)",
                }}
              >
                <h4
                  className="font-bold text-sm mb-2"
                  style={{ color: "var(--color-gold)" }}
                >
                  ❓ {q}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {a}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Calculation History ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
          data-ocid="zakat.history"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold" style={{ color: "#111827" }}>
              Calculation History
            </h2>
            <span className="arabic-sm" style={{ color: "var(--color-gold)" }}>
              السجل
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {MOCK_HISTORY.map((h, i) => (
              <motion.div
                key={h.date}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + i * 0.1 }}
                className="flex items-center justify-between rounded-xl px-4 py-3 transition-smooth"
                style={{
                  background: h.aboveNisab
                    ? "rgba(201,168,76,0.09)"
                    : "rgba(27,107,58,0.07)",
                  border: `1px solid ${h.aboveNisab ? "rgba(201,168,76,0.25)" : "rgba(27,107,58,0.2)"}`,
                }}
                data-ocid={`zakat.history.item.${i + 1}`}
              >
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#374151" }}
                  >
                    {new Date(h.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Total wealth: ${fmt(h.total)}
                  </p>
                </div>
                <div className="text-right">
                  {h.aboveNisab ? (
                    <p
                      className="font-bold text-lg"
                      style={{ color: "var(--color-gold)" }}
                    >
                      ${fmt(h.zakat)}
                    </p>
                  ) : (
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "var(--color-emerald)" }}
                    >
                      Not due
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">Zakat amount</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
