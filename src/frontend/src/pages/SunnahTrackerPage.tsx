import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useCompleteSunnah, useSunnahCompletions } from "../hooks/useBackend";
import { SUNNAH_PRACTICES } from "../lib/sunnahPractices";

const TODAY = new Date().toISOString().split("T")[0];

const CATEGORIES = [
  "All",
  "Prayer",
  "Nutrition",
  "Sleep",
  "Social",
  "Hygiene",
  "Dhikr",
  "Quran",
  "Daily",
];

const QUOTES = [
  {
    text: "Whoever revives my Sunnah has loved me, and whoever loves me will be with me in Paradise.",
    source: "At-Tirmidhi 2678",
  },
  {
    text: "The most beloved deed to Allah is the most regular and constant even if it were little.",
    source: "Sahih al-Bukhari 6464",
  },
  {
    text: "Take up good deeds only as much as you are able, for the best deeds are those done consistently.",
    source: "Ibn Majah 4240",
  },
];

const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function ProgressRing({
  completed,
  total,
}: { completed: number; total: number }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const progress = total > 0 ? completed / total : 0;
  const offset = circumference * (1 - progress);
  const isComplete = completed === total;

  return (
    <div
      className={`relative w-48 h-48 mx-auto flex items-center justify-center ${isComplete ? "animate-glow-pulse" : ""}`}
    >
      <svg
        width="192"
        height="192"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
        role="presentation"
      >
        <circle
          cx="96"
          cy="96"
          r={radius}
          fill="none"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="10"
        />
        <circle
          cx="96"
          cy="96"
          r={radius}
          fill="none"
          stroke={isComplete ? "var(--color-emerald)" : "var(--color-gold)"}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 0.6s ease, stroke 0.4s ease",
            filter: `drop-shadow(0 0 8px ${isComplete ? "rgba(27,107,58,0.5)" : "rgba(201,168,76,0.5)"})`,
          }}
        />
      </svg>
      <div className="text-center z-10">
        <p
          className="text-4xl font-bold"
          style={{
            color: isComplete ? "var(--color-emerald)" : "var(--color-gold)",
          }}
        >
          {completed}
        </p>
        <p className="text-sm" style={{ color: "#888" }}>
          of {total}
        </p>
        <p
          className="text-xs font-semibold mt-1"
          style={{ color: isComplete ? "var(--color-emerald)" : "#aaa" }}
        >
          {isComplete ? "✓ Complete!" : "Today"}
        </p>
      </div>
    </div>
  );
}

