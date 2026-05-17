import { SearchIcon, StarIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { NAMES_OF_ALLAH } from "../lib/namesOfAllah";
import type { NameOfAllah } from "../types";

/* ─── Flip Card ─── */
interface FlipCardProps {
  name: NameOfAllah;
  index: number;
  onClick: (n: NameOfAllah) => void;
}

function FlipCard({ name, index, onClick }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: (index % 20) * 0.05,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="perspective"
      style={{ height: 180 }}
      data-ocid={`asma.card.item.${index + 1}`}
    >
      <button
        type="button"
        className="relative w-full h-full cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          background: "transparent",
          border: "none",
          padding: 0,
          textAlign: "inherit",
        }}
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onClick={() => onClick(name)}
        aria-label={`${name.transliteration} — ${name.meaning}`}
      >
        {/* Front */}
        <div
          className="absolute inset-0 glass-card flex flex-col items-center justify-center p-3 overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {/* Number badge */}
          <span
            className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
            style={{
              background:
                "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
              color: "white",
            }}
          >
            {name.number}
          </span>
          {/* Islamic corner dots */}
          <span
            className="absolute top-3 right-3 text-xs opacity-20"
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="absolute bottom-3 left-3 text-xs opacity-20"
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="absolute bottom-3 right-3 text-xs opacity-20"
            aria-hidden="true"
          >
            ✦
          </span>

          <p
            className="arabic-text text-center font-bold leading-tight"
            style={{
              fontSize: "1.9rem",
              color: "var(--color-gold)",
              textShadow: "0 1px 12px var(--gold-glow)",
            }}
          >
            {name.arabic}
          </p>
          <p
            className="text-xs mt-2 text-center"
            style={{ color: "var(--color-emerald)", fontStyle: "italic" }}
          >
            {name.transliteration}
          </p>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-4 rounded-2xl overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background:
              "linear-gradient(135deg, rgba(27,107,58,0.92), rgba(13,80,40,0.96))",
            border: "1px solid rgba(27,107,58,0.5)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 8px 32px var(--emerald-glow)",
          }}
        >
          <span
            className="absolute top-3 right-3 text-xs opacity-30 text-white"
            aria-hidden="true"
          >
            ❋
          </span>
          <p
            className="arabic-text text-center text-xl mb-1"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            {name.arabic}
          </p>
          <p
            className="text-xs font-bold mb-1 text-center"
            style={{ color: "rgba(201,168,76,0.9)" }}
          >
            {name.transliteration}
          </p>
          <p
            className="text-xs font-semibold text-center"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            {name.meaning}
          </p>
          {name.benefit && (
            <p className="text-xs mt-2 text-center opacity-70 text-white leading-snug line-clamp-2">
              {name.benefit}
            </p>
          )}
        </div>
      </button>
    </motion.div>
  );
}

/* ─── Detail Modal ─── */
interface DetailModalProps {
  name: NameOfAllah;
  onClose: () => void;
}

