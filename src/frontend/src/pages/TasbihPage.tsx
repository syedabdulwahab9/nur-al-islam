import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSaveTasbih, useTasbihHistory } from "../hooks/useBackend";

type DhikrOption = {
  arabic: string;
  transliteration: string;
  meaning: string;
  color: string;
  glow: string;
};

const DHIKR_OPTIONS: DhikrOption[] = [
  {
    arabic: "سبحان الله",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    color: "var(--color-emerald)",
    glow: "rgba(27,107,58,0.4)",
  },
  {
    arabic: "الحمد لله",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    color: "var(--color-gold)",
    glow: "rgba(201,168,76,0.4)",
  },
  {
    arabic: "الله أكبر",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    color: "#87CEEB",
    glow: "rgba(135,206,235,0.4)",
  },
  {
    arabic: "لا إله إلا الله",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.4)",
  },
];

const TARGETS = [33, 99, 100];

function CircularProgress({
  count,
  target,
  color,
}: { count: number; target: number; color: string }) {
  const r = 90;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, count / target);
  const dash = circ * pct;

  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 200 200"
      style={{ transform: "rotate(-90deg)" }}
      aria-hidden="true"
      role="presentation"
    >
      <circle
        cx="100"
        cy="100"
        r={r}
        fill="none"
        stroke="rgba(0,0,0,0.06)"
        strokeWidth="6"
      />
      <circle
        cx="100"
        cy="100"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        style={{ transition: "stroke-dasharray 0.3s ease" }}
      />
    </svg>
  );
}

