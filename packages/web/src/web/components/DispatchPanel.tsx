import { motion } from "framer-motion";
import { Navigation, Radio, Wifi } from "lucide-react";
import type { Theme } from "../lib/themes";

function GridDots({ theme }: { theme: Theme }) {
  const dots = [];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 12; col++) {
      const isActive = Math.random() > 0.65;
      dots.push({ row, col, active: isActive, id: `${row}-${col}` });
    }
  }
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(12, 1fr)",
      gap: 4,
      padding: "12px 0",
    }}>
      {dots.map((d) => (
        <motion.div
          key={d.id}
          animate={d.active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.12 }}
          transition={d.active ? {
            duration: 1.5 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          } : {}}
          style={{
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: d.active ? theme.accent : `rgba(${theme.accentRgb},0.2)`,
          }}
        />
      ))}
    </div>
  );
}

export default function DispatchPanel({ theme }: { theme: Theme }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.25 }}
      style={{
        margin: "0 16px 12px",
        borderRadius: 16,
        border: `1px solid rgba(${theme.accentRgb},0.15)`,
        background: theme.glass,
        backdropFilter: "blur(12px)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{
        padding: "12px 14px 8px",
        borderBottom: `1px solid rgba(${theme.accentRgb},0.08)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            background: `linear-gradient(135deg, rgba(${theme.accentRgb},0.2), rgba(${theme.accentRgb},0.05))`,
            border: `1px solid rgba(${theme.accentRgb},0.2)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Radio size={13} color={theme.accent} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: theme.text, letterSpacing: "-0.01em" }}>
              Smart-Match Dispatch
            </div>
            <div style={{ fontSize: 9, color: theme.textMuted, letterSpacing: "0.04em", fontFamily: "monospace" }}>
              BEAUMONT SECTOR · LIVE GRID
            </div>
          </div>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          background: `rgba(${theme.accentRgb},0.08)`,
          border: `1px solid rgba(${theme.accentRgb},0.15)`,
          borderRadius: 20,
          padding: "3px 8px",
        }}>
          <Wifi size={8} color={theme.accent} />
          <span style={{ fontSize: 8, color: theme.accent, fontWeight: 700, letterSpacing: "0.06em" }}>ACTIVE</span>
        </div>
      </div>

      {/* Grid visualization */}
      <div style={{ padding: "0 14px 0" }}>
        <GridDots theme={theme} />
      </div>

      {/* Dispatch marker */}
      <div style={{
        margin: "0 14px 14px",
        borderRadius: 12,
        background: `linear-gradient(135deg, rgba(${theme.accentRgb},0.08), rgba(${theme.accentRgb},0.03))`,
        border: `1px solid rgba(${theme.accentRgb},0.18)`,
        padding: "10px 12px",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}>
        <div style={{ position: "relative", flexShrink: 0 }}>
          <motion.div
            animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{
              position: "absolute",
              inset: -4,
              borderRadius: "50%",
              background: theme.accent,
            }}
          />
          <div style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${theme.accent}, ${theme.accentDark})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            boxShadow: `0 0 12px rgba(${theme.accentRgb},0.6)`,
          }}>
            <Navigation size={9} color="#fff" fill="#fff" />
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: theme.text, marginBottom: 2, lineHeight: 1.3 }}>
            Tech active in Beaumont sector
          </div>
          <div style={{
            fontSize: 10,
            color: theme.accentLight,
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 600,
          }}>
            Est. local ETA: <span style={{ color: theme.accentLight }}>34 mins</span>
            <span style={{ color: theme.textMuted, fontWeight: 400 }}> if confirmed now</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
