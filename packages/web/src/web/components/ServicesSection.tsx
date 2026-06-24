import { motion } from "framer-motion";
import { Snowflake, Flame, Settings, Package, Wind, Zap } from "lucide-react";
import { SERVICES } from "../lib/config";
import type { Theme } from "../lib/themes";

const ICONS: Record<string, React.ComponentType<{size:number,color:string,strokeWidth?:number}>> = {
  Snowflake, Flame, Settings, Package, Wind, Zap,
};

export default function ServicesSection({ theme }: { theme: Theme }) {
  return (
    <section id="services" style={{
      padding: "100px 24px",
      background: theme.bg,
      position: "relative",
    }}>
      {/* Section bg accent */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: `linear-gradient(90deg, transparent, rgba(${theme.accentRgb},0.3), transparent)`,
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          style={{ textAlign: "center", marginBottom: 60 }}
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
            marginBottom: 16,
          }}>
            Full-Service HVAC
          </div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 900,
            color: theme.text,
            letterSpacing: "-0.04em",
            margin: "0 0 16px",
          }}>
            Everything Your System Needs
          </h2>
          <p style={{ fontSize: 16, color: theme.textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.6 }}>
            From emergency repairs to full system installations — one team, one call.
          </p>
        </motion.div>

        {/* Photo strip — 3 service images */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 1fr 1fr",
            gap: 12,
            marginBottom: 60,
            borderRadius: 20,
            overflow: "hidden",
          }}
        >
          {[
            { src: "/service-repair.png", label: "AC Repair & Diagnostics" },
            { src: "/service-comfort.png", label: "Your Comfort, Guaranteed" },
            { src: "/service-install.png", label: "New System Installs" },
          ].map(({ src, label }, i) => (
            <div key={i} style={{ position: "relative", aspectRatio: i === 0 ? "16/10" : "4/3", overflow: "hidden" }}>
              <img
                src={src}
                alt={label}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(0deg, rgba(2,6,23,0.7) 0%, transparent 60%)",
              }} />
              <div style={{
                position: "absolute",
                bottom: 12,
                left: 14,
                fontSize: 11,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "0.02em",
              }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Service grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 20,
        }}>
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: i * 0.06 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                style={{
                  borderRadius: 20,
                  border: `1px solid ${service.urgent ? "rgba(239,68,68,0.25)" : `rgba(${theme.accentRgb},0.14)`}`,
                  background: service.urgent
                    ? "rgba(239,68,68,0.04)"
                    : `rgba(${theme.accentRgb},0.03)`,
                  padding: "24px",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = service.urgent
                    ? "0 0 32px rgba(239,68,68,0.15)"
                    : `0 0 32px rgba(${theme.accentRgb},0.12)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Corner glow */}
                <div style={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: service.urgent
                    ? "radial-gradient(circle, rgba(239,68,68,0.1) 0%, transparent 70%)"
                    : `radial-gradient(circle, rgba(${theme.accentRgb},0.1) 0%, transparent 70%)`,
                  pointerEvents: "none",
                }} />

                {/* Badge */}
                {service.badge && (
                  <div style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    fontSize: 9,
                    fontWeight: 700,
                    color: service.urgent ? "#ef4444" : theme.accentLight,
                    background: service.urgent ? "rgba(239,68,68,0.1)" : `rgba(${theme.accentRgb},0.1)`,
                    border: `1px solid ${service.urgent ? "rgba(239,68,68,0.25)" : `rgba(${theme.accentRgb},0.2)`}`,
                    borderRadius: 20,
                    padding: "3px 9px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}>
                    {service.badge}
                  </div>
                )}

                {/* Icon */}
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: service.urgent
                    ? "rgba(239,68,68,0.1)"
                    : `rgba(${theme.accentRgb},0.1)`,
                  border: `1px solid ${service.urgent ? "rgba(239,68,68,0.2)" : `rgba(${theme.accentRgb},0.15)`}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 18,
                }}>
                  <Icon size={22} color={service.urgent ? "#ef4444" : theme.accent} strokeWidth={1.5} />
                </div>

                <div style={{ fontSize: 17, fontWeight: 800, color: theme.text, letterSpacing: "-0.03em", marginBottom: 4 }}>
                  {service.title}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: service.urgent ? "#ef4444" : theme.accent, marginBottom: 10 }}>
                  {service.short}
                </div>
                <div style={{ fontSize: 13, color: theme.textMuted, lineHeight: 1.6, marginBottom: 18 }}>
                  {service.desc}
                </div>

                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: 14,
                  borderTop: `1px solid rgba(${theme.accentRgb},0.08)`,
                }}>
                  <span style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: service.urgent ? "#ef4444" : theme.accentLight,
                    letterSpacing: "-0.02em",
                  }}>
                    {service.price}
                  </span>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: service.urgent ? "#ef4444" : theme.accent,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}>
                    Book Now →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