export default function TasbihPage() {
  const [dhikrIdx, setDhikrIdx] = useState(0);
  const [target, setTarget] = useState(33);
  const [count, setCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [celebrated, setCelebrated] = useState(false);
  const [counterKey, setCounterKey] = useState(0);
  const btnRef = useRef<HTMLButtonElement>(null);
  const rippleId = useRef(0);

  const saveTasbih = useSaveTasbih();
  const { data: history } = useTasbihHistory("");

  const dhikr = DHIKR_OPTIONS[dhikrIdx];

  // Smooth counter display
  useEffect(() => {
    const diff = count - displayCount;
    if (diff === 0) return;
    const step = Math.sign(diff);
    const timer = setTimeout(() => setDisplayCount((d) => d + step), 40);
    return () => clearTimeout(timer);
  }, [count, displayCount]);

  // Celebration when target reached
  // biome-ignore lint/correctness/useExhaustiveDependencies: stable mutation reference
  useEffect(() => {
    if (count === target && count > 0) {
      setCelebrated(true);
      void saveTasbih.mutateAsync({
        dhikrType: dhikr.arabic,
        count: BigInt(count),
        target: BigInt(target),
      });
      setTimeout(() => setCelebrated(false), 4000);
    }
  }, [count, target, dhikr.arabic]);

  const handleTap = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (count >= target) return;

      // Haptic
      if (navigator.vibrate) navigator.vibrate(50);

      // Ripple
      const rect = btnRef.current?.getBoundingClientRect();
      if (rect) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = ++rippleId.current;
        setRipples((r) => [...r, { id, x, y }]);
        setTimeout(
          () => setRipples((r) => r.filter((ri) => ri.id !== id)),
          700,
        );
      }

      setCounterKey((k) => k + 1);
      setCount((c) => Math.min(c + 1, target));
    },
    [count, target],
  );

  function handleReset() {
    setCount(0);
    setDisplayCount(0);
    setCelebrated(false);
    setCounterKey((k) => k + 1);
  }

  function handleManualSave() {
    if (count === 0) return;
    void saveTasbih.mutateAsync({
      dhikrType: dhikr.arabic,
      count: BigInt(count),
      target: BigInt(target),
    });
  }

  function handleChangeDhikr(idx: number) {
    setDhikrIdx(idx);
    handleReset();
  }

  function handleChangeTarget(t: number) {
    setTarget(t);
    handleReset();
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "var(--color-pearl)" }}
    >
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{
            duration: 60,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-5"
          style={{
            background: `conic-gradient(from 0deg, ${dhikr.color}, transparent, ${dhikr.color})`,
            borderRadius: "50%",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full"
          style={{ background: dhikr.glow, filter: "blur(60px)" }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* ─── Header ─── */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="text-4xl animate-float">📿</span>
            <h1
              className="text-4xl md:text-5xl font-bold"
              style={{
                background:
                  "linear-gradient(135deg, #1B6B3A, #C9A84C, #1B6B3A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Digital Tasbih
            </h1>
            <span
              className="text-4xl animate-float"
              style={{ animationDelay: "1.2s" }}
            >
              📿
            </span>
          </div>
          <p
            className="arabic-text text-2xl"
            style={{ color: "var(--color-gold)" }}
          >
            التسبيح الرقمي
          </p>
        </motion.div>

        {/* ─── Dhikr Selector ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-4"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {DHIKR_OPTIONS.map((d, i) => (
              <motion.button
                key={d.transliteration}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleChangeDhikr(i)}
                className="p-3 rounded-xl text-center transition-smooth relative overflow-hidden"
                style={{
                  background:
                    dhikrIdx === i
                      ? "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(27,107,58,0.15))"
                      : "rgba(255,255,255,0.5)",
                  border:
                    dhikrIdx === i
                      ? `1.5px solid ${d.color}`
                      : "1px solid rgba(0,0,0,0.07)",
                  boxShadow: dhikrIdx === i ? `0 4px 20px ${d.glow}` : "none",
                }}
                data-ocid={`tasbih.dhikr.tab.${i + 1}`}
              >
                <p
                  className="arabic-sm text-base font-bold leading-tight"
                  style={{ color: dhikrIdx === i ? d.color : "#555" }}
                >
                  {d.arabic}
                </p>
                <p className="text-xs font-medium mt-0.5 opacity-60">
                  {d.transliteration}
                </p>
                <p className="text-xs opacity-40 mt-0.5 hidden md:block">
                  {d.meaning}
                </p>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={dhikrIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-4 text-center"
            >
              <p className="text-sm opacity-60">{dhikr.meaning}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ─── Target Selector ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="flex justify-center gap-3"
        >
          {TARGETS.map((t) => (
            <motion.button
              key={t}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleChangeTarget(t)}
              className="w-16 h-16 rounded-2xl font-bold text-lg transition-smooth"
              style={{
                background:
                  target === t
                    ? "linear-gradient(135deg, #C9A84C, #E8C96D)"
                    : "rgba(255,255,255,0.7)",
                color: target === t ? "white" : "#666",
                border:
                  target === t ? "none" : "1px solid rgba(201,168,76,0.3)",
                boxShadow:
                  target === t ? "0 6px 20px rgba(201,168,76,0.4)" : "none",
              }}
              data-ocid={`tasbih.target.${t}.button`}
            >
              {t}
            </motion.button>
          ))}
        </motion.div>

        {/* ─── Giant Counter Button ─── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.45,
            duration: 0.7,
            type: "spring",
            stiffness: 80,
          }}
          className="flex justify-center"
        >
          <div className="relative" style={{ width: 220, height: 220 }}>
            {/* SVG progress ring */}
            <CircularProgress
              count={count}
              target={target}
              color={dhikr.color}
            />

            {/* Celebration glow */}
            {celebrated && (
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                animate={{
                  boxShadow: [
                    `0 0 20px ${dhikr.glow}`,
                    `0 0 80px ${dhikr.glow}, 0 0 120px ${dhikr.glow}`,
                    `0 0 20px ${dhikr.glow}`,
                  ],
                }}
                transition={{ duration: 1, repeat: 4 }}
              />
            )}

            {/* Main tap button */}
            <motion.button
              ref={btnRef}
              whileTap={{ scale: count < target ? 0.92 : 1 }}
              animate={
                celebrated
                  ? { scale: [1, 1.12, 1, 1.08, 1] }
                  : count === 0
                    ? { scale: [1, 1.03, 1] }
                    : {}
              }
              transition={
                celebrated
                  ? { duration: 0.6, repeat: 3 }
                  : {
                      duration: 3.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }
              }
              onClick={handleTap}
              disabled={count >= target}
              className="absolute inset-3 rounded-full flex flex-col items-center justify-center overflow-hidden cursor-pointer disabled:cursor-default"
              style={{
                background:
                  "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(255,255,255,0.7))",
                boxShadow: `0 8px 32px ${dhikr.glow}, inset 0 2px 4px rgba(255,255,255,0.8)`,
                border: `2px solid ${dhikr.color}`,
              }}
              data-ocid="tasbih.count_button"
            >
              {/* Ripple effects */}
              {ripples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    left: ripple.x - 10,
                    top: ripple.y - 10,
                    width: 20,
                    height: 20,
                    background: `${dhikr.color}30`,
                  }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 12, opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              ))}

              <AnimatePresence mode="wait">
                <motion.span
                  key={counterKey}
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="font-bold leading-none"
                  style={{
                    fontSize: count >= 100 ? "2.8rem" : "3.5rem",
                    color: dhikr.color,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {displayCount}
                </motion.span>
              </AnimatePresence>

              <span className="text-xs opacity-50 mt-1 font-medium">
                / {target}
              </span>

              {count >= target && (
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-lg mt-1"
                >
                  🌟
                </motion.span>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Dhikr label below button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center -mt-2"
        >
          <p className="arabic-text text-2xl" style={{ color: dhikr.color }}>
            {dhikr.arabic}
          </p>
          <p className="text-sm opacity-50">{dhikr.meaning}</p>
        </motion.div>

        {/* ─── Celebration Banner ─── */}
        <AnimatePresence>
          {celebrated && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="glass-card-strong p-5 text-center"
              style={{
                border: `2px solid ${dhikr.color}`,
                boxShadow: `0 12px 40px ${dhikr.glow}`,
              }}
              data-ocid="tasbih.success_state"
            >
              <div className="text-4xl mb-2">🎊 ✨ 🎊</div>
              <p className="font-bold text-lg" style={{ color: dhikr.color }}>
                MashaAllah! {target} times completed!
              </p>
              <p
                className="arabic-sm text-xl"
                style={{ color: "var(--color-emerald)" }}
              >
                ما شاء الله — Saved automatically
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── Controls ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="btn-outline-gold px-6 py-3"
            data-ocid="tasbih.reset_button"
          >
            ↺ Reset
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleManualSave}
            disabled={count === 0}
            className="btn-emerald px-6 py-3 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
            data-ocid="tasbih.save_button"
          >
            💾 Save Session
          </motion.button>
        </motion.div>

        {/* ─── Session History ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="glass-card p-6"
          data-ocid="tasbih.history.section"
        >
          <h2
            className="text-xl font-bold mb-4"
            style={{
              background: "linear-gradient(135deg, #1B6B3A, #C9A84C)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Recent Sessions
          </h2>

          {!history || (history as unknown[]).length === 0 ? (
            <div
              className="text-center py-8 opacity-40"
              data-ocid="tasbih.history.empty_state"
            >
              <span className="text-4xl block mb-2">📿</span>
              <p className="text-sm">No sessions yet. Start counting!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {(
                history as Array<{
                  dhikrType: string;
                  count: bigint;
                  target: bigint;
                  date: string;
                  timestamp: bigint;
                }>
              )
                .slice(0, 5)
                .map((session, i) => {
                  const d = DHIKR_OPTIONS.find(
                    (o) => o.arabic === session.dhikrType,
                  );
                  return (
                    <motion.div
                      key={String(session.timestamp ?? i)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + i * 0.07, duration: 0.4 }}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{
                        background: "rgba(255,255,255,0.5)",
                        border: "1px solid rgba(201,168,76,0.15)",
                      }}
                      data-ocid={`tasbih.history.item.${i + 1}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">📿</span>
                        <div>
                          <p
                            className="arabic-sm font-bold"
                            style={{ color: d?.color ?? "var(--color-gold)" }}
                          >
                            {session.dhikrType}
                          </p>
                          <p className="text-xs opacity-50">
                            {new Date(session.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className="font-bold countdown-digit"
                          style={{ color: "var(--color-gold)" }}
                        >
                          {String(session.count)}
                          <span className="text-xs opacity-50">
                            {" "}
                            / {String(session.target)}
                          </span>
                        </p>
                        {session.count >= session.target && (
                          <p
                            className="text-xs"
                            style={{ color: "var(--color-emerald)" }}
                          >
                            ✓ Completed
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
