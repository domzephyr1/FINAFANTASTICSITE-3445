import { motion } from "framer-motion";
import { Phone, Zap } from "lucide-react";
import { Theme } from "../hooks/useTheme";

export default function EmergencyCTA({ theme }: { theme: Theme }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      style={{
        margin: "0 16px 20px",
        borderRadius: 16,
        background: `linear-gradient(135deg, rgba(220,38,38,0.15) 0%, rgba(239,68,68,0.08) 100%)`,
        border: "1px solid rgba(239,68,68,0.35)",
        padding: "18px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: "rgba(239,68,68,0.15)",
          border: "1px solid rgba(239,68,68,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <Zap size={16} color="#ef4444" />
        </div>
        <div>
          <div style={{
            fontSize: 12,
            fontWeight: 800,
            color: "#ef4444",
            letterSpacing: "-0.01em",
            marginBottom: 2,
          }}>
            AC Emergency?
          </div>
          <div style={{
            fontSize: 10,
            color: theme.textMuted,
            lineHeight: 1.4,
          }}>
            24/7 emergency dispatch — we answer now
          </div>
        </div>
      </div>

      <motion.a
        href="tel:+14094000000"
        whileTap={{ scale: 0.95 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "#ef4444",
          color: "#fff",
          borderRadius: 10,
          padding: "10px 14px",
          textDecoration: "none",
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "-0.01em",
          flexShrink: 0,
          minHeight: 48,
          whiteSpace: "nowrap",
        }}
      >
        <Phone size={12} />
        Call Now
      </motion.a>
    </motion.div>
  );
}
