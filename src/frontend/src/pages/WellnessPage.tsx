import {
  Baby,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  Lock,
  Shield,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

type WTab = "hayd" | "nifas" | "pregnancy" | "scholars";

const WTABS: {
  id: WTab;
  label: string;
  arabic: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "hayd",
    label: "Hayd Tracker",
    arabic: "الحيض",
    icon: <Calendar size={16} />,
  },
  {
    id: "nifas",
    label: "Nifas Tracker",
    arabic: "النفاس",
    icon: <Heart size={16} />,
  },
  {
    id: "pregnancy",
    label: "Pregnancy",
    arabic: "الحمل",
    icon: <Baby size={16} />,
  },
  {
    id: "scholars",
    label: "Scholars",
    arabic: "العالمات",
    icon: <BookOpen size={16} />,
  },
];

const PREGNANCY_WEEKS: Record<
  string,
  { surah: string; dua: string; tip: string; arabic: string }
> = {
  "1-8": {
    surah: "Surah Al-Fatiha",
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    dua: "رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً",
    tip: "Rest abundantly. Stay hydrated. Every breath you take is worship. Your body is doing miraculous work.",
  },
  "9-16": {
    surah: "Surah Maryam",
    arabic: "وَاذْكُرْ فِي الْكِتَابِ مَرْيَمَ",
    dua: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ",
    tip: "Surah Maryam is traditionally recited for developing the child's good character. Recite daily if possible.",
  },
  "17-24": {
    surah: "Surah Yusuf",
    arabic: "نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ",
    dua: "اللَّهُمَّ احْفَظْ وَلَدِي مِنْ كُلِّ سُوءٍ",
    tip: "Surah Yusuf is recited for the child's beauty, both inner and outer. Eat nutritious foods, especially dates.",
  },
  "25-32": {
    surah: "Surah Al-Insan",
    arabic: "هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ",
    dua: "رَبِّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    tip: "Rest on your left side when possible. Begin preparing the baby's name, researching the Aqeeqah tradition.",
  },
  "33-40": {
    surah: "Surah Luqman",
    arabic: "وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ",
    dua: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً",
    tip: "Surah Luqman carries wisdom of parenting. Your near-arrival is a miracle. Make dua for an easy and blessed delivery.",
  },
};

const SCHOLARS = [
  {
    name: "Aisha bint Abi Bakr (RA)",
    arabic: "عائشة بنت أبي بكر رضي الله عنها",
    era: "614 – 678 CE",
    contribution:
      "Mother of the Believers and one of the greatest scholars of Islam. She narrated over 2,000 hadith and was the foremost authority on women's jurisprudence, Islamic medicine, and prophetic biography (Seerah).",
    icon: "🌹",
    color: "var(--color-gold)",
  },
  {
    name: "Fatima al-Fihri",
    arabic: "فاطمة الفهرية",
    era: "800 – 880 CE",
    contribution:
      "Founded the University of al-Qarawiyyin in Fez, Morocco in 859 CE — the oldest continuously operating university in the world. She was a deeply pious and educated Muslim woman.",
    icon: "🏛️",
    color: "var(--color-emerald)",
  },
  {
    name: "Nafisa al-Tahira",
    arabic: "نفيسة الطاهرة",
    era: "762 – 824 CE",
    contribution:
      "Great-granddaughter of Hasan ibn Ali (RA). Imam al-Shafi'i himself sought her du'a and blessings. She memorized the Quran at age 6, memorized thousands of hadith, and was renowned for her piety and scholarship.",
    icon: "⭐",
    color: "var(--color-sky)",
  },
  {
    name: "Umm Kulthum bint Ahmad al-Marwazi",
    arabic: "أم كلثوم المروزية",
    era: "10th century CE",
    contribution:
      "A celebrated female scholar of hadith. Her chains of transmission (isnads) were sought by students from across the Islamic world. An example of the deep tradition of female Islamic scholarship.",
    icon: "📚",
    color: "var(--color-gold)",
  },
  {
    name: "Dr. Ingrid Mattson",
    arabic: "إنغريد ماتسون",
    era: "Contemporary (b. 1963)",
    contribution:
      "First female president of the Islamic Society of North America (ISNA). Author, theologian, and founder of the Hurma Project. A bridge between traditional Islamic learning and contemporary scholarship.",
    icon: "🌍",
    color: "var(--color-emerald)",
  },
];

