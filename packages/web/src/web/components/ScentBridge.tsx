import { motion } from "framer-motion";
import { ShieldCheck, MapPin } from "lucide-react";
import type { Theme } from "../lib/themes";
import { BRAND } from "../lib/config";

export default function ScentBridge({ theme }: { theme: Theme }) {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: `linear-gradient(180deg, rgba(${theme.accentRgb},0.13) 0%, rgba(${theme.accentRgb},0.05) 100%)`,
        borderBottom: `1px solid rgba(${theme.accentRgb},0.2)`,
        padding: "10px 16px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Shield badge */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              inset: -4,
              borderRadius: "50%",
              background: `rgba(${theme.accentRgb},0.18)`,
            }}
          />
          <div style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            boxShadow: `0 0 16px rgba(${theme.accentRgb},0.5)`,
          }}>
            <ShieldCheck size={16} color="#fff" strokeWidth={2.5} />
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            marginBottom: 2,
          }}>
            <MapPin size={9} color={theme.accent} />
            <span style={{
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: theme.accent,
              textTransform: "uppercase",
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              This page was created for {BRAND.serviceArea} households
            </span>
          </div>
          <p style={{
            fontSize: 12,
            fontWeight: 600,
            color: theme.text,
            margin: 0,
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
          }}>
            Your postcard promo is active —{" "}
            <span style={{ color: theme.accentLight }}>${BRAND.promoCredit} diagnostic credit reserved</span>
          </p>
        </div>

        {/* Exclusive badge */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          background: `rgba(${theme.accentRgb},0.1)`,
          border: `1px solid rgba(${theme.accentRgb},0.25)`,
          borderRadius: 20,
          padding: "4px 10px",
          flexShrink: 0,
        }}>
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: theme.statusDot,
            }}
          />
          <span style={{ fontSize: 9, fontWeight: 700, color: theme.accent, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
            POSTCARD OFFER
          </span>
        </div>
      </div>
    </motion.div>
  );
}
