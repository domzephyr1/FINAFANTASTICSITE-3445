import { motion } from "framer-motion";
import { Star, Shield, Award, Phone, ChevronDown } from "lucide-react";
import { BRAND } from "../lib/config";
import type { Theme } from "../lib/themes";
// QR landing components
import ScentBridge from "./ScentBridge";
import LiveMonitor from "./LiveMonitor";
import DispatchPanel from "./DispatchPanel";
import SymptomChecker from "./SymptomChecker";
import IntakeWizard from "./IntakeWizard";
import StickyButton from "./StickyButton";

interface Props {
  theme: Theme;
  isQRMode: boolean;
  selectedSymptom: string | null;
  wizardVisible: boolean;
  focusTrigger: number;
  onSymptomSelect: (s: string) => void;
  onCTAClick: () => void;
}

export default function HeroSection({
  theme, isQRMode, selectedSymptom, wizardVisible, focusTrigger, onSymptomSelect, onCTAClick,
}: Props) {
  const stagger = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as [number,number,number,number], delay: i * 0.1 },
  });

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: `radial-gradient(ellipse 80% 60% at 50% -10%, rgba(${theme.accentRgb},0.18) 0%, transparent 70%), ${theme.bg}`,
        paddingTop: 68,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid texture overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(${theme.accentRgb},0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(${theme.accentRgb},0.03) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />

      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "60px 24px 80px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 64,
        alignItems: "center",
        position: "relative",
        zIndex: 1,
      }} className="hero-grid">

        {/* Left: copy */}
        <div>
          {/* Trust badge row */}
          <motion.div {...stagger(0)} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
            {[
              { icon: Star, label: `${BRAND.avgRating}★ Google (${BRAND.reviewCount} reviews)` },
              { icon: Shield, label: "Licensed & Insured" },
              { icon: Award, label: "Carrier · Trane Certified" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                borderRadius: 20,
                background: `rgba(${theme.accentRgb},0.08)`,
                border: `1px solid rgba(${theme.accentRgb},0.16)`,
              }}>
                <Icon size={10} color={theme.accent} />
                <span style={{ fontSize: 10, fontWeight: 600, color: theme.accent, letterSpacing: "0.02em" }}>{label}</span>
              </div>
            ))}
          </motion.div>

          <motion.h1 {...stagger(1)} style={{
            fontSize: "clamp(36px, 5vw, 60px)",
            fontWeight: 900,
            color: theme.text,
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
            margin: "0 0 20px",
          }}>
            Southeast Texas'<br />
            <span style={{
              color: theme.accentLight,
              textShadow: `0 0 40px rgba(${theme.accentRgb},0.5)`,
            }}>
              #1 HVAC Team
            </span>
          </motion.h1>

          <motion.p {...stagger(2)} style={{
            fontSize: 18,
            color: theme.textMuted,
            lineHeight: 1.65,
            margin: "0 0 36px",
            maxWidth: 480,
          }}>
            Same-day service. Upfront pricing. {BRAND.yearsInBusiness} years serving the Beaumont area. 
            We fix it right — or it's free.
          </motion.p>

          {/* Stats row */}
          <motion.div {...stagger(3)} style={{
            display: "flex",
            gap: 32,
            marginBottom: 36,
          }}>
            {[
              { value: `${BRAND.yearsInBusiness}+`, label: "Years in Business" },
              { value: `${(BRAND.jobsCompleted / 1000).toFixed(1)}k`, label: "Jobs Completed" },
              { value: `${BRAND.avgRating}★`, label: "Avg. Rating" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div style={{
                  fontSize: 28,
                  fontWeight: 900,
                  color: theme.accentLight,
                  letterSpacing: "-0.04em",
                  textShadow: `0 0 20px rgba(${theme.accentRgb},0.4)`,
                  lineHeight: 1,
                }}>
                  {value}
                </div>
                <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 3, fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div {...stagger(4)} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onCTAClick}
              style={{
                height: 56,
                padding: "0 28px",
                borderRadius: 14,
                border: "none",
                background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
                color: "#fff",
                fontSize: 15,
                fontWeight: 800,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: `0 0 32px rgba(${theme.accentRgb},0.45)`,
                letterSpacing: "-0.02em",
                fontFamily: "inherit",
              }}
            >
              Book a Tech — $49
            </motion.button>
            <a
              href={`tel:${BRAND.phone}`}
              style={{
                height: 56,
                padding: "0 24px",
                borderRadius: 14,
                border: `1px solid rgba(${theme.accentRgb},0.25)`,
                background: `rgba(${theme.accentRgb},0.06)`,
                color: theme.text,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <Phone size={14} color={theme.accent} />
              {BRAND.phone}
            </a>
          </motion.div>

          {/* Emergency note */}
          <motion.div {...stagger(5)} style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444", boxShadow: "0 0 8px #ef4444" }} />
            <span style={{ fontSize: 12, color: theme.textMuted }}>
              24/7 emergency dispatch available · Average response: <strong style={{ color: theme.text }}>47 min</strong>
            </span>
          </motion.div>
        </div>

        {/* Right: QR funnel card OR trust card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          style={{
            borderRadius: 24,
            border: `1px solid rgba(${theme.accentRgb},0.18)`,
            background: `rgba(${theme.accentRgb},0.03)`,
            backdropFilter: "blur(12px)",
            overflow: "hidden",
            maxWidth: 420,
            width: "100%",
            justifySelf: "center",
          }}
          className="hero-card"
        >
          {isQRMode ? (
            // QR mode: show full funnel
            <div>
              <ScentBridge theme={theme} />
              <div style={{ padding: "8px 0" }}>
                <LiveMonitor theme={theme} />
                <DispatchPanel theme={theme} />
                <SymptomChecker theme={theme} onSelect={onSymptomSelect} selected={selectedSymptom} />
                {wizardVisible && (
                  <IntakeWizard theme={theme} isVisible={wizardVisible} focusTrigger={focusTrigger} />
                )}
                <StickyButton theme={theme} onClick={onCTAClick} />
              </div>
            </div>
          ) : (
            // Normal site visit: show trust / quick-book card
            <div style={{ padding: 28 }}>
              <div style={{
                fontSize: 11,
                fontWeight: 700,
                color: theme.accent,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
                fontFamily: "monospace",
              }}>
                Quick Book
              </div>
              <div style={{
                fontSize: 22,
                fontWeight: 800,
                color: theme.text,
                letterSpacing: "-0.03em",
                marginBottom: 6,
              }}>
                Get a Tech Out Today
              </div>
              <div style={{ fontSize: 13, color: theme.textMuted, marginBottom: 24, lineHeight: 1.5 }}>
                Same-day appointments available in Beaumont and surrounding areas.
              </div>

              {/* Quick form */}
              {[
                { placeholder: "Your Name", type: "text", icon: "👤" },
                { placeholder: "Phone Number", type: "tel", icon: "📱" },
                { placeholder: "Service Needed", type: "text", icon: "🔧" },
              ].map((f, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    style={{
                      width: "100%",
                      height: 52,
                      borderRadius: 12,
                      border: `1px solid rgba(${theme.accentRgb},0.2)`,
                      background: `rgba(${theme.accentRgb},0.05)`,
                      color: theme.text,
                      fontSize: 14,
                      padding: "0 16px",
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              ))}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCTAClick}
                style={{
                  width: "100%",
                  height: 54,
                  borderRadius: 12,
                  border: "none",
                  background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 800,
                  cursor: "pointer",
                  letterSpacing: "-0.01em",
                  boxShadow: `0 0 24px rgba(${theme.accentRgb},0.4)`,
                  fontFamily: "inherit",
                  marginTop: 4,
                }}
              >
                Request Same-Day Service
              </motion.button>

              <div style={{ textAlign: "center", marginTop: 12, fontSize: 11, color: theme.textMuted }}>
                No credit card needed · Free to book
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          opacity: 0.4,
        }}
      >
        <span style={{ fontSize: 10, color: theme.textMuted, letterSpacing: "0.08em" }}>SCROLL</span>
        <ChevronDown size={14} color={theme.textMuted} />
      </motion.div>
    </section>
  );
}
