import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AuroraBackground from "../components/AuroraBackground";
import ThemeSwitcher from "../components/ThemeSwitcher";
import SiteNav from "../components/SiteNav";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import TrustSection from "../components/TrustSection";
import ReviewsSection from "../components/ReviewsSection";
import FinancingSection from "../components/FinancingSection";
import ServiceAreaSection from "../components/ServiceAreaSection";
import FAQSection from "../components/FAQSection";
import ContactSection from "../components/ContactSection";
import EmergencyCTA from "../components/EmergencyCTA";
import SiteFooter from "../components/SiteFooter";
import { useTheme } from "../hooks/useTheme";

function isQRMode() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("qr");
}

export default function Index() {
  const { theme, themeKey, setThemeKey } = useTheme();
  const [qrMode] = useState(isQRMode);
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);
  const [wizardVisible, setWizardVisible] = useState(false);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const handleSymptomSelect = useCallback((symptom: string) => {
    setSelectedSymptom(symptom);
    setWizardVisible(true);
  }, []);

  const handleCTAClick = useCallback(() => {
    if (!wizardVisible) setWizardVisible(true);
    setFocusTrigger((n) => n + 1);
    setTimeout(() => {
      const el = document.getElementById("contact");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [wizardVisible]);

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: theme.bg,
        position: "relative",
        overflowX: "hidden",
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
        color: theme.text,
      }}
    >
      {/* Subtle aurora glow — desktop only via CSS media */}
      <AnimatePresence mode="wait">
        <motion.div
          key={themeKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="aurora-desktop-only"
          style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
        >
          <AuroraBackground theme={theme} scrollY={0} />
        </motion.div>
      </AnimatePresence>

      {/* Theme switcher — top-right corner */}
      <div style={{ position: "fixed", top: 16, right: 16, zIndex: 200 }}>
        <ThemeSwitcher active={themeKey} onChange={setThemeKey} />
      </div>

      {/* All content above aurora */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <SiteNav theme={theme} />

        <HeroSection
          theme={theme}
          isQRMode={qrMode}
          selectedSymptom={selectedSymptom}
          wizardVisible={wizardVisible}
          focusTrigger={focusTrigger}
          onSymptomSelect={handleSymptomSelect}
          onCTAClick={handleCTAClick}
        />

        <ServicesSection theme={theme} />
        <TrustSection theme={theme} />
        <ReviewsSection theme={theme} />
        <FinancingSection theme={theme} />
        <ServiceAreaSection theme={theme} />
        <FAQSection theme={theme} />
        <ContactSection theme={theme} />
        <EmergencyCTA theme={theme} />
        <SiteFooter theme={theme} />
      </div>
    </div>
  );
}
