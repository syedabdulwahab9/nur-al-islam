import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Verse {
  arabic: string;
  translation: string;
  reference: string;
  reflection: string;
}

interface Mood {
  id: string;
  emoji: string;
  name: string;
  description: string;
  color: string;
  glow: string;
  bg: string;
  verses: Verse[];
}

const MOODS: Mood[] = [
  {
    id: "happy",
    emoji: "😊",
    name: "Happy",
    description: "Gratitude in joy",
    color: "#C9A84C",
    glow: "rgba(201,168,76,0.4)",
    bg: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(232,201,109,0.12))",
    verses: [
      {
        arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
        translation:
          "So remember Me; I will remember you. And be grateful to Me and do not deny Me.",
        reference: "Surah Al-Baqarah 2:152",
        reflection:
          "True happiness multiplies when we anchor it in gratitude to Allah.",
      },
      {
        arabic: "لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        translation:
          "If you are grateful, I will surely increase you in favor.",
        reference: "Surah Ibrahim 14:7",
        reflection: "Gratitude is the key that unlocks even greater blessings.",
      },
      {
        arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
        translation:
          "And your Lord is going to give you, and you will be satisfied.",
        reference: "Surah Ad-Duha 93:5",
        reflection:
          "Allah's gifts are immeasurable — your happiness is a promise fulfilled.",
      },
    ],
  },
  {
    id: "stressed",
    emoji: "😓",
    name: "Stressed",
    description: "Find relief in faith",
    color: "#5b9bd5",
    glow: "rgba(91,155,213,0.4)",
    bg: "linear-gradient(135deg, rgba(91,155,213,0.08), rgba(135,206,235,0.12))",
    verses: [
      {
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation:
          "For indeed, with hardship will be ease. Indeed, with hardship will be ease.",
        reference: "Surah Ash-Sharh 94:5-6",
        reflection:
          "Allah repeats this twice — hardship is singular, but ease is promised twice.",
      },
      {
        arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        translation: "Allah does not burden a soul beyond that it can bear.",
        reference: "Surah Al-Baqarah 2:286",
        reflection:
          "You were given this trial because Allah knows you can carry it.",
      },
      {
        arabic: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
        translation:
          "Whoever relies upon Allah — then He is sufficient for him.",
        reference: "Surah At-Talaq 65:3",
        reflection: "Release the weight of control. Allah is your anchor.",
      },
    ],
  },
  {
    id: "anxious",
    emoji: "😰",
    name: "Anxious",
    description: "Calm through remembrance",
    color: "#9b87c9",
    glow: "rgba(155,135,201,0.4)",
    bg: "linear-gradient(135deg, rgba(155,135,201,0.08), rgba(180,160,220,0.12))",
    verses: [
      {
        arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        translation: "Verily, in the remembrance of Allah do hearts find rest.",
        reference: "Surah Ar-Ra'd 13:28",
        reflection:
          "The antidote to anxiety lives in your tongue — say: Allahu Akbar.",
      },
      {
        arabic: "وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ",
        translation:
          "And We will surely test you with something of fear and hunger... but give good tidings to the patient.",
        reference: "Surah Al-Baqarah 2:155-157",
        reflection:
          "Your anxiety is acknowledged by Allah — He has not forgotten you.",
      },
      {
        arabic: "وَأَطِيعُوا اللَّهَ وَرَسُولَهُ وَلَا تَنَازَعُوا فَتَفْشَلُوا",
        translation:
          "Obey Allah and His Messenger and do not dispute and lose courage. Indeed, Allah is with the patient.",
        reference: "Surah Al-Anfal 8:46",
        reflection: "Stillness and obedience quiet the storm within.",
      },
    ],
  },
  {
    id: "grateful",
    emoji: "🤲",
    name: "Grateful",
    description: "Overflow with thankfulness",
    color: "#1B6B3A",
    glow: "rgba(27,107,58,0.4)",
    bg: "linear-gradient(135deg, rgba(27,107,58,0.08), rgba(45,143,80,0.12))",
    verses: [
      {
        arabic: "لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        translation:
          "If you are grateful, I will surely increase you in favor.",
        reference: "Surah Ibrahim 14:7",
        reflection: "Gratitude is the most powerful prayer you can offer.",
      },
      {
        arabic: "وَإِنْ تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا",
        translation:
          "And if you should count the favors of Allah, you could not enumerate them.",
        reference: "Surah An-Nahl 16:18",
        reflection: "Your gratitude is just a drop in an ocean of gifts.",
      },
      {
        arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
        translation: "So which of the favors of your Lord would you deny?",
        reference: "Surah Ar-Rahman 55:13",
        reflection:
          "Look around — every breath is a gift. Be the one who says: Alhamdulillah.",
      },
    ],
  },
  {
    id: "sad",
    emoji: "😢",
    name: "Sad",
    description: "Healing through hope",
    color: "#5b9bd5",
    glow: "rgba(91,155,213,0.4)",
    bg: "linear-gradient(135deg, rgba(91,155,213,0.08), rgba(135,206,235,0.12))",
    verses: [
      {
        arabic: "لَا تَيْأَسُوا مِنْ رَوْحِ اللَّهِ",
        translation: "Do not despair of relief from Allah.",
        reference: "Surah Yusuf 12:87",
        reflection:
          "Even in the darkest valley, Allah's mercy is preparing a dawn.",
      },
      {
        arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ",
        translation:
          "Say: O My servants who have transgressed — do not despair of the mercy of Allah.",
        reference: "Surah Az-Zumar 39:53",
        reflection:
          "No matter how deep the sorrow, Allah's mercy is deeper still.",
      },
      {
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "For indeed, with hardship will be ease.",
        reference: "Surah Ash-Sharh 94:5",
        reflection: "Your tears are not wasted. Every drop is known to Allah.",
      },
    ],
  },
  {
    id: "hopeful",
    emoji: "🌟",
    name: "Hopeful",
    description: "Lean into possibility",
    color: "#C9A84C",
    glow: "rgba(201,168,76,0.4)",
    bg: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(245,233,200,0.15))",
    verses: [
      {
        arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنْفُسِهِمْ",
        translation:
          "Indeed, Allah will not change the condition of a people until they change what is in themselves.",
        reference: "Surah Ar-Ra'd 13:11",
        reflection:
          "Hope is a seed. Plant it with action and water it with dua.",
      },
      {
        arabic: "لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ",
        translation: "Do not despair of the mercy of Allah.",
        reference: "Surah Az-Zumar 39:53",
        reflection:
          "Hope is not naivety — it is certainty in Allah's infinite mercy.",
      },
      {
        arabic: "يَا أَيُّهَا الْإِنْسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ",
        translation:
          "O mankind, indeed you are laboring toward your Lord with exertion — and you will meet Him.",
        reference: "Surah Al-Inshiqaq 84:6",
        reflection: "Every step forward in hope brings you closer to Him.",
      },
    ],
  },
  {
    id: "lonely",
    emoji: "🤍",
    name: "Lonely",
    description: "Never alone with Allah",
    color: "#87CEEB",
    glow: "rgba(135,206,235,0.4)",
    bg: "linear-gradient(135deg, rgba(135,206,235,0.1), rgba(184,228,245,0.15))",
    verses: [
      {
        arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ",
        translation:
          "And when My servants ask you concerning Me — indeed I am near.",
        reference: "Surah Al-Baqarah 2:186",
        reflection:
          "You are never truly alone — Allah is closer than your own heartbeat.",
      },
      {
        arabic: "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ",
        translation: "And We are closer to him than his jugular vein.",
        reference: "Surah Qaf 50:16",
        reflection:
          "Intimacy with Allah is not earned by perfection — it is gifted to the sincere.",
      },
      {
        arabic: "مَا يَكُونُ مِنْ نَجْوَىٰ ثَلَاثَةٍ إِلَّا هُوَ رَابِعُهُمْ",
        translation:
          "There is no private conversation of three but that He is the fourth of them.",
        reference: "Surah Al-Mujadila 58:7",
        reflection:
          "In every room, every moment, Allah is present and fully aware of you.",
      },
    ],
  },
  {
    id: "angry",
    emoji: "😤",
    name: "Angry",
    description: "Transform anger to wisdom",
    color: "#d05a3a",
    glow: "rgba(208,90,58,0.35)",
    bg: "linear-gradient(135deg, rgba(208,90,58,0.07), rgba(220,130,100,0.1))",
    verses: [
      {
        arabic:
          "الَّذِينَ يُنْفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ",
        translation:
          "Those who spend in ease and adversity, and who restrain anger, and who pardon people — Allah loves the doers of good.",
        reference: "Surah Al-Imran 3:134",
        reflection:
          "Swallowing anger for Allah's sake is one of the highest acts of worship.",
      },
      {
        arabic: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ",
        translation: "Repel evil with that which is better.",
        reference: "Surah Fussilat 41:34",
        reflection:
          "Your response in anger defines your character more than any other moment.",
      },
      {
        arabic:
          "وَإِنْ عَاقَبْتُمْ فَعَاقِبُوا بِمِثْلِ مَا عُوقِبْتُمْ بِهِ وَلَئِنْ صَبَرْتُمْ لَهُوَ خَيْرٌ لِلصَّابِرِينَ",
        translation:
          "And if you respond, respond proportionally. But if you are patient — it is better for the patient.",
        reference: "Surah An-Nahl 16:126",
        reflection: "Patience in anger is the summit of spiritual strength.",
      },
    ],
  },
];

