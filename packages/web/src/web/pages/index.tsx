import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind } from "lucide-react";
import AuroraBackground from "../components/AuroraBackground";
import DeviceShell from "../components/DeviceShell";
import ScentBridge from "../components/ScentBridge";
import LiveMonitor from "../components/LiveMonitor";
import DispatchPanel from "../components/DispatchPanel";
import SymptomChecker from "../components/SymptomChecker";
import IntakeWizard from "../components/IntakeWizard";
import StickyButton from "../components/StickyButton";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useTheme } from "../hooks/useTheme";

export default function Index() {
  const { theme, themeKey, setThemeKey } = useTheme();
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);
  const [wizardVisible, setWizardVisible] = useState(false);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;
    const handler = () => setScrollY(container.scrollTop);
    container.addEventListener("scroll", handler, { passive: true });
    if (!isMobile) {
      const outer = container.closest(".desktop-scroll-track");
      if (outer) {
        const h = () => setScrollY((outer as HTMLElement).scrollTop);
        outer.addEventListener("scroll", h, { passive: true });
        return () => outer.removeEventListener("scroll", h);
      }
    }
    return () => container.removeEventListener("scroll", handler);
  }, [isMobile]);

  const handleSymptomSelect = useCallback((symptom: string) => {
    setSelectedSymptom(symptom);
    setWizardVisible(true);
  }, []);

  const handleCTAClick = useCallback(() => {
    if (!wizardVisible) setWizardVisible(true);
    setFocusTrigger((n) => n + 1);
    // Scroll to wizard
    setTimeout(() => {
      const el = document.getElementById("intake-wizard");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [wizardVisible]);

  const AppContent = (
    <div
      ref={contentRef}
      style={{
        minHeight: isMobile ? "100dvh" : "auto",
        maxHeight: isMobile ? "100dvh" : "800px",
        overflowY: "auto",
        scrollbarWidth: "none",
        background: theme.bg,
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
        color: theme.text,
        position: "relative",
      }}
    >
      {/* Scent Bridge (sticky header) */}
      <ScentBridge theme={theme} />

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.05 }}
        style={{
          padding: isMobile ? "52px 16px 16px" : "16px 16px 16px",
          textAlign: "center",
        }}
      >
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          background: `rgba(${theme.accentRgb},0.08)`,
          border: `1px solid rgba(${theme.accentRgb},0.18)`,
          borderRadius: 20,
          padding: "4px 12px",
          marginBottom: 12,
        }}>
          <Wind size={10} color={theme.accent} />
          <span style={{
            fontSize: 9,
            fontWeight: 700,
            color: theme.accent,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}>
            Priority HVAC Dispatch · Beaumont
          </span>
        </div>

        <h1 style={{
          fontSize: 22,
          fontWeight: 900,
          color: theme.text,
          letterSpacing: "-0.04em",
          lineHeight: 1.15,
          margin: "0 0 8px",
        }}>
          Your AC Fixed<br />
          <span style={{
            color: theme.accentLight,
            textShadow: `0 0 24px rgba(${theme.accentRgb},0.4)`,
          }}>
            For $49 Today
          </span>
        </h1>
        <p style={{
          fontSize: 11,
          color: theme.textMuted,
          lineHeight: 1.5,
          margin: "0 0 0",
        }}>
          Same-day local technician · Postcard credit applied at booking
        </p>
      </motion.div>

      {/* Live Monitor */}
      <LiveMonitor theme={theme} />

      {/* Dispatch Panel */}
      <DispatchPanel theme={theme} />

      {/* Symptom Checker */}
      <SymptomChecker
        theme={theme}
        onSelect={handleSymptomSelect}
        selected={selectedSymptom}
      />

      {/* Intake Wizard */}
      <div id="intake-wizard">
        <AnimatePresence>
          {wizardVisible && (
            <IntakeWizard
              theme={theme}
              isVisible={wizardVisible}
              focusTrigger={focusTrigger}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Spacer for sticky button */}
      <div style={{ height: 8 }} />

      {/* Sticky CTA */}
      <StickyButton theme={theme} onClick={handleCTAClick} />
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: isMobile ? theme.bg : "#050507",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Aurora (desktop only) */}
      <AnimatePresence mode="wait">
        {!isMobile && (
          <motion.div
            key={themeKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <AuroraBackground theme={theme} scrollY={scrollY} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Theme switcher (desktop: right side, mobile: hidden or top-right) */}
      <ThemeSwitcher active={themeKey} onChange={setThemeKey} />

      {/* Content */}
      {isMobile ? (
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          {AppContent}
        </div>
      ) : (
        <motion.div
          key={themeKey}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="desktop-scroll-track"
          style={{ position: "relative", zIndex: 1 }}
        >
          <DeviceShell theme={theme}>
            <div style={{ maxWidth: 480, width: "100%" }}>
              {AppContent}
            </div>
          </DeviceShell>
        </motion.div>
      )}
    </div>
  );
}
