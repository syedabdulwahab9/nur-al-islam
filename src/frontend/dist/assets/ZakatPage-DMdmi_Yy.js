import { r as reactExports, j as jsxRuntimeExports } from "./index-D9xzzaT0.js";
import { m as motion } from "./proxy-C8SyhbRr.js";
import { A as AnimatePresence } from "./index-BReF-jL_.js";
const GOLD_PRICE_PER_GRAM = 60;
const SILVER_PRICE_PER_GRAM = 0.85;
const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;
const GOLD_NISAB_VALUE = GOLD_NISAB_GRAMS * GOLD_PRICE_PER_GRAM;
const SILVER_NISAB_VALUE = SILVER_NISAB_GRAMS * SILVER_PRICE_PER_GRAM;
const ZAKAT_RATE = 0.025;
const MOCK_HISTORY = [
  { date: "2026-04-01", total: 12500, zakat: 312.5, aboveNisab: true },
  { date: "2025-04-12", total: 430, zakat: 0, aboveNisab: false },
  { date: "2024-04-20", total: 8900, zakat: 222.5, aboveNisab: true }
];
const STEP_META = [
  {
    step: 1,
    label: "Gold",
    arabic: "الذهب",
    icon: "🥇",
    desc: "Gold you own for one lunar year"
  },
  {
    step: 2,
    label: "Silver",
    arabic: "الفضة",
    icon: "🥈",
    desc: "Silver you own for one lunar year"
  },
  {
    step: 3,
    label: "Cash & Savings",
    arabic: "النقود",
    icon: "💵",
    desc: "Liquid cash, bank accounts, savings"
  },
  {
    step: 4,
    label: "Business & Invest",
    arabic: "الاستثمار",
    icon: "📈",
    desc: "Business assets and investments"
  }
];
const ZAKAT_FACTS = [
  {
    q: "What is Zakat?",
    a: "Zakat is the third pillar of Islam — an obligatory annual charity of 2.5% on qualifying wealth. It purifies your wealth and supports those in need."
  },
  {
    q: "Who must pay Zakat?",
    a: "Every adult Muslim who has held wealth above the Nisab threshold for one full lunar year (Hawl) must pay Zakat."
  },
  {
    q: "Where does Zakat go?",
    a: "Zakat must be distributed to eight categories: the poor, the needy, those in debt, travelers in need, new Muslims, those working to collect Zakat, for freeing enslaved people, and for the cause of Allah."
  },
  {
    q: "What is Nisab?",
    a: "Nisab is the minimum wealth threshold. It equals 87.48g of gold or 612.36g of silver. Scholars recommend using silver Nisab as it benefits more people."
  }
];
function parse(v) {
  const n = Number.parseFloat(v);
  return Number.isNaN(n) || n < 0 ? 0 : n;
}
function fmt(n) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
function StepIndicator({ current }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-2 mb-8", children: STEP_META.map(({ step, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        animate: current === step ? { scale: 1.15, background: "var(--color-gold)" } : current > step ? { scale: 1, background: "var(--color-emerald)" } : { scale: 1, background: "rgba(156,163,175,0.3)" },
        className: "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white",
        children: current > step ? "✓" : step
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "hidden sm:block text-xs font-medium",
        style: { color: current >= step ? "var(--color-gold)" : "#9ca3af" },
        children: label
      }
    ),
    step < 4 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-4 sm:w-8 h-px mx-1",
        style: {
          background: current > step ? "var(--color-emerald)" : "rgba(156,163,175,0.3)"
        }
      }
    )
  ] }, step)) });
}
function GoldInput({
  grams,
  onGrams,
  usdValue
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "gold-grams",
          className: "block text-sm font-semibold mb-2",
          style: { color: "#374151" },
          children: "Weight (grams)"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: "gold-grams",
          type: "number",
          min: "0",
          value: grams,
          onChange: (e) => onGrams(e.target.value),
          placeholder: "e.g. 50",
          className: "w-full px-4 py-3 rounded-xl text-base outline-none transition-smooth",
          style: {
            border: "2px solid rgba(201,168,76,0.4)",
            background: "rgba(255,255,255,0.85)",
            color: "#111827"
          },
          "data-ocid": "zakat.gold_grams_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "gold-usd",
          className: "block text-sm font-semibold mb-2",
          style: { color: "#374151" },
          children: [
            "Value (USD)",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "auto-calculated" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full px-4 py-3 rounded-xl text-base font-semibold",
          style: {
            border: "2px solid rgba(27,107,58,0.3)",
            background: "rgba(27,107,58,0.06)",
            color: "var(--color-emerald)"
          },
          children: [
            "$",
            fmt(usdValue)
          ]
        }
      )
    ] })
  ] });
}
function CurrencyInput({
  label,
  value,
  onChange,
  ocid
}) {
  const inputId = ocid.replace(/\./g, "-");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: inputId,
        className: "block text-sm font-semibold mb-2",
        style: { color: "#374151" },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold", children: "$" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: inputId,
          type: "number",
          min: "0",
          value,
          onChange: (e) => onChange(e.target.value),
          placeholder: "0.00",
          className: "w-full pl-8 pr-4 py-3 rounded-xl text-base outline-none transition-smooth",
          style: {
            border: "2px solid rgba(201,168,76,0.4)",
            background: "rgba(255,255,255,0.85)",
            color: "#111827"
          },
          "data-ocid": ocid
        }
      )
    ] })
  ] });
}
function ZakatPage() {
  const [step, setStep] = reactExports.useState(1);
  const [inputs, setInputs] = reactExports.useState({
    goldGrams: "",
    silverGrams: "",
    cash: "",
    businessAssets: "",
    investments: ""
  });
  const [saved, setSaved] = reactExports.useState(false);
  const set = (k) => (v) => setInputs((prev) => ({ ...prev, [k]: v }));
  const goldValue = parse(inputs.goldGrams) * GOLD_PRICE_PER_GRAM;
  const silverValue = parse(inputs.silverGrams) * SILVER_PRICE_PER_GRAM;
  const cashValue = parse(inputs.cash);
  const businessValue = parse(inputs.businessAssets);
  const investValue = parse(inputs.investments);
  const totalWealth = goldValue + silverValue + cashValue + businessValue + investValue;
  const aboveNisab = totalWealth >= SILVER_NISAB_VALUE;
  const zakatDue = aboveNisab ? totalWealth * ZAKAT_RATE : 0;
  const breakdown = reactExports.useMemo(
    () => [
      { label: "Gold", value: goldValue, zakat: goldValue * ZAKAT_RATE },
      { label: "Silver", value: silverValue, zakat: silverValue * ZAKAT_RATE },
      {
        label: "Cash & Savings",
        value: cashValue,
        zakat: cashValue * ZAKAT_RATE
      },
      {
        label: "Business Assets",
        value: businessValue,
        zakat: businessValue * ZAKAT_RATE
      },
      {
        label: "Investments",
        value: investValue,
        zakat: investValue * ZAKAT_RATE
      }
    ],
    [goldValue, silverValue, cashValue, businessValue, investValue]
  );
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3e3);
  };
  const stepContent = {
    1: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Enter the weight of gold you have owned for one full lunar year." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs", style: { color: "var(--color-gold)" }, children: [
        "Current price: $",
        GOLD_PRICE_PER_GRAM,
        "/gram"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        GoldInput,
        {
          grams: inputs.goldGrams,
          onGrams: set("goldGrams"),
          usdValue: goldValue
        }
      )
    ] }),
    2: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Enter the weight of silver you have owned for one full lunar year." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs", style: { color: "var(--color-gold)" }, children: [
        "Current price: $",
        SILVER_PRICE_PER_GRAM,
        "/gram"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "silver-grams",
              className: "block text-sm font-semibold mb-2",
              style: { color: "#374151" },
              children: "Weight (grams)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "silver-grams",
              type: "number",
              min: "0",
              value: inputs.silverGrams,
              onChange: (e) => set("silverGrams")(e.target.value),
              placeholder: "e.g. 200",
              className: "w-full px-4 py-3 rounded-xl text-base outline-none transition-smooth",
              style: {
                border: "2px solid rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.85)",
                color: "#111827"
              },
              "data-ocid": "zakat.silver_grams_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "silver-usd",
              className: "block text-sm font-semibold mb-2",
              style: { color: "#374151" },
              children: "Value (USD)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full px-4 py-3 rounded-xl text-base font-semibold",
              style: {
                border: "2px solid rgba(27,107,58,0.3)",
                background: "rgba(27,107,58,0.06)",
                color: "var(--color-emerald)"
              },
              children: [
                "$",
                fmt(silverValue)
              ]
            }
          )
        ] })
      ] })
    ] }),
    3: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Include all liquid cash: bank accounts, savings, cash on hand, receivables." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CurrencyInput,
        {
          label: "Total Liquid Cash & Savings (USD)",
          value: inputs.cash,
          onChange: set("cash"),
          ocid: "zakat.cash_input"
        }
      )
    ] }),
    4: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Include business inventory, equipment value, and stock investments at market value." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CurrencyInput,
        {
          label: "Business Assets (USD)",
          value: inputs.businessAssets,
          onChange: set("businessAssets"),
          ocid: "zakat.business_input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CurrencyInput,
        {
          label: "Investments / Stocks (USD)",
          value: inputs.investments,
          onChange: set("investments"),
          ocid: "zakat.investments_input"
        }
      )
    ] })
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen pb-16",
      style: { background: "var(--color-pearl)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 pointer-events-none overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-20 right-0 w-96 h-96 rounded-full opacity-20 animate-float",
              style: {
                background: "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-20 -left-20 w-72 h-72 rounded-full opacity-15 animate-float-slow",
              style: {
                background: "radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)",
                animationDelay: "3s"
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: -30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7 },
              className: "text-center mb-10",
              "data-ocid": "zakat.page",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "arabic-text text-4xl mb-2",
                    style: { color: "var(--color-emerald)" },
                    children: "حاسبة الزكاة"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-5xl font-bold text-gold-gradient mb-3", children: "Zakat Calculator" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Zakat is 2.5% of wealth held for one lunar year above the Nisab threshold. It is the third pillar of Islam and an obligation on every eligible Muslim." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-gold mt-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10", children: [
            {
              metal: "Gold Nisab",
              arabic: "نصاب الذهب",
              icon: "🥇",
              grams: GOLD_NISAB_GRAMS,
              value: GOLD_NISAB_VALUE,
              color: "var(--color-gold)",
              bg: "rgba(201,168,76,0.1)",
              border: "rgba(201,168,76,0.35)"
            },
            {
              metal: "Silver Nisab",
              arabic: "نصاب الفضة",
              icon: "🥈",
              grams: SILVER_NISAB_GRAMS,
              value: SILVER_NISAB_VALUE,
              color: "var(--color-emerald)",
              bg: "rgba(27,107,58,0.1)",
              border: "rgba(27,107,58,0.35)"
            }
          ].map(({ metal, arabic, icon, grams, value, color, bg, border }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { delay: 0.2 },
              className: "glass-card animate-float p-5 text-center perspective card-3d",
              style: { border: `1.5px solid ${border}`, background: bg },
              "data-ocid": `zakat.nisab_${metal.split(" ")[0].toLowerCase()}_card`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-2", children: icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "arabic-sm mb-1", style: { color }, children: arabic }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-lg", style: { color }, children: metal }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                  grams,
                  "g"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-black mt-2", style: { color }, children: [
                  "$",
                  fmt(value)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Recommended threshold (scholars use silver)" })
              ]
            },
            metal
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3 },
              className: "glass-card p-6 sm:p-8 mb-8",
              "data-ocid": "zakat.form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 40 },
                    animate: { opacity: 1, x: 0 },
                    exit: { opacity: 0, x: -40 },
                    transition: { duration: 0.35 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-6", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-14 h-14 rounded-2xl flex items-center justify-center text-3xl",
                            style: {
                              background: "rgba(201,168,76,0.15)",
                              border: "1.5px solid rgba(201,168,76,0.4)"
                            },
                            children: STEP_META[step - 1].icon
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "h2",
                            {
                              className: "text-2xl font-bold",
                              style: { color: "#111827" },
                              children: [
                                "Step ",
                                step,
                                ": ",
                                STEP_META[step - 1].label
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "arabic-sm",
                              style: { color: "var(--color-gold)" },
                              children: STEP_META[step - 1].arabic
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: STEP_META[step - 1].desc })
                        ] })
                      ] }),
                      stepContent[step]
                    ]
                  },
                  step
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-8", children: [
                  step > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setStep((s) => s - 1),
                      className: "btn-outline-gold",
                      "data-ocid": "zakat.back_button",
                      children: "← Back"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
                  step < 4 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setStep((s) => s + 1),
                      className: "btn-gold",
                      "data-ocid": "zakat.next_button",
                      children: "Next →"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setStep(1),
                      className: "btn-emerald",
                      "data-ocid": "zakat.recalculate_button",
                      children: "↺ Recalculate"
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.92 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.92 },
              transition: { duration: 0.5 },
              className: "glass-card-strong p-6 sm:p-8 mb-8 animate-glow-pulse",
              "data-ocid": "zakat.results",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold", style: { color: "#111827" }, children: "Calculation Results" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "arabic-sm",
                      style: { color: "var(--color-gold)" },
                      children: "نتائج الحساب"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-4 text-center",
                      style: {
                        background: "rgba(201,168,76,0.1)",
                        border: "1px solid rgba(201,168,76,0.3)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Total Zakatable Wealth" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "text-2xl font-black",
                            style: { color: "var(--color-gold)" },
                            children: [
                              "$",
                              fmt(totalWealth)
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-4 text-center",
                      style: {
                        background: "rgba(135,206,235,0.15)",
                        border: "1px solid rgba(135,206,235,0.4)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Nisab Threshold (Silver)" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "text-2xl font-black",
                            style: { color: "#0284c7" },
                            children: [
                              "$",
                              fmt(SILVER_NISAB_VALUE)
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-4 text-center",
                      style: {
                        background: aboveNisab ? "rgba(201,168,76,0.15)" : "rgba(27,107,58,0.1)",
                        border: `1px solid ${aboveNisab ? "rgba(201,168,76,0.4)" : "rgba(27,107,58,0.3)"}`
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: aboveNisab ? "Zakat Due" : "Status" }),
                        aboveNisab ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "text-2xl font-black",
                            style: { color: "var(--color-gold)" },
                            children: [
                              "$",
                              fmt(zakatDue)
                            ]
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-lg font-bold",
                            style: { color: "var(--color-emerald)" },
                            children: "Not due yet ✓"
                          }
                        )
                      ]
                    }
                  )
                ] }),
                !aboveNisab && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    className: "rounded-xl p-4 mb-6 text-center",
                    style: {
                      background: "rgba(27,107,58,0.1)",
                      border: "1px solid rgba(27,107,58,0.3)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-semibold",
                          style: { color: "var(--color-emerald)" },
                          children: "✓ Zakat not due yet — your wealth is below the Nisab threshold."
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Continue saving and may Allah bless your wealth with Barakah." })
                    ]
                  }
                ),
                aboveNisab && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    className: "rounded-xl p-4 mb-6 text-center animate-glow-pulse",
                    style: {
                      background: "rgba(201,168,76,0.12)",
                      border: "2px solid rgba(201,168,76,0.5)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Total Zakat Due (2.5%)" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-5xl font-black mt-1",
                          style: { color: "var(--color-gold)" },
                          children: [
                            "$",
                            fmt(zakatDue)
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "May Allah accept your Zakat and multiply your blessings." })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl overflow-hidden",
                    style: { border: "1px solid rgba(201,168,76,0.25)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "px-4 py-3",
                          style: { background: "rgba(201,168,76,0.15)" },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-sm", style: { color: "#374151" }, children: "Breakdown by Category" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { background: "rgba(201,168,76,0.06)" }, children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "th",
                            {
                              className: "text-left px-4 py-2 font-semibold",
                              style: { color: "#6b7280" },
                              children: "Category"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "th",
                            {
                              className: "text-right px-4 py-2 font-semibold",
                              style: { color: "#6b7280" },
                              children: "Value"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "th",
                            {
                              className: "text-right px-4 py-2 font-semibold",
                              style: { color: "#6b7280" },
                              children: "Zakat (2.5%)"
                            }
                          )
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                          breakdown.map(({ label, value, zakat }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "tr",
                            {
                              style: {
                                background: i % 2 === 0 ? "transparent" : "rgba(201,168,76,0.03)",
                                borderTop: "1px solid rgba(201,168,76,0.12)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "td",
                                  {
                                    className: "px-4 py-2.5",
                                    style: { color: "#374151" },
                                    children: label
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "td",
                                  {
                                    className: "text-right px-4 py-2.5 font-medium",
                                    style: { color: "#111827" },
                                    children: [
                                      "$",
                                      fmt(value)
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "td",
                                  {
                                    className: "text-right px-4 py-2.5 font-semibold",
                                    style: {
                                      color: aboveNisab && zakat > 0 ? "var(--color-gold)" : "#9ca3af"
                                    },
                                    children: aboveNisab ? `$${fmt(zakat)}` : "—"
                                  }
                                )
                              ]
                            },
                            label
                          )),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "tr",
                            {
                              style: {
                                background: "rgba(201,168,76,0.1)",
                                borderTop: "2px solid rgba(201,168,76,0.3)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "td",
                                  {
                                    className: "px-4 py-2.5 font-bold",
                                    style: { color: "#111827" },
                                    children: "Total"
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "td",
                                  {
                                    className: "text-right px-4 py-2.5 font-bold",
                                    style: { color: "#111827" },
                                    children: [
                                      "$",
                                      fmt(totalWealth)
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "td",
                                  {
                                    className: "text-right px-4 py-2.5 font-bold",
                                    style: { color: "var(--color-gold)" },
                                    children: [
                                      "$",
                                      fmt(zakatDue)
                                    ]
                                  }
                                )
                              ]
                            }
                          )
                        ] })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.button,
                  {
                    type: "button",
                    onClick: handleSave,
                    whileHover: { scale: 1.04, y: -2 },
                    whileTap: { scale: 0.96 },
                    className: "btn-gold px-8 py-3 text-base",
                    disabled: saved,
                    "data-ocid": "zakat.save_button",
                    children: saved ? "✓ Saved!" : "💾 Save Calculation"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: saved && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 8 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0 },
                    className: "mt-4 text-center text-sm font-medium",
                    style: { color: "var(--color-emerald)" },
                    "data-ocid": "zakat.success_state",
                    children: "✓ Calculation saved successfully! May Allah bless your wealth."
                  }
                ) })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.5 },
              className: "glass-card p-6 sm:p-8 mb-8",
              "data-ocid": "zakat.education",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-2xl font-bold mb-2",
                      style: { color: "#111827" },
                      children: "About Zakat"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "arabic-text text-2xl",
                      style: { color: "var(--color-gold)" },
                      children: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: '"Establish prayer and give Zakat" — Quran 2:43' })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: ZAKAT_FACTS.map(({ q, a }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 16 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.55 + i * 0.1 },
                    className: "rounded-xl p-4",
                    style: {
                      background: "rgba(201,168,76,0.08)",
                      border: "1px solid rgba(201,168,76,0.2)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "h4",
                        {
                          className: "font-bold text-sm mb-2",
                          style: { color: "var(--color-gold)" },
                          children: [
                            "❓ ",
                            q
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: a })
                    ]
                  },
                  q
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.6 },
              className: "glass-card p-6",
              "data-ocid": "zakat.history",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", style: { color: "#111827" }, children: "Calculation History" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-sm", style: { color: "var(--color-gold)" }, children: "السجل" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: MOCK_HISTORY.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -20 },
                    animate: { opacity: 1, x: 0 },
                    transition: { delay: 0.65 + i * 0.1 },
                    className: "flex items-center justify-between rounded-xl px-4 py-3 transition-smooth",
                    style: {
                      background: h.aboveNisab ? "rgba(201,168,76,0.09)" : "rgba(27,107,58,0.07)",
                      border: `1px solid ${h.aboveNisab ? "rgba(201,168,76,0.25)" : "rgba(27,107,58,0.2)"}`
                    },
                    "data-ocid": `zakat.history.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-sm font-semibold",
                            style: { color: "#374151" },
                            children: new Date(h.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric"
                            })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          "Total wealth: $",
                          fmt(h.total)
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                        h.aboveNisab ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "font-bold text-lg",
                            style: { color: "var(--color-gold)" },
                            children: [
                              "$",
                              fmt(h.zakat)
                            ]
                          }
                        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "font-semibold text-sm",
                            style: { color: "var(--color-emerald)" },
                            children: "Not due"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Zakat amount" })
                      ] })
                    ]
                  },
                  h.date
                )) })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  ZakatPage as default
};