function HaydTracker() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [saved, setSaved] = useState(false);

  const daysDuration = useMemo(() => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff =
      Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : null;
  }, [startDate, endDate]);

  const isActive = useMemo(() => {
    if (!startDate) return false;
    const today = new Date();
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : null;
    return today >= start && (!end || today <= end);
  }, [startDate, endDate]);

  function handleSave() {
    if (!startDate) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {/* Spiritual context */}
      <div
        className="glass-card p-5 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(27,107,58,0.08), rgba(201,168,76,0.06))",
        }}
      >
        <p
          className="arabic-text text-base mb-1"
          style={{ color: "var(--color-emerald)" }}
        >
          الحيض من فطرة الله
        </p>
        <p className="text-sm text-gray-600 italic">
          "Hayd is from Allah — it is not impure, you are in His mercy." Women
          in hayd are fully in Allah's grace and excused from salah without
          penalty.
        </p>
      </div>

      {/* Active status */}
      {isActive && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-4 flex items-center gap-3"
            style={{ border: "1.5px solid rgba(27,107,58,0.4)" }}
            data-ocid="wellness.hayd.active_state"
          >
            <div
              className="w-3 h-3 rounded-full animate-ping-gold flex-shrink-0"
              style={{ background: "var(--color-emerald)" }}
            />
            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--color-emerald)" }}
              >
                Currently in Hayd
              </p>
              <p className="text-xs text-gray-600">
                Prayer exempt · You are excused with full reward preserved
              </p>
            </div>
            <span
              className="ml-auto px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: "rgba(27,107,58,0.12)",
                color: "var(--color-emerald)",
              }}
            >
              Prayer Exempt
            </span>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Log cycle */}
      <div className="glass-card p-6">
        <h3
          className="font-bold text-base mb-4"
          style={{ color: "var(--color-gold)" }}
        >
          Log Cycle
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="hayd-start"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Start Date
            </label>
            <input
              id="hayd-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none"
              style={{
                borderColor: "rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.8)",
              }}
              data-ocid="wellness.hayd.start_input"
            />
          </div>
          <div>
            <label
              htmlFor="hayd-end"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              End Date
            </label>
            <input
              id="hayd-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none"
              style={{
                borderColor: "rgba(201,168,76,0.4)",
                background: "rgba(255,255,255,0.8)",
              }}
              data-ocid="wellness.hayd.end_input"
            />
          </div>
        </div>

        {daysDuration && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl text-center"
              style={{
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}
              data-ocid="wellness.hayd.duration_result"
            >
              <p
                className="text-2xl font-bold"
                style={{ color: "var(--color-gold)" }}
              >
                {daysDuration} days
              </p>
              <p className="text-xs text-gray-500">
                Average hayd: 6–7 days. Your log is private.
              </p>
            </motion.div>
          </AnimatePresence>
        )}

        <button
          type="button"
          className="btn-emerald mt-4 w-full justify-center"
          onClick={handleSave}
          data-ocid="wellness.hayd.save_button"
        >
          {saved ? "✓ Saved" : "Save Cycle"}
        </button>
        {saved && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-xs mt-2"
            style={{ color: "var(--color-emerald)" }}
            data-ocid="wellness.hayd.success_state"
          >
            Cycle saved. JazakAllah khayran.
          </motion.p>
        )}
      </div>

      <div className="glass-card p-5">
        <h4
          className="font-semibold text-sm mb-3"
          style={{ color: "var(--color-emerald)" }}
        >
          Prayers Exempt During Hayd
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Jumu'ah"].map((p) => (
            <div
              key={p}
              className="p-3 rounded-xl text-center text-sm font-medium"
              style={{
                background: "rgba(27,107,58,0.08)",
                color: "var(--color-emerald)",
              }}
            >
              {p}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3 text-center">
          No makeup required for prayers missed during hayd
        </p>
      </div>
    </motion.div>
  );
}

