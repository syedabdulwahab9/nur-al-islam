import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { HADITHS } from "../lib/hadithData";
import type { HadithItem } from "../types";

const dayOfYear = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86400000);
};

const SOURCES: Record<string, string> = {
  "Sahih al-Bukhari": "gold",
  "Sahih Muslim": "emerald",
  "At-Tirmidhi": "sky",
  "Abu Dawud": "sky",
  "Ibn Majah": "sky",
};

function SourceBadge({ source }: { source: string }) {
  const color = SOURCES[source] ?? "sky";
  const styles: Record<string, string> = {
    gold: "background:rgba(201,168,76,0.18);color:#8a6d12;border:1px solid rgba(201,168,76,0.5)",
    emerald:
      "background:rgba(27,107,58,0.15);color:#1B6B3A;border:1px solid rgba(27,107,58,0.4)",
    sky: "background:rgba(135,206,235,0.2);color:#1a7ba0;border:1px solid rgba(135,206,235,0.5)",
  };
  return (
    <span
      className="text-xs font-semibold px-3 py-1 rounded-full"
      style={{ cssText: styles[color] } as React.CSSProperties}
      // biome-ignore lint: inline style object
      dangerouslySetInnerHTML={undefined}
    >
      {source}
    </span>
  );
}

function HadithCard({
  hadith,
  isFeature = false,
}: { hadith: HadithItem; isFeature?: boolean }) {
  const copyToClipboard = useCallback(() => {
    void navigator.clipboard.writeText(
      `${hadith.arabic}\n\n${hadith.english}\n\n— ${hadith.source} ${hadith.bookNumber ?? ""}`,
    );
  }, [hadith]);

  return (
    <div
      className={`glass-card card-3d relative ${isFeature ? "p-8" : "p-4"}`}
      style={
        isFeature
          ? {
              border: "1.5px solid rgba(201,168,76,0.5)",
              boxShadow:
                "0 0 60px rgba(201,168,76,0.12), 0 16px 48px rgba(0,0,0,0.08)",
            }
          : {}
      }
    >
      {isFeature && (
        <>
          {/* Ornamental corners */}
          {[
            "top-3 left-3",
            "top-3 right-3",
            "bottom-3 left-3",
            "bottom-3 right-3",
          ].map((pos) => (
            <div
              key={pos}
              className={`absolute ${pos} w-6 h-6 opacity-40`}
              style={{
                background:
                  "radial-gradient(circle, #C9A84C 0%, transparent 70%)",
              }}
            />
          ))}
          {/* Islamic border shimmer */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none animate-shimmer opacity-20" />
        </>
      )}
      {/* Arabic text */}
      <div
        className={`arabic-text text-center mb-4 ${isFeature ? "text-4xl leading-loose" : "text-xl leading-loose"}`}
        style={{
          color: "var(--color-gold)",
          textShadow: "0 0 20px rgba(201,168,76,0.3)",
        }}
        dir="rtl"
      >
        {hadith.arabic}
      </div>
      {/* Divider */}
      <div className="divider-gold my-4" />
      {/* English */}
      <p
        className={`text-center italic ${isFeature ? "text-lg" : "text-sm"}`}
        style={{ color: "#3a3a3a", lineHeight: 1.8 }}
      >
        &ldquo;{hadith.english}&rdquo;
      </p>
      {/* Meta */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <SourceBadge source={hadith.source} />
        {hadith.bookNumber && (
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: "rgba(0,0,0,0.06)", color: "#666" }}
          >
            {hadith.bookNumber}
          </span>
        )}
      </div>
      {isFeature && (
        <div className="flex justify-center mt-6">
          <button
            type="button"
            className="btn-outline-gold text-sm"
            onClick={copyToClipboard}
            data-ocid="hadith.share_button"
          >
            📋 Share Hadith
          </button>
        </div>
      )}
    </div>
  );
}

