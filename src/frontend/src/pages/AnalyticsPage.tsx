import { motion } from "motion/react";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAnalytics } from "../hooks/useBackend";

const YEAR = new Date().getFullYear();

const PRAYER_WEEK_DATA = [
  { day: "Mon", prayers: 5 },
  { day: "Tue", prayers: 4 },
  { day: "Wed", prayers: 5 },
  { day: "Thu", prayers: 3 },
  { day: "Fri", prayers: 5 },
  { day: "Sat", prayers: 4 },
  { day: "Sun", prayers: 5 },
];

const DHIKR_DATA = [
  { name: "SubhanAllah", value: 340, color: "var(--color-gold)" },
  { name: "Alhamdulillah", value: 280, color: "var(--color-emerald)" },
  { name: "Allahu Akbar", value: 310, color: "var(--color-sky)" },
  { name: "La ilaha illallah", value: 190, color: "#b89bcc" },
];

const ACHIEVEMENTS = [
  {
    id: "first-prayer",
    icon: "🕌",
    title: "First Prayer Logged",
    description: "Your journey begins",
    earned: true,
  },
  {
    id: "dhikr-100",
    icon: "📿",
    title: "100 Dhikr Club",
    description: "100 remembrances",
    earned: true,
  },
  {
    id: "consistent-week",
    icon: "🏆",
    title: "Consistent Week",
    description: "7 days on track",
    earned: true,
  },
  {
    id: "sunnah-streak",
    icon: "☀️",
    title: "Sunnah Streak",
    description: "5 consecutive days",
    earned: false,
  },
  {
    id: "quran-listener",
    icon: "📖",
    title: "Quran Listener",
    description: "50h of recitation",
    earned: false,
  },
  {
    id: "fajr-champion",
    icon: "🌅",
    title: "Fajr Champion",
    description: "30 Fajr prayers on time",
    earned: false,
  },
];

function AnimatedCounter({
  value,
  suffix = "",
}: { value: number; suffix?: string }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="text-4xl font-bold countdown-digit"
    >
      {value.toLocaleString()}
      {suffix}
    </motion.span>
  );
}

interface StatCardProps {
  icon: string;
  label: string;
  value: number;
  suffix?: string;
  delay?: number;
  color?: string;
}

function StatCard({
  icon,
  label,
  value,
  suffix,
  delay = 0,
  color,
}: StatCardProps) {
  return (
    <motion.div
      className="glass-card card-3d p-6 flex flex-col items-center gap-2"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 180 }}
      data-ocid={`analytics.${label.toLowerCase().replace(/\s+/g, "_")}_card`}
    >
      <span className="text-3xl">{icon}</span>
      <AnimatedCounter value={value} suffix={suffix} />
      <p className="text-sm text-center" style={{ color: color ?? "#888" }}>
        {label}
      </p>
    </motion.div>
  );
}

