import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import LoadingScreen from "./components/LoadingScreen";

const HomePage = lazy(() => import("./pages/HomePage"));
const PrayerTimesPage = lazy(() => import("./pages/PrayerTimesPage"));
const TasbihPage = lazy(() => import("./pages/TasbihPage"));
const QuranPage = lazy(() => import("./pages/QuranPage"));
const AsmaulHusnaPage = lazy(() => import("./pages/AsmaulHusnaPage"));
const DuasPage = lazy(() => import("./pages/DuasPage"));
const CalendarPage = lazy(() => import("./pages/CalendarPage"));
const PrayerTrackerPage = lazy(() => import("./pages/PrayerTrackerPage"));
const ZakatPage = lazy(() => import("./pages/ZakatPage"));
const QiblaPage = lazy(() => import("./pages/QiblaPage"));
const HadithPage = lazy(() => import("./pages/HadithPage"));
const MoodVersesPage = lazy(() => import("./pages/MoodVersesPage"));
const SunnahTrackerPage = lazy(() => import("./pages/SunnahTrackerPage"));
const NikahPage = lazy(() => import("./pages/NikahPage"));
const WellnessPage = lazy(() => import("./pages/WellnessPage"));
const ProphethicBeautyPage = lazy(() => import("./pages/ProphethicBeautyPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const MentalHealthPage = lazy(() => import("./pages/MentalHealthPage"));
const RamadanPage = lazy(() => import("./pages/RamadanPage"));
const JummahPage = lazy(() => import("./pages/JummahPage"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full border-2 border-transparent animate-spin-medium"
          style={{
            borderTopColor: "var(--color-gold)",
            borderRightColor: "var(--color-emerald)",
          }}
        />
        <p className="arabic-sm" style={{ color: "var(--color-gold)" }}>
          يحمّل...
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      {!loading && (
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/prayer" element={<PrayerTimesPage />} />
              <Route path="/tasbih" element={<TasbihPage />} />
              <Route path="/quran" element={<QuranPage />} />
              <Route path="/asma" element={<AsmaulHusnaPage />} />
              <Route path="/duas" element={<DuasPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/tracker" element={<PrayerTrackerPage />} />
              <Route path="/zakat" element={<ZakatPage />} />
              <Route path="/qibla" element={<QiblaPage />} />
              <Route path="/hadith" element={<HadithPage />} />
              <Route path="/mood" element={<MoodVersesPage />} />
              <Route path="/sunnah" element={<SunnahTrackerPage />} />
              <Route path="/nikah" element={<NikahPage />} />
              <Route path="/wellness" element={<WellnessPage />} />
              <Route path="/beauty" element={<ProphethicBeautyPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/mental-health" element={<MentalHealthPage />} />
              <Route path="/ramadan" element={<RamadanPage />} />
              <Route path="/jummah" element={<JummahPage />} />
            </Routes>
          </Suspense>
        </Layout>
      )}
    </BrowserRouter>
  );
}
