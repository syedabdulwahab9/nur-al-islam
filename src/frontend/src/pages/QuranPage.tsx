import {
  BookOpenIcon,
  BookmarkIcon,
  LanguagesIcon,
  ShareIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { QURAN_DATA } from "../lib/quranData";

const SURAHS = QURAN_DATA;

interface WordTooltipProps {
  word: { arabic: string; transliteration: string; meaning: string };
  onClose: () => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
}

function WordTooltip({ word, onClose }: WordTooltipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.92 }}
      className="fixed z-50 glass-card-strong px-4 py-3 rounded-2xl shadow-xl"
      style={{
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -60%)",
        minWidth: 200,
        border: "1.5px solid var(--color-gold)",
        pointerEvents: "auto",
      }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Close tooltip"
      >
        <XIcon size={14} />
      </button>
      <p
        className="arabic-text text-2xl mb-1"
        style={{ color: "var(--color-gold)" }}
      >
        {word.arabic}
      </p>
      <p className="text-xs italic" style={{ color: "var(--color-emerald)" }}>
        {word.transliteration}
      </p>
      <p className="text-sm font-semibold mt-1">{word.meaning}</p>
    </motion.div>
  );
}

interface VerseCardProps {
  verse: (typeof QURAN_DATA)[0]["verses"][0];
  index: number;
  wordByWordMode: boolean;
  activeWord: {
    arabic: string;
    transliteration: string;
    meaning: string;
  } | null;
  setActiveWord: (
    w: { arabic: string; transliteration: string; meaning: string } | null,
  ) => void;
  activeWordRef: React.RefObject<HTMLButtonElement | null>;
}

function VerseCard({
  verse,
  index,
  wordByWordMode,
  activeWord,
  setActiveWord,
  activeWordRef,
}: VerseCardProps) {
  const hasWords = verse.words && verse.words.length > 0;

  function handleWordClick(word: {
    arabic: string;
    transliteration: string;
    meaning: string;
  }) {
    if (!wordByWordMode) return;
    setActiveWord(activeWord?.arabic === word.arabic ? null : word);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="glass-card p-6 md:p-8 relative overflow-hidden group"
      data-ocid={`quran.verse.item.${index + 1}`}
    >
      {/* Decorative shimmer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,168,76,0.04) 0%, transparent 60%)",
        }}
      />

      {/* Verse number badge */}
      <div className="flex justify-between items-start mb-5">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm animate-glow-pulse shrink-0"
          style={{
            background:
              "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
            color: "white",
            boxShadow: "0 2px 12px var(--gold-glow)",
          }}
        >
          {verse.verseNumber}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            data-ocid={`quran.bookmark.${index + 1}`}
            className="p-2 rounded-xl transition-smooth hover:scale-110"
            style={{ color: "var(--color-gold)" }}
            aria-label="Bookmark verse"
          >
            <BookmarkIcon size={18} />
          </button>
          <button
            type="button"
            data-ocid={`quran.share.${index + 1}`}
            className="p-2 rounded-xl transition-smooth hover:scale-110"
            style={{ color: "var(--color-emerald)" }}
            aria-label="Share verse"
          >
            <ShareIcon size={18} />
          </button>
        </div>
      </div>

      {/* Arabic text */}
      <div
        className="arabic-text mb-4 leading-loose"
        style={{ fontSize: "1.7rem", color: "#1a1a1a", textAlign: "right" }}
        dir="rtl"
      >
        {wordByWordMode && hasWords
          ? verse.words!.map((w, wi) => (
              <button
                key={`${w.arabic}-${wi}`}
                type="button"
                ref={
                  activeWord?.arabic === w.arabic
                    ? (activeWordRef as React.RefObject<HTMLButtonElement>)
                    : undefined
                }
                onClick={() => handleWordClick(w)}
                className="cursor-pointer rounded-md px-1 transition-all duration-200 hover:bg-yellow-100"
                style={{
                  color:
                    activeWord?.arabic === w.arabic
                      ? "var(--color-gold)"
                      : undefined,
                  textDecorationLine: wordByWordMode ? "underline" : undefined,
                  textDecorationStyle: "dotted",
                  textDecorationColor: "var(--color-gold)",
                  background: "none",
                  border: "none",
                  fontFamily: "inherit",
                  fontSize: "inherit",
                  padding: "0 2px",
                }}
              >
                {w.arabic}{" "}
              </button>
            ))
          : verse.arabicText}
      </div>

      {/* Gold divider */}
      <div className="divider-gold mb-4" />

      {/* Transliteration */}
      <p
        className="text-sm italic mb-2"
        style={{ color: "var(--color-emerald)" }}
      >
        {verse.transliteration}
      </p>

      {/* English */}
      <p className="text-base leading-relaxed" style={{ color: "#374151" }}>
        {verse.englishTranslation}
      </p>

      {/* Decorative Islamic motif */}
      <div
        className="absolute -bottom-3 right-4 text-4xl opacity-5 select-none pointer-events-none"
        style={{ fontFamily: "serif" }}
        aria-hidden="true"
      >
        ❋
      </div>
    </motion.div>
  );
}

