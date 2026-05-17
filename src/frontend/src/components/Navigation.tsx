import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { path: "/", emoji: "🏠", label: "Home", arabic: "الرئيسية" },
  {
    path: "/prayer",
    emoji: "🕌",
    label: "Prayer Times",
    arabic: "أوقات الصلاة",
  },
  { path: "/tasbih", emoji: "📿", label: "Tasbih", arabic: "التسبيح" },
  { path: "/quran", emoji: "📖", label: "Quran", arabic: "القرآن الكريم" },
  {
    path: "/asma",
    emoji: "✨",
    label: "99 Names",
    arabic: "أسماء الله الحسنى",
  },
  { path: "/duas", emoji: "🤲", label: "Daily Duas", arabic: "الأدعية" },
  {
    path: "/calendar",
    emoji: "📅",
    label: "Calendar",
    arabic: "التقويم الهجري",
  },
  {
    path: "/tracker",
    emoji: "📊",
    label: "Prayer Tracker",
    arabic: "متابعة الصلوات",
  },
  { path: "/zakat", emoji: "⚡", label: "Zakat", arabic: "الزكاة" },
  { path: "/qibla", emoji: "🧭", label: "Qibla", arabic: "القبلة" },
  { path: "/hadith", emoji: "💬", label: "Hadith", arabic: "الحديث الشريف" },
  { path: "/mood", emoji: "❤️", label: "Mood Verses", arabic: "آيات القلب" },
  {
    path: "/sunnah",
    emoji: "⭐",
    label: "Sunnah Tracker",
    arabic: "السنة النبوية",
  },
  { path: "/nikah", emoji: "💍", label: "Nikah Guide", arabic: "النكاح" },
  {
    path: "/wellness",
    emoji: "🌸",
    label: "Women's Wellness",
    arabic: "صحة المرأة",
  },
  {
    path: "/beauty",
    emoji: "🌿",
    label: "Prophetic Beauty",
    arabic: "الجمال النبوي",
  },
  { path: "/analytics", emoji: "📈", label: "Analytics", arabic: "الإحصاءات" },
  {
    path: "/mental-health",
    emoji: "🧘",
    label: "Mental Health",
    arabic: "الصحة النفسية",
  },
  { path: "/ramadan", emoji: "🌙", label: "Ramadan", arabic: "رمضان" },
  { path: "/jummah", emoji: "🕋", label: "Jummah", arabic: "الجمعة" },
];

export default function Navigation() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full">
      {/* Logo area */}
      <div
        className="flex flex-col items-center gap-2 px-6 py-6"
        style={{ borderBottom: "1px solid rgba(201,168,76,0.2)" }}
      >
        <div className="relative w-16 h-16 flex items-center justify-center">
          {/* Outer ring */}
          <svg
            aria-hidden="true"
            role="presentation"
            className="absolute animate-spin-slow"
            width="64"
            height="64"
            viewBox="0 0 64 64"
          >
            <circle
              cx="32"
              cy="32"
              r="30"
              fill="none"
              stroke="rgba(201,168,76,0.3)"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <circle
              cx="32"
              cy="32"
              r="24"
              fill="none"
              stroke="rgba(27,107,58,0.25)"
              strokeWidth="0.5"
            />
          </svg>
          {/* Crescent */}
          <svg
            aria-hidden="true"
            role="presentation"
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            className="animate-breathe"
          >
            <path
              d="M22 7 A13 13 0 1 0 22 29 A9 9 0 1 1 22 7 Z"
              fill="#C9A84C"
            />
            <polygon
              points="28,5 29.5,9.5 34.5,9.5 30.5,12.2 32,16.7 28,14 24,16.7 25.5,12.2 21.5,9.5 26.5,9.5"
              fill="#C9A84C"
            />
          </svg>
        </div>
        <div className="text-center">
          <p
            className="text-xl font-bold leading-tight"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
            }}
          >
            نور الإسلام
          </p>
          <p
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "var(--color-emerald)" }}
          >
            Nur Al-Islam
          </p>
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? "active" : ""}`}
              style={{
                animationDelay: `${idx * 0.04}s`,
              }}
              data-ocid={`nav.${item.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
            >
              <span
                className="text-xl flex-shrink-0 transition-transform duration-200"
                style={{
                  filter: isActive
                    ? "drop-shadow(0 0 4px rgba(201,168,76,0.6))"
                    : undefined,
                }}
              >
                {item.emoji}
              </span>
              <div className="flex flex-col min-w-0">
                <span
                  className="text-sm font-semibold truncate"
                  style={{ color: isActive ? "var(--color-gold)" : "#374151" }}
                >
                  {item.label}
                </span>
                <span
                  className="text-[10px] truncate leading-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: isActive ? "var(--color-emerald)" : "#9ca3af",
                  }}
                >
                  {item.arabic}
                </span>
              </div>
              {isActive && (
                <span
                  className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0 animate-glow-pulse"
                  style={{ background: "var(--color-gold)" }}
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* Bottom blessing */}
      <div
        className="px-4 py-4 text-center"
        style={{ borderTop: "1px solid rgba(201,168,76,0.18)" }}
      >
        <p
          className="arabic-sm text-sm animate-breathe"
          style={{ color: "var(--color-gold)" }}
        >
          بارك الله فيكم
        </p>
        <p className="text-[10px] mt-0.5" style={{ color: "#9ca3af" }}>
          May Allah bless you
        </p>
      </div>
    </div>
  );
}