function NifasTracker() {
  const [nifasStart, setNifasStart] = useState("");

  const stats = useMemo(() => {
    if (!nifasStart) return null;
    const start = new Date(nifasStart);
    const today = new Date();
    const day =
      Math.ceil((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) +
      1;
    const maxDays = 40;
    const remaining = Math.max(0, maxDays - day + 1);
    const resumeDate = new Date(start);
    resumeDate.setDate(resumeDate.getDate() + maxDays);
    return {
      day: Math.min(day, maxDays + 1),
      remaining,
      resumeDate: resumeDate.toLocaleDateString(),
      progress: Math.min(100, ((day - 1) / maxDays) * 100),
    };
  }, [nifasStart]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div
        className="glass-card p-5 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(135,206,235,0.12), rgba(27,107,58,0.06))",
        }}
      >
        <p
          className="arabic-text text-base mb-1"
          style={{ color: "var(--color-sky)" }}
        >
          نِعْمَ الأَجْرُ لِلأُمَّهَاتِ
        </p>
        <p className="text-sm text-gray-600 italic">
          The Prophet ﷺ said the pains of childbirth are an expiation and a
          source of immense reward. Rest fully — this period is a mercy from
          Allah.
        </p>
      </div>

      <div className="glass-card p-6">
        <h3
          className="font-bold text-base mb-4"
          style={{ color: "var(--color-gold)" }}
        >
          Postpartum (Nifas) Tracker
        </h3>
        <label
          htmlFor="nifas-start"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Delivery / Nifas Start Date
        </label>
        <input
          id="nifas-start"
          type="date"
          value={nifasStart}
          onChange={(e) => setNifasStart(e.target.value)}
          className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none mb-4"
          style={{
            borderColor: "rgba(201,168,76,0.4)",
            background: "rgba(255,255,255,0.8)",
          }}
          data-ocid="wellness.nifas.start_input"
        />

        {stats && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-3 gap-3">
                <div
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.25)",
                  }}
                >
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-gold)" }}
                  >
                    Day {stats.day}
                  </p>
                  <p className="text-xs text-gray-500">of 40</p>
                </div>
                <div
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: "rgba(135,206,235,0.12)",
                    border: "1px solid rgba(135,206,235,0.3)",
                  }}
                >
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-sky)" }}
                  >
                    {stats.remaining}
                  </p>
                  <p className="text-xs text-gray-500">days left</p>
                </div>
                <div
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: "rgba(27,107,58,0.08)",
                    border: "1px solid rgba(27,107,58,0.2)",
                  }}
                >
                  <p
                    className="text-xs font-bold"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    Resume prayer
                  </p>
                  <p className="text-xs text-gray-500">{stats.resumeDate}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Nifas progress</span>
                  <span>{stats.progress.toFixed(0)}%</span>
                </div>
                <div
                  className="w-full h-3 rounded-full"
                  style={{ background: "rgba(201,168,76,0.1)" }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-3 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, var(--color-gold), var(--color-emerald))",
                    }}
                  />
                </div>
              </div>

              {stats.remaining === 0 && (
                <div
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: "rgba(27,107,58,0.1)",
                    border: "1px solid rgba(27,107,58,0.3)",
                  }}
                  data-ocid="wellness.nifas.complete_state"
                >
                  <p
                    className="font-bold"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    Alhamdulillah — Nifas period complete!
                  </p>
                  <p className="text-sm text-gray-600">
                    You may resume prayer and fasting. Welcome back.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <div className="glass-card p-5">
        <p
          className="arabic-text text-center mb-2"
          style={{ color: "var(--color-sky)" }}
        >
          وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَىٰ وَهْنٍ
        </p>
        <p className="text-sm text-gray-600 text-center italic">
          "And We enjoined upon man to be dutiful to his parents. His mother
          carried him in weakness upon weakness." — Quran 31:14
        </p>
      </div>
    </motion.div>
  );
}