export default function HadithPage() {
  const todayIndex = dayOfYear() % HADITHS.length;
  const [currentIndex, setCurrentIndex] = useState(todayIndex);
  const [direction, setDirection] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());

  const current = HADITHS[currentIndex];

  const navigate = (dir: number) => {
    setDirection(dir);
    setCurrentIndex((i) => (i + dir + HADITHS.length) % HADITHS.length);
  };

  const toggleFav = (id: number) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filtered = HADITHS.filter((h) => {
    const q = searchQuery.toLowerCase();
    return (
      !q ||
      h.english.toLowerCase().includes(q) ||
      h.arabic.includes(q) ||
      h.source.toLowerCase().includes(q)
    );
  });

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--color-pearl)" }}>
      {/* Floating decorations */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        {(["✦", "☽", "✦-2", "☪", "✦-3"] as const).map((sym, i) => (
          <div
            key={sym}
            className="absolute text-4xl opacity-5 animate-float-slow"
            style={{
              left: `${i * 22 + 5}%`,
              top: `${(i % 3) * 30 + 10}%`,
              animationDelay: `${i * 1.2}s`,
            }}
          >
            {sym}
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
            Hadith Collection
          </h1>
          <p
            className="arabic-text text-3xl"
            style={{ color: "var(--color-emerald)" }}
          >
            أحاديث شريفة
          </p>
          <div className="divider-gold w-48 mx-auto mt-4" />
          <p className="mt-3 text-sm" style={{ color: "#666" }}>
            Authentic narrations from the Prophet Muhammad ﷺ
          </p>
        </motion.div>

        {/* Hadith of the Day label */}
        <div className="text-center mb-4">
          <motion.span
            className="inline-block px-5 py-2 rounded-full text-sm font-semibold animate-glow-pulse"
            style={{
              background: "linear-gradient(135deg, #C9A84C, #E8C96D)",
              color: "white",
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
          >
            🌟 Hadith of the Day — Day {dayOfYear()} of{" "}
            {new Date().getFullYear()}
          </motion.span>
        </div>

        {/* Feature Hadith Card */}
        <div className="max-w-3xl mx-auto px-4 mb-10">
          <div className="flex items-center justify-between mb-3">
            <motion.button
              type="button"
              className="btn-outline-gold"
              onClick={() => navigate(-1)}
              data-ocid="hadith.prev_button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ← Previous
            </motion.button>
            <span className="text-sm font-medium" style={{ color: "#888" }}>
              {currentIndex + 1} / {HADITHS.length}
            </span>
            <motion.button
              type="button"
              className="btn-outline-gold"
              onClick={() => navigate(1)}
              data-ocid="hadith.next_button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next →
            </motion.button>
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <div className="relative">
                <HadithCard hadith={current} isFeature />
                {current.id === HADITHS[todayIndex]?.id && (
                  <div className="absolute -top-3 -right-3">
                    <span
                      className="inline-block text-xs font-bold px-3 py-1 rounded-full animate-glow-pulse"
                      style={{
                        background: "linear-gradient(135deg, #1B6B3A, #2d8f50)",
                        color: "white",
                      }}
                    >
                      Today's Hadith
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto px-4 mb-8">
          <div className="glass-card p-3 flex items-center gap-3">
            <span className="text-xl">🔍</span>
            <input
              type="search"
              placeholder="Search by keyword, source, or Arabic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "#333" }}
              data-ocid="hadith.search_input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs"
                style={{ color: "#aaa" }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Browse All */}
        <div className="max-w-6xl mx-auto px-4 pb-16">
          <motion.h2
            className="text-2xl font-bold mb-6 text-center text-gold-gradient"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Browse All Hadiths
          </motion.h2>
          {filtered.length === 0 ? (
            <div className="text-center py-12" style={{ color: "#999" }}>
              No hadiths found for &ldquo;{searchQuery}&rdquo;
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((h, i) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 9) * 0.06 }}
                  className="relative"
                  data-ocid={`hadith.item.${i + 1}`}
                >
                  <button
                    type="button"
                    className="glass-card card-3d p-5 cursor-pointer h-full w-full text-left"
                    onClick={() => {
                      setCurrentIndex(HADITHS.indexOf(h));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    style={{
                      background: "transparent",
                      ...(favoriteIds.has(h.id)
                        ? { border: "1.5px solid rgba(201,168,76,0.6)" }
                        : {}),
                    }}
                  >
                    <p
                      className="arabic-text text-center mb-3 text-lg"
                      style={{ color: "var(--color-gold)" }}
                      dir="rtl"
                    >
                      {h.arabic.length > 80
                        ? `${h.arabic.slice(0, 80)}...`
                        : h.arabic}
                    </p>
                    <div className="divider-gold my-2" />
                    <p
                      className="text-xs italic text-center mb-3"
                      style={{ color: "#555", lineHeight: 1.7 }}
                    >
                      &ldquo;
                      {h.english.length > 120
                        ? `${h.english.slice(0, 120)}...`
                        : h.english}
                      &rdquo;
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <SourceBadge source={h.source} />
                      <button
                        type="button"
                        className="text-lg transition-smooth"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFav(h.id);
                        }}
                        data-ocid={`hadith.favorite.${i + 1}`}
                      >
                        {favoriteIds.has(h.id) ? "⭐" : "☆"}
                      </button>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