export default function QuranPage() {
  const [selectedSurahIndex, setSelectedSurahIndex] = useState(0);
  const [wordByWordMode, setWordByWordMode] = useState(false);
  const [activeWord, setActiveWord] = useState<{
    arabic: string;
    transliteration: string;
    meaning: string;
  } | null>(null);
  const activeWordRef = useRef<HTMLButtonElement | null>(null);

  const surah = SURAHS[selectedSurahIndex];

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--color-pearl)" }}
      data-ocid="quran.page"
    >
      {/* Background decorative elements */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-[-8%] right-[-8%] w-80 h-80 rounded-full opacity-5 animate-spin-slow"
          style={{
            background:
              "radial-gradient(circle, var(--color-gold), transparent)",
          }}
        />
        <div
          className="absolute bottom-[-10%] left-[-10%] w-96 h-96 rounded-full opacity-5 animate-spin-reverse"
          style={{
            background:
              "radial-gradient(circle, var(--color-emerald), transparent)",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <BookOpenIcon size={28} style={{ color: "var(--color-gold)" }} />
            <h1 className="text-3xl md:text-4xl font-bold text-gold-gradient">
              Quran Reader
            </h1>
            <BookOpenIcon size={28} style={{ color: "var(--color-gold)" }} />
          </div>
          <p
            className="arabic-text text-4xl md:text-5xl mt-2"
            style={{ color: "var(--color-gold)" }}
          >
            الْقُرْآنُ الْكَرِيمُ
          </p>
          {/* Animated gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="h-1 rounded-full mx-auto mt-4"
            style={{
              maxWidth: 320,
              background:
                "linear-gradient(90deg, transparent, var(--color-gold), var(--color-emerald), var(--color-gold), transparent)",
            }}
          />
        </motion.div>

        {/* Surah selector tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-3 overflow-x-auto pb-2 mb-8 scrollbar-hide"
          role="tablist"
          aria-label="Surah selector"
        >
          {SURAHS.map((s, i) => {
            const isActive = i === selectedSurahIndex;
            return (
              <button
                key={s.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-ocid={`quran.surah.tab.${i + 1}`}
                onClick={() => {
                  setSelectedSurahIndex(i);
                  setActiveWord(null);
                }}
                className="relative shrink-0 px-5 py-3 rounded-2xl font-semibold transition-smooth text-sm"
                style={{
                  background: isActive
                    ? "rgba(201,168,76,0.12)"
                    : "rgba(255,255,255,0.6)",
                  border: isActive
                    ? "1.5px solid var(--color-gold)"
                    : "1px solid rgba(201,168,76,0.2)",
                  color: isActive ? "var(--color-gold)" : "#374151",
                  backdropFilter: "blur(12px)",
                }}
              >
                <span
                  className="arabic-sm block text-center"
                  style={{ fontSize: "1rem" }}
                >
                  {s.arabicName}
                </span>
                <span className="text-xs mt-0.5 block text-center opacity-75">
                  {s.englishName}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="surah-tab-indicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                    style={{ background: "var(--color-gold)" }}
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Bismillah */}
        <AnimatePresence mode="wait">
          <motion.div
            key={surah.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="glass-card-strong text-center py-8 px-6 mb-8"
          >
            <p
              className="arabic-text"
              style={{
                fontSize: "2.2rem",
                color: "var(--color-gold)",
                textShadow: "0 2px 20px var(--gold-glow)",
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <p
              className="mt-2 text-sm"
              style={{ color: "var(--color-emerald)" }}
            >
              In the name of Allah, the Most Gracious, the Most Merciful
            </p>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  background: "rgba(201,168,76,0.12)",
                  color: "var(--color-gold)",
                }}
              >
                {surah.englishName} • {surah.meaning} • {surah.totalVerses}{" "}
                Verses
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Word-by-word mode toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-end gap-3 mb-6"
        >
          <LanguagesIcon size={16} style={{ color: "var(--color-emerald)" }} />
          <span className="text-sm font-medium" style={{ color: "#374151" }}>
            Word-by-Word Mode
          </span>
          <button
            type="button"
            data-ocid="quran.word_by_word.toggle"
            role="switch"
            aria-checked={wordByWordMode}
            onClick={() => {
              setWordByWordMode((w) => !w);
              setActiveWord(null);
            }}
            className="relative w-12 h-6 rounded-full transition-smooth focus:outline-none"
            style={{
              background: wordByWordMode
                ? "var(--color-emerald)"
                : "rgba(0,0,0,0.15)",
            }}
          >
            <span
              className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300"
              style={{
                left: wordByWordMode ? "calc(100% - 1.375rem)" : "0.125rem",
              }}
            />
          </button>
        </motion.div>

        {/* Verses */}
        <AnimatePresence>
          {wordByWordMode && activeWord && (
            <WordTooltip
              word={activeWord}
              onClose={() => setActiveWord(null)}
              anchorRef={activeWordRef}
            />
          )}
        </AnimatePresence>

        <div className="space-y-6" data-ocid="quran.verse.list">
          <AnimatePresence mode="wait">
            {surah.verses.map((verse, i) => (
              <VerseCard
                key={`${surah.number}-${verse.verseNumber}`}
                verse={verse}
                index={i}
                wordByWordMode={wordByWordMode}
                activeWord={activeWord}
                setActiveWord={setActiveWord}
                activeWordRef={activeWordRef}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Decorative footer divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16 pb-8"
        >
          <div className="divider-gold mb-6" />
          <p
            className="arabic-text text-2xl"
            style={{ color: "var(--color-gold)", opacity: 0.6 }}
          >
            ۞
          </p>
        </motion.div>
      </div>
    </div>
  );
}