function DetailModal({ name, onClose }: DetailModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
        data-ocid="asma.dialog"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.88, y: 20 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="glass-card-strong w-full max-w-md p-8 relative overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Decorative ring */}
          <div
            className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-10 animate-spin-slow"
            style={{
              background:
                "radial-gradient(circle, var(--color-gold), transparent)",
            }}
          />

          <button
            type="button"
            data-ocid="asma.close_button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl transition-smooth hover:scale-110"
            style={{ color: "var(--color-gold)" }}
            aria-label="Close"
          >
            <XIcon size={20} />
          </button>

          {/* Number */}
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold mb-4 mx-auto"
            style={{
              background:
                "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
              color: "white",
              boxShadow: "0 4px 20px var(--gold-glow)",
            }}
          >
            {name.number}
          </div>

          {/* Arabic name */}
          <p
            className="arabic-text text-center font-bold mb-3"
            style={{
              fontSize: "3rem",
              color: "var(--color-gold)",
              textShadow: "0 2px 24px var(--gold-glow)",
            }}
          >
            {name.arabic}
          </p>

          <div className="divider-gold mb-4" />

          {/* Transliteration */}
          <p
            className="text-center text-lg font-semibold italic mb-1"
            style={{ color: "var(--color-emerald)" }}
          >
            {name.transliteration}
          </p>

          {/* Meaning */}
          <p className="text-center text-base font-bold mb-4">{name.meaning}</p>

          {/* Benefit */}
          {name.benefit && (
            <div
              className="rounded-xl p-4"
              style={{
                background: "rgba(27,107,58,0.08)",
                border: "1px solid rgba(27,107,58,0.2)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <StarIcon size={14} style={{ color: "var(--color-gold)" }} />
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-emerald)" }}
                >
                  Benefit
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#374151" }}
              >
                {name.benefit}
              </p>
            </div>
          )}

          <div className="divider-gold mt-6" />
          <p
            className="text-center text-xs mt-4 arabic-sm"
            style={{ color: "var(--color-gold)", opacity: 0.7 }}
          >
            سُبْحَانَهُ وَتَعَالَى
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Main Page ─── */
export default function AsmaulHusnaPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedName, setSelectedName] = useState<NameOfAllah | null>(null);

  const filtered = searchQuery.trim()
    ? NAMES_OF_ALLAH.filter(
        (n) =>
          n.arabic.includes(searchQuery) ||
          n.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.meaning.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : NAMES_OF_ALLAH;

  const handleSelect = useCallback((n: NameOfAllah) => setSelectedName(n), []);
  const handleClose = useCallback(() => setSelectedName(null), []);

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--color-pearl)" }}
      data-ocid="asma.page"
    >
      {/* Background */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-[0.04] animate-spin-slow"
          style={{
            background:
              "conic-gradient(from 0deg, var(--color-gold), var(--color-emerald), var(--color-sky), var(--color-gold))",
            borderRadius: "50%",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-80 h-80 opacity-[0.04] animate-spin-reverse"
          style={{
            background:
              "conic-gradient(from 180deg, var(--color-emerald), var(--color-gold), var(--color-emerald))",
            borderRadius: "50%",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gold-gradient mb-2">
            99 Names of Allah
          </h1>
          <p
            className="arabic-text"
            style={{
              fontSize: "2.2rem",
              color: "var(--color-gold)",
              textShadow: "0 2px 16px var(--gold-glow)",
            }}
          >
            أَسْمَاءُ اللَّهِ الْحُسْنَى
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-0.5 rounded-full mx-auto mt-4"
            style={{
              maxWidth: 280,
              background:
                "linear-gradient(90deg, transparent, var(--color-gold), var(--color-emerald), var(--color-gold), transparent)",
            }}
          />
        </motion.div>

        {/* Hadith intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card text-center py-5 px-6 mb-8 max-w-2xl mx-auto"
          style={{ border: "1px solid rgba(201,168,76,0.3)" }}
        >
          <p
            className="text-sm md:text-base italic leading-relaxed"
            style={{ color: "#374151" }}
          >
            "Allah has ninety-nine names, one-hundred minus one. Whoever
            memorizes them will enter Paradise."
          </p>
          <p
            className="text-xs mt-2 font-semibold"
            style={{ color: "var(--color-emerald)" }}
          >
            — Sahih al-Bukhari 2736
          </p>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="relative max-w-lg mx-auto mb-6"
        >
          <SearchIcon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ color: "var(--color-gold)" }}
          />
          <input
            type="text"
            data-ocid="asma.search_input"
            placeholder="Search by name, transliteration, or meaning..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm transition-smooth focus:outline-none"
            style={{
              background: "rgba(255,255,255,0.82)",
              border: "1.5px solid rgba(201,168,76,0.35)",
              backdropFilter: "blur(12px)",
              color: "#1a1a1a",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--color-gold)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)";
            }}
          />
        </motion.div>

        {/* Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-center text-sm mb-6"
          style={{ color: "var(--color-emerald)" }}
          data-ocid="asma.count"
        >
          Showing{" "}
          <span className="font-bold" style={{ color: "var(--color-gold)" }}>
            {filtered.length}
          </span>{" "}
          / 99 Names
        </motion.p>

        {/* Names grid */}
        <motion.div
          layout
          className="grid gap-4"
          style={{
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(160px, 100%), 1fr))",
          }}
          data-ocid="asma.list"
        >
          <AnimatePresence>
            {filtered.map((name, i) => (
              <FlipCard
                key={name.number}
                name={name}
                index={i}
                onClick={handleSelect}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
            data-ocid="asma.empty_state"
          >
            <p
              className="arabic-text text-3xl mb-3"
              style={{ color: "var(--color-gold)", opacity: 0.5 }}
            >
              ما وُجِد
            </p>
            <p className="text-sm" style={{ color: "#9ca3af" }}>
              No names found. Try a different search.
            </p>
          </motion.div>
        )}

        {/* Decorative end */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center mt-16 pb-8"
        >
          <div className="divider-gold mb-6" />
          <p
            className="arabic-text text-2xl"
            style={{ color: "var(--color-gold)", opacity: 0.5 }}
          >
            ❋ ۞ ❋
          </p>
        </motion.div>
      </div>

      {/* Detail modal */}
      {selectedName && (
        <DetailModal name={selectedName} onClose={handleClose} />
      )}
    </div>
  );
}
