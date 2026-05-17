import { Bookmark, Check, Copy, Search, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useBookmarkDua } from "../hooks/useBackend";
import { DUA_CATEGORIES } from "../lib/duaData";
import type { DuaItem } from "../types";

// ─── Islamic decorative border ───────────────────────────────────────────────
function IslamicBorder() {
  return (
    <div className="flex items-center gap-3 my-4">
      <div
        className="flex-1 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
        }}
      />
      <span className="text-xl" style={{ color: "var(--color-gold)" }}>
        ✦
      </span>
      <span
        className="arabic-sm"
        style={{ color: "var(--color-emerald)", fontSize: "1rem" }}
      >
        بِسْمِ اللَّه
      </span>
      <span className="text-xl" style={{ color: "var(--color-gold)" }}>
        ✦
      </span>
      <div
        className="flex-1 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
        }}
      />
    </div>
  );
}

// ─── Single dua card ─────────────────────────────────────────────────────────
function DuaCard({
  dua,
  index,
}: {
  dua: DuaItem;
  index: number;
}) {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const bookmark = useBookmarkDua();

  const handleCopy = () => {
    navigator.clipboard.writeText(dua.arabic).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleBookmark = () => {
    setBookmarked(true);
    bookmark.mutate({ duaId: dua.id, category: dua.category });
  };

  return (
    <motion.div
      className="glass-card card-3d p-6 relative overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.55,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`dua.item.${index + 1}`}
    >
      {/* Top shimmer line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(201,168,76,0.6), transparent)",
        }}
      />

      {/* Arabic text */}
      <p
        className="arabic-text text-right mb-4 leading-loose"
        style={{ color: "var(--color-gold)", fontSize: "1.55rem" }}
      >
        {dua.arabic}
      </p>

      <div className="divider-gold" />

      {/* Transliteration */}
      <p
        className="text-sm italic mb-2"
        style={{ color: "#7a6a40", lineHeight: 1.7 }}
      >
        {dua.transliteration}
      </p>

      {/* Translation */}
      <p className="text-sm mb-3" style={{ color: "#444", lineHeight: 1.7 }}>
        {dua.translation}
      </p>

      {/* Source badge */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{
            background: "rgba(27,107,58,0.12)",
            color: "var(--color-emerald)",
          }}
        >
          <Star size={10} />
          {dua.source}
        </span>
      </div>

      {/* Benefit */}
      {dua.benefit && (
        <p
          className="text-xs italic mb-4"
          style={{ color: "var(--color-emerald-light)" }}
        >
          ✨ {dua.benefit}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          onClick={handleCopy}
          className="btn-gold text-xs px-4 py-2"
          whileTap={{ scale: 0.94 }}
          animate={copied ? { scale: [1, 1.12, 1] } : {}}
          data-ocid={`dua.copy_button.${index + 1}`}
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex items-center gap-1"
              >
                <Check size={13} /> Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex items-center gap-1"
              >
                <Copy size={13} /> Copy
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleBookmark}
          className={
            bookmarked
              ? "btn-emerald text-xs px-4 py-2"
              : "btn-outline-gold text-xs px-4 py-2"
          }
          whileTap={{ scale: 0.94 }}
          data-ocid={`dua.bookmark_button.${index + 1}`}
        >
          <Bookmark size={13} fill={bookmarked ? "currentColor" : "none"} />
          {bookmarked ? "Saved" : "Bookmark"}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function DuasPage() {
  const [selectedCategory, setSelectedCategory] = useState("morning");
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategory = DUA_CATEGORIES.find((c) => c.id === selectedCategory);

  const filteredDuas = useMemo(() => {
    if (!searchQuery.trim()) return activeCategory?.duas ?? [];
    const q = searchQuery.toLowerCase();
    const allDuas = DUA_CATEGORIES.flatMap((c) => c.duas);
    return allDuas.filter(
      (d) =>
        d.arabic.includes(searchQuery) ||
        d.transliteration.toLowerCase().includes(q) ||
        d.translation.toLowerCase().includes(q) ||
        (d.benefit?.toLowerCase().includes(q) ?? false),
    );
  }, [searchQuery, activeCategory]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, #FAFAF8 0%, rgba(201,168,76,0.07) 40%, rgba(27,107,58,0.05) 100%)",
      }}
    >
      {/* ── Background decorations ── */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-10 animate-morph"
          style={{
            background:
              "radial-gradient(circle, var(--color-gold) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-40 left-10 w-56 h-56 rounded-full opacity-8 animate-morph"
          style={{
            background:
              "radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)",
            animationDelay: "3s",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* ── Page header ── */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.p
            className="arabic-text mb-2 animate-breathe"
            style={{ fontSize: "2rem", color: "var(--color-gold)" }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            الأدعية والأذكار
          </motion.p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gold-gradient">
            Daily Duas &amp; Azkar
          </h1>
          <p className="text-sm mt-2" style={{ color: "#888" }}>
            Authentic supplications from the Quran &amp; Sunnah
          </p>
          <div className="divider-gold mt-4" />
        </motion.div>

        {/* ── Search bar ── */}
        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          data-ocid="dua.search_input"
        >
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ color: "var(--color-gold)" }}
          />
          <input
            type="text"
            placeholder="Search duas in Arabic, transliteration, or English…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass-card-strong pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[color:var(--color-gold)] rounded-2xl placeholder:opacity-50"
            style={{ border: "1.5px solid rgba(201,168,76,0.3)" }}
          />
          {searchQuery && (
            <motion.button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded-lg"
              style={{ color: "#999" }}
              onClick={() => setSearchQuery("")}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.9 }}
            >
              ✕
            </motion.button>
          )}
        </motion.div>

        {/* ── Category tabs ── */}
        {!isSearching && (
          <motion.div
            className="mb-8 overflow-x-auto pb-2 hide-scrollbar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            data-ocid="dua.filter.tab"
          >
            <div className="flex gap-3 min-w-max px-1">
              {DUA_CATEGORIES.map((cat, i) => {
                const isActive = cat.id === selectedCategory;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className="relative flex flex-col items-center gap-1 px-5 py-3 rounded-2xl text-sm font-semibold transition-smooth"
                    style={{
                      background: isActive
                        ? "linear-gradient(135deg, rgba(201,168,76,0.22), rgba(27,107,58,0.15))"
                        : "rgba(255,255,255,0.65)",
                      border: isActive
                        ? "1.5px solid rgba(201,168,76,0.55)"
                        : "1.5px solid rgba(201,168,76,0.15)",
                      color: isActive ? "var(--color-gold)" : "#666",
                      backdropFilter: "blur(10px)",
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    data-ocid={`dua.tab.${i + 1}`}
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="whitespace-nowrap">{cat.name}</span>
                    <span
                      className="arabic-sm text-xs"
                      style={{
                        color: isActive ? "var(--color-emerald)" : "#aaa",
                      }}
                    >
                      {cat.arabicName}
                    </span>
                    {/* Gold sliding indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="category-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, var(--color-gold), var(--color-emerald))",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── Category header ── */}
        <AnimatePresence mode="wait">
          {!isSearching && activeCategory && (
            <motion.div
              key={activeCategory.id}
              className="mb-6 text-center"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl animate-float">
                  {activeCategory.icon}
                </span>
                <div>
                  <h2 className="text-xl font-bold" style={{ color: "#333" }}>
                    {activeCategory.name}
                  </h2>
                  <p
                    className="arabic-sm"
                    style={{ color: "var(--color-gold)" }}
                  >
                    {activeCategory.arabicName}
                  </p>
                </div>
              </div>
              <IslamicBorder />
            </motion.div>
          )}
          {isSearching && (
            <motion.div
              key="search-header"
              className="mb-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-sm" style={{ color: "#888" }}>
                Found{" "}
                <strong style={{ color: "var(--color-gold)" }}>
                  {filteredDuas.length}
                </strong>{" "}
                dua{filteredDuas.length !== 1 ? "s" : ""} matching "
                {searchQuery}"
              </p>
              <IslamicBorder />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Dua cards ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isSearching ? `search-${searchQuery}` : selectedCategory}
            className="grid gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filteredDuas.length === 0 ? (
              <motion.div
                className="glass-card p-10 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="dua.empty_state"
              >
                <p
                  className="arabic-text mb-2"
                  style={{ color: "var(--color-gold)" }}
                >
                  لا نتيجة
                </p>
                <p style={{ color: "#888" }}>No duas found for your search.</p>
              </motion.div>
            ) : (
              filteredDuas.map((dua, i) => (
                <DuaCard key={dua.id} dua={dua} index={i} />
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom border decoration ── */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <IslamicBorder />
          <p className="text-center text-xs mt-4" style={{ color: "#aaa" }}>
            All duas sourced from authentic hadith collections
          </p>
        </motion.div>
      </div>
    </div>
  );
}
