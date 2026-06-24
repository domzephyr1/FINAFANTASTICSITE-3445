import { motion } from "framer-motion";
import { CheckCircle2, CreditCard, Percent, Clock } from "lucide-react";
import { BRAND } from "../lib/config";
import type { Theme } from "../lib/themes";

export default function FinancingSection({ theme }: { theme: Theme }) {
  return (
    <section id="financing" style={{
      padding: "100px 24px",
      background: `linear-gradient(180deg, ${theme.bg} 0%, ${theme.bgSecondary} 100%)`,
      position: "relative",
    }}>
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, rgba(${theme.accentRgb},0.3), transparent)`,
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }} className="financing-grid">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <div style={{
              display: "inline-block",
              fontSize: 10,
              fontWeight: 700,
              color: theme.accent,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: "monospace",
              background: `rgba(${theme.accentRgb},0.08)`,
              border: `1px solid rgba(${theme.accentRgb},0.16)`,
              borderRadius: 20,
              padding: "5px 14px",
              marginBottom: 20,
            }}>
              Financing Available
            </div>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 900,
              color: theme.text,
              letterSpacing: "-0.04em",
              margin: "0 0 16px",
              lineHeight: 1.1,
            }}>
              New System?<br />
              <span style={{ color: theme.accentLight }}>0% for 18 Months.</span>
            </h2>
            <p style={{
              fontSize: 16,
              color: theme.textMuted,
              lineHeight: 1.65,
              margin: "0 0 32px",
              maxWidth: 440,
            }}>
              Don't let cost stop you from staying comfortable. We offer flexible financing through our lending partner — quick approval, no hard credit pull to check your rate.
            </p>

            {/* Feature list */}
            {[
              "0% interest for 18 months on approved credit",
              "Soft pull pre-qualification — no impact to credit score",
              "Monthly payments from $49/mo on most systems",
              "Approval decision in under 60 seconds",
              "Available on all new installations",
            ].map((item) => (
              <div key={item} style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                marginBottom: 12,
              }}>
                <CheckCircle2 size={16} color={theme.accentLight} style={{ flexShrink: 0, marginTop: 1 }} />
                <span style={{ fontSize: 14, color: theme.text, lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                marginTop: 28,
                height: 54,
                padding: "0 28px",
                borderRadius: 14,
                border: "none",
                background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
                color: "#fff",
                fontSize: 14,
                fontWeight: 800,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: `0 0 28px rgba(${theme.accentRgb},0.4)`,
                fontFamily: "inherit",
                letterSpacing: "-0.01em",
              }}
            >
              <CreditCard size={15} />
              Check My Rate — No Credit Impact
            </motion.button>
          </motion.div>

          {/* Right: Financing cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                {
                  icon: Percent,
                  label: "0% APR",
                  sub: "18-month promotional period",
                  big: true,
                },
                {
                  icon: Clock,
                  label: "60-Second Decision",
                  sub: "Instant approval on qualified systems",
                  big: false,
                },
                {
                  icon: CreditCard,
                  label: "From $49/mo",
                  sub: "Based on standard 3-ton system",
                  big: false,
                },
              ].map(({ icon: Icon, label, sub, big }) => (
                <div
                  key={label}
                  style={{
                    padding: big ? "28px 24px" : "20px 24px",
                    borderRadius: 18,
                    border: `1px solid rgba(${theme.accentRgb},${big ? "0.25" : "0.12"})`,
                    background: big
                      ? `linear-gradient(135deg, rgba(${theme.accentRgb},0.1), rgba(${theme.accentRgb},0.04))`
                      : `rgba(${theme.accentRgb},0.03)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    boxShadow: big ? `0 0 32px rgba(${theme.accentRgb},0.1)` : "none",
                  }}
                >
                  <div style={{
                    width: big ? 56 : 44,
                    height: big ? 56 : 44,
                    borderRadius: 14,
                    background: `rgba(${theme.accentRgb},0.12)`,
                    border: `1px solid rgba(${theme.accentRgb},0.2)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon size={big ? 24 : 18} color={theme.accentLight} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div style={{
                      fontSize: big ? 24 : 16,
                      fontWeight: 800,
                      color: theme.accentLight,
                      letterSpacing: "-0.03em",
                      marginBottom: 3,
                    }}>
                      {label}
                    </div>
                    <div style={{ fontSize: 12, color: theme.textMuted }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
