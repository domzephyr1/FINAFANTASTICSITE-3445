import { motion } from "framer-motion";
import { MapPin, CheckCircle2 } from "lucide-react";
import { BRAND } from "../lib/config";
import type { Theme } from "../lib/themes";

const CITIES = [
  "Beaumont", "Port Arthur", "Orange", "Vidor",
  "Nederland", "Groves", "Port Neches", "Lumberton",
  "Silsbee", "Jasper", "Sour Lake", "Winnie",
];

export default function ServiceAreaSection({ theme }: { theme: Theme }) {
  return (
    <section id="area" style={{
      padding: "100px 24px",
      background: `linear-gradient(180deg, ${theme.bgSecondary} 0%, ${theme.bg} 100%)`,
      position: "relative",
    }}>
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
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
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <div style={{
              display: "inline-block",
              fontSize: 10, fontWeight: 700,
              color: theme.accent,
              letterSpacing: "0.12em", textTransform: "uppercase",
              fontFamily: "monospace",
              background: `rgba(${theme.accentRgb},0.08)`,
              border: `1px solid rgba(${theme.accentRgb},0.16)`,
              borderRadius: 20, padding: "5px 14px", marginBottom: 20,
            }}>
              Service Area
            </div>
            <h2 style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 900, color: theme.text,
              letterSpacing: "-0.04em", margin: "0 0 16px", lineHeight: 1.1,
            }}>
              Covering All of<br />
              <span style={{ color: theme.accentLight }}>{BRAND.serviceRadius}</span>
            </h2>
            <p style={{
              fontSize: 15, color: theme.textMuted,
              lineHeight: 1.65, margin: "0 0 32px",
            }}>
              We have technicians staged throughout the region every day. Same-day service across our full coverage zone.
            </p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
              marginBottom: 32,
            }}>
              {CITIES.map((city) => (
                <div key={city} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: `1px solid rgba(${theme.accentRgb},0.1)`,
                  background: `rgba(${theme.accentRgb},0.03)`,
                }}>
                  <MapPin size={11} color={theme.accent} />
                  <span style={{ fontSize: 13, color: theme.text, fontWeight: 500 }}>{city}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, color: theme.textMuted, fontSize: 13 }}>
              <CheckCircle2 size={14} color={theme.accentLight} />
              Not seeing your city? Call us — we likely cover it.
            </div>
          </motion.div>

          {/* Right: Stylized map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            style={{
              borderRadius: 24,
              border: `1px solid rgba(${theme.accentRgb},0.16)`,
              background: `rgba(${theme.accentRgb},0.03)`,
              overflow: "hidden",
              aspectRatio: "4/3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Grid dots representing map */}
            <div style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                radial-gradient(circle, rgba(${theme.accentRgb},0.15) 1px, transparent 1px)
              `,
              backgroundSize: "28px 28px",
            }} />
            {/* Center pulse (Beaumont) */}
            <div style={{ position: "relative", textAlign: "center" }}>
              <motion.div
                animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                style={{
                  position: "absolute",
                  inset: -20,
                  borderRadius: "50%",
                  background: `rgba(${theme.accentRgb},0.2)`,
                }}
              />
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.4 }}
                style={{
                  position: "absolute",
                  inset: -8,
                  borderRadius: "50%",
                  background: `rgba(${theme.accentRgb},0.25)`,
                }}
              />
              <div style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 24px rgba(${theme.accentRgb},0.6)`,
                position: "relative",
                margin: "0 auto 12px",
              }}>
                <MapPin size={22} color="#fff" fill="#fff" />
              </div>
              <div style={{
                fontSize: 15,
                fontWeight: 800,
                color: theme.text,
                letterSpacing: "-0.02em",
              }}>
                {BRAND.serviceArea}
              </div>
              <div style={{ fontSize: 11, color: theme.accent, marginTop: 3 }}>
                HQ + Dispatch Center
              </div>
            </div>

            {/* Satellite markers */}
            {[
              { label: "Port Arthur", top: "65%", left: "20%" },
              { label: "Orange", top: "40%", right: "15%" },
              { label: "Lumberton", top: "25%", left: "30%" },
              { label: "Vidor", top: "55%", right: "25%" },
            ].map((m) => (
              <div
                key={m.label}
                style={{
                  position: "absolute",
                  top: m.top,
                  left: m.left,
                  right: m.right,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <div style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: theme.accentLight,
                  boxShadow: `0 0 8px rgba(${theme.accentRgb},0.6)`,
                }} />
                <div style={{
                  fontSize: 9,
                  fontWeight: 600,
                  color: theme.textMuted,
                  whiteSpace: "nowrap",
                  background: `rgba(2,6,23,0.7)`,
                  padding: "2px 6px",
                  borderRadius: 4,
                }}>
                  {m.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