export default function AnalyticsPage() {
  const { data: analytics, isLoading } = useAnalytics("anonymous");

  const stats = useMemo(
    () => ({
      totalPrayers: analytics ? Number(analytics.totalPrayersLogged ?? 0) : 847,
      onTimePercent: analytics
        ? Math.round(
            (Number(analytics.prayersOnTime ?? 0) /
              Math.max(Number(analytics.totalPrayersLogged ?? 1), 1)) *
              100,
          )
        : 78,
      dhikrCount: analytics ? Number(analytics.totalDhikrCount ?? 0) : 12450,
      sunnahCompletions: analytics
        ? Number(analytics.totalSunnahCompletions ?? 0)
        : 234,
    }),
    [analytics],
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--color-pearl)" }}>
      {/* Floating particles */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        {["✦", "📿", "☽", "✦-2", "🌙"].map((s, i) => (
          <div
            key={s}
            className="absolute text-4xl opacity-5 animate-float"
            style={{
              left: `${i * 20 + 5}%`,
              top: `${(i % 3) * 28 + 8}%`,
              animationDelay: `${i * 1.3}s`,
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
          <div
            className="inline-block px-5 py-2 rounded-full text-sm font-semibold mb-4"
            style={{
              background:
                "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(27,107,58,0.15))",
              border: "1px solid rgba(201,168,76,0.4)",
              color: "var(--color-gold)",
            }}
          >
            🌟 Wrap {YEAR} — Your Year in Devotion
          </div>
          <h1 className="text-5xl font-bold text-gold-gradient mb-2">
            Spiritual Analytics
          </h1>
          <p
            className="arabic-text text-3xl"
            style={{ color: "var(--color-emerald)" }}
          >
            الإحصاءات الروحية
          </p>
          <div className="divider-gold w-48 mx-auto mt-4" />
        </motion.div>

        {/* Stats row */}
        <div className="max-w-5xl mx-auto px-4 mb-10">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="glass-card p-6 h-32 shimmer-bg rounded-2xl"
                  data-ocid="analytics.loading_state"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard
                icon="🕌"
                label="Prayers Logged"
                value={stats.totalPrayers}
                delay={0}
              />
              <StatCard
                icon="⏰"
                label="On Time"
                value={stats.onTimePercent}
                suffix="%"
                delay={0.1}
                color="var(--color-emerald)"
              />
              <StatCard
                icon="📿"
                label="Dhikr Count"
                value={stats.dhikrCount}
                delay={0.2}
                color="var(--color-sky)"
              />
              <StatCard
                icon="☀️"
                label="Sunnah Done"
                value={stats.sunnahCompletions}
                delay={0.3}
                color="var(--color-gold)"
              />
            </div>
          )}
        </div>

        {/* Charts row */}
        <div className="max-w-5xl mx-auto px-4 mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Prayer consistency AreaChart */}
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-gold-gradient">
              Prayer Consistency — This Week
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart
                data={PRAYER_WEEK_DATA}
                margin={{ top: 5, right: 10, left: -25, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="prayerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#1B6B3A" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(201,168,76,0.1)"
                />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 5]}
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
                />
                <Area
                  type="monotone"
                  dataKey="prayers"
                  stroke="#C9A84C"
                  strokeWidth={2.5}
                  fill="url(#prayerGrad)"
                  dot={{ fill: "#C9A84C", r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Dhikr PieChart */}
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold mb-4 text-gold-gradient">
              Dhikr Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={DHIKR_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  dataKey="value"
                  paddingAngle={3}
                >
                  {DHIKR_DATA.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(255,255,255,0.95)",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: 8,
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={10}
                  wrapperStyle={{ fontSize: 11, color: "#666" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Achievements */}
        <div className="max-w-5xl mx-auto px-4 mb-12">
          <motion.h2
            className="text-2xl font-bold text-center text-gold-gradient mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            🏆 Achievements
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((badge, i) => (
              <motion.div
                key={badge.id}
                className="glass-card card-3d p-5 flex flex-col items-center gap-3"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={
                  badge.earned
                    ? {
                        border: "1.5px solid rgba(201,168,76,0.5)",
                        boxShadow: "0 0 30px rgba(201,168,76,0.15)",
                      }
                    : {
                        opacity: 0.55,
                        filter: "grayscale(0.5)",
                      }
                }
                data-ocid={`analytics.achievement.${i + 1}`}
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${badge.earned ? "animate-glow-pulse" : ""}`}
                  style={
                    badge.earned
                      ? {
                          background:
                            "linear-gradient(135deg, #C9A84C, #E8C96D)",
                          boxShadow: "0 0 20px rgba(201,168,76,0.4)",
                        }
                      : {
                          background: "rgba(200,200,200,0.3)",
                        }
                  }
                >
                  {badge.icon}
                </div>
                <p
                  className="font-bold text-sm text-center"
                  style={{ color: badge.earned ? "#333" : "#aaa" }}
                >
                  {badge.title}
                </p>
                <p className="text-xs text-center" style={{ color: "#aaa" }}>
                  {badge.description}
                </p>
                {badge.earned && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      background: "rgba(27,107,58,0.15)",
                      color: "var(--color-emerald)",
                    }}
                  >
                    Earned ✓
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing verse */}
        <motion.div
          className="max-w-2xl mx-auto px-4 pb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div
            className="glass-card p-8"
            style={{ border: "1.5px solid rgba(201,168,76,0.4)" }}
          >
            <p
              className="arabic-text text-3xl mb-4"
              style={{ color: "var(--color-gold)" }}
              dir="rtl"
            >
              إِنَّ مَعَ الْعُسْرِ يُسْرًا
            </p>
            <p className="text-lg italic" style={{ color: "#444" }}>
              &ldquo;With hardship comes ease.&rdquo;
            </p>
            <p className="text-sm mt-2" style={{ color: "#aaa" }}>
              Surah Ash-Sharh 94:6
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
