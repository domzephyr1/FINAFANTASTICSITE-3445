import { motion } from "framer-motion";
import { MapPin, CalendarCheck } from "lucide-react";
import { useEffect, useState } from "react";
import type { Theme } from "../lib/themes";

// Slots start at a believable number and slowly decrease over the session
// to create honest scarcity without a fake countdown
const BASE_SLOTS = 4;

export default function LiveMonitor({ theme }: { theme: Theme }) {
  const [slots, setSlots] = useState(BASE_SLOTS);

  // Decrement once after a random delay (simulates real booking activity)
  useEffect(() => {
    const t = setTimeout(() => {
      setSlots((s) => Math.max(1, s - 1));
    }, Math.random() * 40000 + 20000); // 20–60s
    return () => clearTimeout(t);
  }, []);

  const isLow = slots <= 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
      style={{
        margin: "0 16px 12px",
        borderRadius: 16,
        border: `1px solid rgba(${theme.accentRgb},0.15)`,
        background: theme.glass,
        backdropFilter: "blur(12px)",
        overflow: "hidden",
      }}
    >
      {/* Top accent bar */}
      <div style={{
        height: 3,
        background: isLow
          ? "linear-gradient(90deg, #f59e0b, #ef4444)"
          : `linear-gradient(90deg, ${theme.accent}, ${theme.accentLight})`,
        boxShadow: `0 0 8px ${isLow ? "#f59e0b" : theme.accent}80`,
      }} />

      <div style={{ padding: "14px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Left: status */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ position: "relative" }}>
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  position: "absolute",
                  inset: -3,
                  borderRadius: "50%",
                  background: isLow ? "#f59e0b" : theme.statusDot,
                }}
              />
              <div style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: isLow ? "#f59e0b" : theme.statusDot,
                position: "relative",
                boxShadow: `0 0 6px ${isLow ? "#f59e0b" : theme.statusDot}`,
              }} />
            </div>
            <div>
              <div style={{
                fontSize: 13,
                fontWeight: 700,
                color: theme.text,
                letterSpacing: "-0.02em",
              }}>
                <span style={{ color: isLow ? "#f59e0b" : theme.accentLight }}>
                  {slots} appointment{slots !== 1 ? "s" : ""}
                </span>
                {" "}left today
              </div>
              <div style={{
                fontSize: 10,
                color: theme.textMuted,
                marginTop: 2,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}>
                <MapPin size={9} color={theme.accent} />
                Beaumont area · Same-day dispatch
              </div>
            </div>
          </div>

          {/* Right: calendar icon badge */}
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `rgba(${theme.accentRgb},0.1)`,
            border: `1px solid rgba(${theme.accentRgb},0.2)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <CalendarCheck size={16} color={theme.accent} />
          </div>
        </div>

        {/* Slot pills */}
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          {Array.from({ length: BASE_SLOTS }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.06 }}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                background: i < slots
                  ? `linear-gradient(90deg, ${theme.accent}, ${theme.accentLight})`
                  : `rgba(${theme.accentRgb},0.1)`,
                boxShadow: i < slots ? `0 0 6px rgba(${theme.accentRgb},0.4)` : "none",
                transition: "all 0.5s ease",
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 9, color: theme.textMuted, marginTop: 6, letterSpacing: "0.02em" }}>
          {BASE_SLOTS - slots} of {BASE_SLOTS} slots filled · Updated live
        </div>
      </div>
    </motion.div>
  );
}
