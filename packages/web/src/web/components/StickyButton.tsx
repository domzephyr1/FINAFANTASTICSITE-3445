import { motion } from "framer-motion";
import { Zap, MessageSquare } from "lucide-react";
import type { Theme } from "../lib/themes";

interface Props {
  theme: Theme;
  onClick: () => void;
}

export default function StickyButton({ theme, onClick }: Props) {
  return (
    <div style={{
      position: "sticky",
      bottom: 0,
      zIndex: 30,
      padding: "12px 16px 20px",
      background: `linear-gradient(180deg, transparent 0%, ${theme.bg}dd 30%, ${theme.bg} 100%)`,
    }}>
      {/* Main CTA */}
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        animate={{
          boxShadow: [
            `0 0 24px rgba(${theme.accentRgb},0.4), 0 0 48px rgba(${theme.accentRgb},0.15)`,
            `0 0 36px rgba(${theme.accentRgb},0.6), 0 0 72px rgba(${theme.accentRgb},0.25)`,
            `0 0 24px rgba(${theme.accentRgb},0.4), 0 0 48px rgba(${theme.accentRgb},0.15)`,
          ],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width: "100%",
          height: 56,
          borderRadius: 16,
          border: `1px solid rgba(${theme.accentRgb},0.3)`,
          background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accentDark} 100%)`,
          color: "#fff",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          fontFamily: "inherit",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Shimmer sweep */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "40%",
            height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
            pointerEvents: "none",
          }}
        />
        <Zap size={16} fill="#fff" strokeWidth={0} />
        Send a Tech Now — $49
      </motion.button>

      {/* SMS fallback */}
      <div style={{
        textAlign: "center",
        marginTop: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
      }}>
        <MessageSquare size={11} color={theme.textMuted} />
        <span style={{ fontSize: 11, color: theme.textMuted }}>
          Prefer SMS?{" "}
          <a
            href="sms:?body=DIAG49"
            style={{
              color: theme.accent,
              textDecoration: "none",
              fontWeight: 600,
              borderBottom: `1px solid rgba(${theme.accentRgb},0.3)`,
              paddingBottom: 1,
            }}
          >
            Text 'DIAG49'
          </a>
          {" "}to lock in this slot instantly.
        </span>
      </div>
    </div>
  );
}
