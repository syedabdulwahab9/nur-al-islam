import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 2100);
    const doneTimer = setTimeout(() => onComplete(), 2500);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #FAFAF8 0%, #FFF8E8 40%, #F0FFF4 100%)",
        transition: "opacity 0.45s ease",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "all",
      }}
    >
      {/* Decorative sparkles */}
      {["a", "b", "c", "d", "e", "f", "g", "h"].map((id, i) => (
        <div
          key={id}
          className="absolute w-1.5 h-1.5 rounded-full animate-ping-gold"
          style={{
            background:
              i % 2 === 0 ? "var(--color-gold)" : "var(--color-emerald)",
            top: `${20 + Math.sin((i * Math.PI) / 4) * 38}%`,
            left: `${50 + Math.cos((i * Math.PI) / 4) * 30}%`,
            animationDelay: `${i * 0.18}s`,
            opacity: 0.7,
          }}
        />
      ))}

      <div className="flex flex-col items-center gap-6">
        {/* Bismillah */}
        <p
          className="arabic-text text-3xl md:text-4xl font-bold animate-fade-in-up text-center"
          style={{
            color: "var(--color-gold)",
            textShadow: "0 2px 20px rgba(201,168,76,0.3)",
            animationDelay: "0.1s",
            opacity: 0,
          }}
        >
          بسم الله الرحمن الرحيم
        </p>

        {/* Kaaba + star container */}
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* 8-pointed star behind */}
          <svg
            className="absolute inset-0 animate-spin-slow"
            width="160"
            height="160"
            viewBox="0 0 160 160"
            aria-hidden="true"
            role="presentation"
            style={{ opacity: 0.35 }}
          >
            <rect x="45" y="45" width="70" height="70" fill="#C9A84C" />
            <rect
              x="45"
              y="45"
              width="70"
              height="70"
              fill="#C9A84C"
              transform="rotate(45 80 80)"
            />
          </svg>

          {/* Outer glow ring */}
          <div
            className="absolute w-36 h-36 rounded-full animate-glow-pulse"
            style={{
              background: "transparent",
              border: "2px solid rgba(201,168,76,0.4)",
            }}
          />

          {/* Kaaba SVG */}
          <svg
            className="relative z-10 animate-breathe"
            width="80"
            height="90"
            viewBox="0 0 80 90"
            fill="none"
            aria-hidden="true"
            role="presentation"
          >
            {/* Main body */}
            <rect x="5" y="20" width="70" height="65" rx="2" fill="#1a1a1a" />
            {/* Gold band (Kiswa) top */}
            <rect x="5" y="20" width="70" height="14" rx="2" fill="#C9A84C" />
            {/* Door */}
            <rect x="28" y="48" width="24" height="37" rx="3" fill="#2a1a00" />
            {/* Door frame gold */}
            <rect
              x="26"
              y="46"
              width="28"
              height="41"
              rx="3"
              fill="none"
              stroke="#C9A84C"
              strokeWidth="1.5"
            />
            {/* Gold dots on band */}
            {[15, 30, 45, 55, 65].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="27"
                r="1.5"
                fill="#1a1a1a"
                opacity="0.8"
              />
            ))}
            {/* Maqam Ibrahim hint */}
            <rect
              x="32"
              y="8"
              width="16"
              height="10"
              rx="1"
              fill="#C9A84C"
              opacity="0.6"
            />
          </svg>
        </div>

        {/* Loading text */}
        <div className="flex flex-col items-center gap-2">
          <div
            className="text-sm font-semibold tracking-widest uppercase animate-shimmer px-6 py-2 rounded-full"
            style={{ color: "var(--color-emerald)" }}
          >
            Loading Your Spiritual Companion
          </div>
          {/* Progress dots */}
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full animate-breathe"
                style={{
                  background: "var(--color-gold)",
                  animationDelay: `${i * 0.3}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Arabic subtitle */}
        <p
          className="arabic-sm text-base animate-fade-in"
          style={{
            color: "var(--color-emerald)",
            animationDelay: "0.6s",
            opacity: 0,
          }}
        >
          مرحبًا بك في رحاب الإسلام
        </p>
      </div>
    </div>
  );
}
