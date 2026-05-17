import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import IslamicPattern from "./IslamicPattern";
import Navigation from "./Navigation";
import ParticleCanvas from "./ParticleCanvas";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div
      className="relative min-h-screen"
      style={{ background: "var(--color-pearl)" }}
    >
      {/* Fixed background layers */}
      <ParticleCanvas />
      <IslamicPattern />

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-[280px] z-20 glass-sidebar">
        <Navigation />
      </aside>

      {/* Mobile top header */}
      <header
        className="lg:hidden fixed top-0 left-0 right-0 z-20 h-14 flex items-center justify-between px-4"
        style={{
          background: "rgba(255,255,255,0.90)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.25)",
          boxShadow: "0 2px 12px rgba(201,168,76,0.08)",
        }}
      >
        <div className="flex items-center gap-2">
          {/* Crescent + Star logo */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            role="presentation"
          >
            <path
              d="M18 8 A10 10 0 1 0 18 20 A7 7 0 1 1 18 8 Z"
              fill="#C9A84C"
              className="animate-breathe"
            />
            <polygon
              points="22,4 23.2,7.6 27,7.6 24,9.8 25.2,13.4 22,11.2 18.8,13.4 20,9.8 17,7.6 20.8,7.6"
              fill="#C9A84C"
              className="animate-float-slow"
            />
          </svg>
          <span
            className="font-bold text-base"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
            }}
          >
            نور الإسلام
          </span>
        </div>
        <span
          className="text-xs font-medium"
          style={{ color: "var(--color-emerald)" }}
        >
          Nur Al-Islam
        </span>
      </header>

      {/* Main content */}
      <main className="relative z-10 lg:ml-[280px] pt-14 lg:pt-0 pb-20 lg:pb-0 min-h-screen">
        <div className="p-4 lg:p-6">{children}</div>
      </main>

      {/* Mobile bottom navigation */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-20 flex items-center justify-around h-16 px-2"
        style={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(201,168,76,0.25)",
          boxShadow: "0 -4px 20px rgba(201,168,76,0.1)",
        }}
      >
        <MobileNavItem href="/" emoji="🏠" label="Home" />
        <MobileNavItem href="/prayer" emoji="🕌" label="Prayer" />
        <MobileNavItem href="/tasbih" emoji="📿" label="Tasbih" />
        <MobileNavItem href="/quran" emoji="📖" label="Quran" />
        <MobileNavItem href="/asma" emoji="✨" label="Names" />
      </nav>
    </div>
  );
}

function MobileNavItem({
  href,
  emoji,
  label,
}: { href: string; emoji: string; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === href;
  return (
    <Link
      to={href}
      className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-smooth"
      style={{
        background: isActive ? "rgba(201,168,76,0.15)" : "transparent",
        color: isActive ? "var(--color-gold)" : "#6b7280",
      }}
      data-ocid={`mobile-nav.${label.toLowerCase()}`}
    >
      <span className="text-xl">{emoji}</span>
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}