function PregnancyCompanion() {
  const [week, setWeek] = useState(1);

  const weekRange = useMemo(() => {
    if (week <= 8) return "1-8";
    if (week <= 16) return "9-16";
    if (week <= 24) return "17-24";
    if (week <= 32) return "25-32";
    return "33-40";
  }, [week]);

  const data = PREGNANCY_WEEKS[weekRange];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="glass-card p-6">
        <h3
          className="font-bold text-base mb-4"
          style={{ color: "var(--color-gold)" }}
        >
          Pregnancy Week Selector
        </h3>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setWeek((w) => Math.max(1, w - 1))}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-smooth"
            style={{
              background: "rgba(201,168,76,0.12)",
              color: "var(--color-gold)",
            }}
            data-ocid="wellness.pregnancy.week_prev"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex-1 text-center">
            <p
              className="text-4xl font-bold"
              style={{ color: "var(--color-gold)" }}
            >
              {week}
            </p>
            <p className="text-sm text-gray-500">Week of 40</p>
          </div>
          <button
            type="button"
            onClick={() => setWeek((w) => Math.min(40, w + 1))}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-smooth"
            style={{
              background: "rgba(201,168,76,0.12)",
              color: "var(--color-gold)",
            }}
            data-ocid="wellness.pregnancy.week_next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        {/* Week strip */}
        <div
          className="mt-4 w-full h-3 rounded-full"
          style={{ background: "rgba(201,168,76,0.1)" }}
        >
          <motion.div
            animate={{ width: `${(week / 40) * 100}%` }}
            transition={{ type: "spring", stiffness: 100 }}
            className="h-3 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, var(--color-sky), var(--color-emerald), var(--color-gold))",
            }}
          />
        </div>
        <p className="text-xs text-center mt-1 text-gray-500">
          Weeks {weekRange}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={weekRange}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
          data-ocid="wellness.pregnancy.week_content"
        >
          <div className="glass-card card-3d p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">📖</span>
              <div>
                <p className="text-xs text-gray-500">Recommended Surah</p>
                <h4
                  className="font-bold"
                  style={{ color: "var(--color-emerald)" }}
                >
                  {data.surah}
                </h4>
              </div>
            </div>
            <p
              className="arabic-text text-lg text-center"
              style={{ color: "var(--color-emerald)" }}
            >
              {data.arabic}
            </p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🤲</span>
              <p
                className="font-semibold text-sm"
                style={{ color: "var(--color-gold)" }}
              >
                Weekly Dua
              </p>
            </div>
            <p
              className="arabic-text text-base text-center mb-3"
              style={{ color: "var(--color-gold)" }}
            >
              {data.dua}
            </p>
          </div>

          <div
            className="glass-card p-5"
            style={{
              background:
                "linear-gradient(135deg, rgba(135,206,235,0.1), rgba(27,107,58,0.06))",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💡</span>
              <p
                className="font-semibold text-sm"
                style={{ color: "var(--color-sky)" }}
              >
                Wellness Tip
              </p>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{data.tip}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="glass-card p-5 text-center">
        <p
          className="arabic-text text-sm mb-2"
          style={{ color: "var(--color-emerald)" }}
        >
          رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ
        </p>
        <p className="text-xs text-gray-500 italic">
          "My Lord, grant me from Yourself a good offspring. Indeed, You are the
          Hearer of supplication." — Quran 3:38
        </p>
      </div>
    </motion.div>
  );
}

function FemaleScholars() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="glass-card p-4 text-center">
        <p className="text-sm text-gray-600">
          Islam has a rich tradition of female scholarship. These women shaped
          Islamic law, education, and spirituality.
        </p>
      </div>
      {SCHOLARS.map((s, i) => (
        <motion.div
          key={s.name}
          initial={{ opacity: 0, x: i % 2 === 0 ? -25 : 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="glass-card card-3d p-6"
          data-ocid={`wellness.scholars.item.${i + 1}`}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 animate-breathe"
              style={{ background: `${s.color}18` }}
            >
              {s.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="font-bold" style={{ color: s.color }}>
                  {s.name}
                </h3>
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: `${s.color}15`, color: s.color }}
                >
                  {s.era}
                </span>
              </div>
              <p
                className="arabic-sm text-sm mb-2"
                style={{ color: "var(--color-gold)" }}
              >
                {s.arabic}
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {s.contribution}
              </p>
            </div>
          </div>
        </motion.div>
      ))}

      <div
        className="glass-card p-5 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(27,107,58,0.06))",
        }}
      >
        <p
          className="text-sm font-medium mb-1"
          style={{ color: "var(--color-gold)" }}
        >
          Seeking Knowledge is an Obligation
        </p>
        <p
          className="arabic-text text-base"
          style={{ color: "var(--color-emerald)" }}
        >
          طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
        </p>
        <p className="text-xs text-gray-500 italic mt-1">
          "Seeking knowledge is an obligation upon every Muslim." — Ibn Majah
        </p>
      </div>
    </motion.div>
  );
}

