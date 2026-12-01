import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { GrowersSection } from './components/GrowersSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlantCareSection } from './components/PlantCareSection';
import { ScanLearnSection } from './components/ScanLearnSection';
import { ShopContactSection } from './components/ShopContactSection';

export default function App() {
  const [suggestedOrderKg, setSuggestedOrderKg] = useState<number | null>(null);
  const [suggestedOrderNote, setSuggestedOrderNote] = useState<string>('');
  const [highlightedFromQr, setHighlightedFromQr] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('qr') || window.location.hash === '#scan-learn') {
      setHighlightedFromQr(true);
      const timer = setTimeout(() => {
        const el = document.getElementById('scan-learn');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleApplyOrderFromCalculator = (kg: number, contextNote: string) => {
    setSuggestedOrderKg(kg);
    setSuggestedOrderNote(contextNote);
    handleNavigate('belanja');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0DF] text-[#343A30]">
      <Navbar onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <PlantCareSection onApplyOrderFromCalculator={handleApplyOrderFromCalculator} />
        <ScanLearnSection
          onNavigate={handleNavigate}
          highlightedFromQr={highlightedFromQr}
        />
        <GrowersSection />
        <ShopContactSection
          externalOrderKg={suggestedOrderKg}
          externalNote={suggestedOrderNote}
        />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