export default function MoodVersesPage() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [verseIndex, setVerseIndex] = useState(0);
  const [_verseDir, setVerseDir] = useState(0);

  const selectMood = (mood: Mood) => {
    setSelectedMood(mood);
    setVerseIndex(0);
  };

  const nextVerse = () => {
    if (!selectedMood) return;
    setVerseDir(1);
    setVerseIndex((i) => (i + 1) % selectedMood.verses.length);
  };

  const currentVerse = selectedMood ? selectedMood.verses[verseIndex] : null;

  return (
    <div
      className="min-h-screen"
      style={{
        background: selectedMood ? selectedMood.bg : "var(--color-pearl)",
        transition: "background 0.6s ease",
      }}
    >
      {/* Floating glows */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        {selectedMood && (
          <motion.div
            key={selectedMood.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{
              background: `radial-gradient(ellipse at center, ${selectedMood.glow} 0%, transparent 65%)`,
              pointerEvents: "none",
            }}
          />
        )}
        {["✦-1", "☽", "✦-2"].map((s, i) => (
          <div
            key={s}
            className="absolute text-5xl opacity-5 animate-float"
            style={{
              left: `${i * 35 + 10}%`,
              top: `${i * 25 + 5}%`,
              animationDelay: `${i * 1.5}s`,
            }}
          >
            {s}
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
            Verses for Your Heart
          </h1>
          <p
            className="arabic-text text-3xl"
            style={{ color: "var(--color-emerald)" }}
          >
            آيات لقلبك
          </p>
          <div className="divider-gold w-48 mx-auto mt-4" />
          <p
            className="mt-4 text-sm max-w-lg mx-auto"
            style={{ color: "#666", lineHeight: 1.8 }}
          >
            &ldquo;Allah's words are healing for what is in the hearts.&rdquo; —
            Surah Yunus 10:57
          </p>
        </motion.div>

        {/* Mood grid */}
        <div className="max-w-4xl mx-auto px-4 mb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {MOODS.map((mood, i) => (
              <motion.button
                type="button"
                key={mood.id}
                onClick={() => selectMood(mood)}
                className="glass-card card-3d p-5 flex flex-col items-center gap-2 cursor-pointer transition-smooth"
                style={
                  selectedMood?.id === mood.id
                    ? {
                        border: `2px solid ${mood.color}`,
                        boxShadow: `0 0 30px ${mood.glow}, 0 8px 25px rgba(0,0,0,0.08)`,
                        transform: "scale(1.04)",
                      }
                    : {}
                }
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05, boxShadow: `0 0 25px ${mood.glow}` }}
                whileTap={{ scale: 0.97 }}
                data-ocid={`mood.${mood.id}_tab`}
              >
                <span className="text-4xl">{mood.emoji}</span>
                <span
                  className="font-bold text-sm"
                  style={{ color: mood.color }}
                >
                  {mood.name}
                </span>
                <span className="text-xs text-center" style={{ color: "#888" }}>
                  {mood.description}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Verse display */}
        <AnimatePresence mode="wait">
          {selectedMood && currentVerse && (
            <motion.div
              key={selectedMood.id + verseIndex}
              className="max-w-3xl mx-auto px-4 pb-16"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div
                className="glass-card-strong p-8 relative"
                style={{
                  border: `1.5px solid ${selectedMood.color}40`,
                  boxShadow: `0 0 60px ${selectedMood.glow}, 0 20px 50px rgba(0,0,0,0.07)`,
                }}
              >
                {/* Corner accents */}
                {[
                  "top-3 left-3",
                  "top-3 right-3",
                  "bottom-3 left-3",
                  "bottom-3 right-3",
                ].map((pos) => (
                  <div
                    key={pos}
                    className={`absolute ${pos} w-5 h-5 rounded-full opacity-50`}
                    style={{ background: selectedMood.color }}
                  />
                ))}

                {/* Mood label */}
                <div className="text-center mb-6">
                  <span className="text-5xl">{selectedMood.emoji}</span>
                  <p
                    className="mt-2 text-sm font-semibold"
                    style={{ color: selectedMood.color }}
                  >
                    Verse for the {selectedMood.name} Heart
                  </p>
                </div>

                {/* Arabic */}
                <div className="text-center mb-6" dir="rtl">
                  <p
                    className="arabic-text text-3xl leading-loose"
                    style={{
                      color: "var(--color-gold)",
                      textShadow: "0 0 30px rgba(201,168,76,0.35)",
                    }}
                  >
                    {currentVerse.arabic}
                  </p>
                </div>

                <div className="divider-gold mb-6" />

                {/* Reference badge */}
                <div className="text-center mb-4">
                  <span
                    className="inline-block px-4 py-1.5 rounded-full text-sm font-bold"
                    style={{
                      background: `${selectedMood.color}22`,
                      color: selectedMood.color,
                      border: `1px solid ${selectedMood.color}44`,
                    }}
                  >
                    {currentVerse.reference}
                  </span>
                </div>

                {/* Translation */}
                <p
                  className="text-center text-lg italic mb-5"
                  style={{ color: "#333", lineHeight: 1.9 }}
                >
                  &ldquo;{currentVerse.translation}&rdquo;
                </p>

                {/* Reflection */}
                <div
                  className="glass-card p-4 mb-6"
                  style={{ background: `${selectedMood.color}0a` }}
                >
                  <p
                    className="text-sm text-center"
                    style={{
                      color: "#555",
                      lineHeight: 1.8,
                      fontStyle: "italic",
                    }}
                  >
                    ✦ {currentVerse.reflection}
                  </p>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "#aaa" }}>
                    {verseIndex + 1} / {selectedMood.verses.length}
                  </span>
                  <motion.button
                    type="button"
                    className="btn-gold"
                    onClick={nextVerse}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    data-ocid="mood.next_verse_button"
                  >
                    Another Verse ✨
                  </motion.button>
                  <span className="text-xs" style={{ color: "#aaa" }}>
                    {selectedMood.verses.length - verseIndex - 1} more
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!selectedMood && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-lg" style={{ color: "#aaa" }}>
              ☝️ Select how you are feeling above
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