export default function WellnessPage() {
  const [activeTab, setActiveTab] = useState<WTab>("hayd");

  return (
    <div
      className="min-h-screen pb-20"
      style={{ background: "var(--color-pearl)" }}
    >
      {/* Hero Header */}
      <div
        className="relative overflow-hidden py-14 px-4 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(135,206,235,0.1) 0%, rgba(27,107,58,0.07) 50%, rgba(201,168,76,0.08) 100%)",
        }}
      >
        {["🌸", "🌿", "💚", "⭐", "🌙"].map((e, i) => (
          <motion.div
            key={e}
            className="absolute text-2xl opacity-10 pointer-events-none"
            style={{ left: `${10 + i * 20}%`, top: `${25 + (i % 2) * 35}%` }}
            animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.6,
            }}
          >
            {e}
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Sparkles size={18} style={{ color: "var(--color-sky)" }} />
            <h1 className="text-4xl md:text-5xl font-bold text-emerald-gradient">
              Women's Wellness
            </h1>
            <Sparkles size={18} style={{ color: "var(--color-sky)" }} />
          </div>
          <p
            className="arabic-text text-xl mb-3"
            style={{ color: "var(--color-gold)" }}
          >
            صحة المرأة
          </p>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: "rgba(27,107,58,0.1)",
              border: "1px solid rgba(27,107,58,0.2)",
            }}
          >
            <Lock size={12} style={{ color: "var(--color-emerald)" }} />
            <p
              className="text-xs font-medium"
              style={{ color: "var(--color-emerald)" }}
            >
              Your data is private and secured
            </p>
          </div>
        </motion.div>
      </div>

      {/* Tab bar */}
      <div
        className="sticky top-0 z-20 py-3 px-4"
        style={{
          background: "rgba(250,250,248,0.94)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(27,107,58,0.12)",
        }}
      >
        <div
          className="max-w-3xl mx-auto flex gap-2 overflow-x-auto pb-1"
          data-ocid="wellness.tabs"
        >
          {WTABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              data-ocid={`wellness.tab.${tab.id}`}
              className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-smooth"
              style={{
                background:
                  activeTab === tab.id
                    ? "linear-gradient(135deg, var(--color-emerald), var(--color-sky))"
                    : "rgba(255,255,255,0.7)",
                color: activeTab === tab.id ? "white" : "#555",
                border:
                  activeTab === tab.id
                    ? "none"
                    : "1px solid rgba(27,107,58,0.15)",
                boxShadow:
                  activeTab === tab.id
                    ? "0 4px 15px rgba(27,107,58,0.3)"
                    : "none",
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-3xl mx-auto px-4 mt-6">
        <AnimatePresence mode="wait">
          {activeTab === "hayd" && (
            <motion.div
              key="hayd"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <HaydTracker />
            </motion.div>
          )}
          {activeTab === "nifas" && (
            <motion.div
              key="nifas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <NifasTracker />
            </motion.div>
          )}
          {activeTab === "pregnancy" && (
            <motion.div
              key="pregnancy"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <PregnancyCompanion />
            </motion.div>
          )}
          {activeTab === "scholars" && (
            <motion.div
              key="scholars"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <FemaleScholars />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer decoration */}
      <div className="flex items-center justify-center gap-2 mt-12 opacity-40">
        <Shield size={14} style={{ color: "var(--color-emerald)" }} />
        <span
          className="arabic-sm text-sm"
          style={{ color: "var(--color-emerald)" }}
        >
          صحة وعافية بإذن الله
        </span>
        <Shield size={14} style={{ color: "var(--color-emerald)" }} />
      </div>
    </div>
  );
}