export default function SunnahTrackerPage() {
  const { data: completions = [] } = useSunnahCompletions("anonymous", TODAY);
  const completeSunnah = useCompleteSunnah();

  const completedIds = useMemo(
    () => new Set(completions.map((c) => c.practiceId)),
    [completions],
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const [quoteIndex] = useState(() =>
    Math.floor(Math.random() * QUOTES.length),
  );

  // Optimistic local state
  const [localCompleted, setLocalCompleted] = useState<Set<string>>(new Set());
  const allCompleted = new Set([...completedIds, ...localCompleted]);

  const toggle = (practiceId: string) => {
    setLocalCompleted((prev) => {
      const next = new Set(prev);
      if (!allCompleted.has(practiceId)) {
        next.add(practiceId);
        completeSunnah.mutate({ date: TODAY, practiceId });
      }
      return next;
    });
  };

  const filtered = SUNNAH_PRACTICES.filter(
    (p) =>
      activeCategory === "All" ||
      p.category.toLowerCase() === activeCategory.toLowerCase(),
  );

  const completedCount = SUNNAH_PRACTICES.filter((p) =>
    allCompleted.has(p.id),
  ).length;

  // Mock weekly chart data
  const weekData = WEEK_LABELS.map((day, i) => ({
    day,
    completed: i === 6 ? completedCount : Math.floor(Math.random() * 10) + 3,
  }));

  return (
    <div className="min-h-screen" style={{ background: "var(--color-pearl)" }}>
      {/* Floating accents */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        {["☀️", "🌙", "⭐"].map((e, i) => (
          <div
            key={e}
            className="absolute text-5xl opacity-5 animate-float-slow"
            style={{
              left: `${i * 33 + 5}%`,
              top: `${i * 20 + 10}%`,
              animationDelay: `${i * 2}s`,
            }}
          >
            {e}
          </div>
        ))}
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        {/* Header */}
        <motion.div
          className="text-center py-12 px-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-5xl font-bold text-gold-gradient mb-2">
            Daily Sunnah
          </h1>
          <p
            className="arabic-text text-3xl"
            style={{ color: "var(--color-emerald)" }}
          >
            السنة اليومية
          </p>
          <div className="divider-gold w-48 mx-auto mt-4" />
          <p className="mt-3 text-sm" style={{ color: "#666" }}>
            Revive the traditions of the Prophet Muhammad ﷺ
          </p>
        </motion.div>

        {/* Progress ring */}
        <motion.div
          className="max-w-sm mx-auto px-4 mb-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <div className="glass-card p-8 text-center">
            <ProgressRing
              completed={completedCount}
              total={SUNNAH_PRACTICES.length}
            />
            <p className="mt-4 text-sm font-medium" style={{ color: "#666" }}>
              {completedCount === SUNNAH_PRACTICES.length
                ? "🎉 Mashallah! All Sunnah completed today!"
                : `${SUNNAH_PRACTICES.length - completedCount} practices remaining`}
            </p>
          </div>
        </motion.div>

        {/* Motivational quote */}
        <div className="max-w-2xl mx-auto px-4 mb-8">
          <div
            className="glass-card p-5 text-center"
            style={{ border: "1px solid rgba(201,168,76,0.3)" }}
          >
            <p
              className="italic text-sm mb-2"
              style={{ color: "#444", lineHeight: 1.8 }}
            >
              &ldquo;{QUOTES[quoteIndex].text}&rdquo;
            </p>
            <p
              className="text-xs font-semibold"
              style={{ color: "var(--color-gold)" }}
            >
              {QUOTES[quoteIndex].source}
            </p>
          </div>
        </div>

        {/* Category filters */}
        <div className="max-w-3xl mx-auto px-4 mb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-smooth"
                style={
                  activeCategory === cat
                    ? {
                        background: "linear-gradient(135deg, #C9A84C, #E8C96D)",
                        color: "white",
                        boxShadow: "0 4px 15px rgba(201,168,76,0.35)",
                      }
                    : {
                        background: "rgba(255,255,255,0.6)",
                        border: "1px solid rgba(201,168,76,0.25)",
                        color: "#666",
                      }
                }
                data-ocid={`sunnah.filter.${cat.toLowerCase()}_tab`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Checklist */}
        <div className="max-w-3xl mx-auto px-4 mb-12">
          <div className="space-y-3">
            {filtered.map((practice, i) => {
              const done = allCompleted.has(practice.id);
              return (
                <motion.div
                  key={practice.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  data-ocid={`sunnah.item.${i + 1}`}
                >
                  <div
                    className="glass-card p-4 flex items-start gap-4 transition-smooth"
                    style={
                      done
                        ? {
                            background: "rgba(27,107,58,0.12)",
                            border: "1.5px solid rgba(27,107,58,0.4)",
                            boxShadow: "0 0 20px rgba(27,107,58,0.1)",
                          }
                        : {
                            border: "1px solid rgba(201,168,76,0.2)",
                          }
                    }
                  >
                    {/* Icon */}
                    <span className="text-2xl mt-0.5 shrink-0">
                      {practice.icon ?? "☀️"}
                    </span>
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="arabic-sm text-base"
                          style={{
                            color: done
                              ? "var(--color-emerald)"
                              : "var(--color-gold)",
                          }}
                        >
                          {practice.arabicTitle}
                        </span>
                        <span
                          className="font-semibold text-sm"
                          style={{
                            color: done ? "var(--color-emerald-dark)" : "#333",
                          }}
                        >
                          {practice.title}
                        </span>
                      </div>
                      <p
                        className="text-xs mb-1"
                        style={{ color: "#666", lineHeight: 1.7 }}
                      >
                        {practice.description}
                      </p>
                      <p
                        className="text-xs font-medium"
                        style={{ color: "#aaa" }}
                      >
                        📖 {practice.reference}
                      </p>
                    </div>
                    {/* Checkbox */}
                    <motion.button
                      type="button"
                      onClick={() => toggle(practice.id)}
                      className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-lg transition-smooth"
                      style={
                        done
                          ? {
                              background:
                                "linear-gradient(135deg, #1B6B3A, #2d8f50)",
                              color: "white",
                              boxShadow: "0 4px 15px rgba(27,107,58,0.4)",
                            }
                          : {
                              background: "rgba(255,255,255,0.8)",
                              border: "2px solid rgba(201,168,76,0.5)",
                              color: "rgba(201,168,76,0.7)",
                            }
                      }
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.88 }}
                      aria-label={done ? "Mark incomplete" : "Mark complete"}
                      data-ocid={`sunnah.checkbox.${i + 1}`}
                    >
                      <AnimatePresence mode="wait">
                        {done ? (
                          <motion.span
                            key="check"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            ✓
                          </motion.span>
                        ) : (
                          <motion.span
                            key="empty"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            ○
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Weekly chart */}
        <div className="max-w-3xl mx-auto px-4 pb-16">
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-center text-gold-gradient">
              Weekly Consistency
            </h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                data={weekData}
                margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(201,168,76,0.15)"
                />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(255,255,255,0.95)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: 8,
                  }}
                  labelStyle={{ color: "#333" }}
                />
                <Bar
                  dataKey="completed"
                  fill="var(--color-gold)"
                  radius={[6, 6, 0, 0]}
                  label={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
