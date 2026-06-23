import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, AlertTriangle } from "lucide-react";
import type { Theme } from "../lib/themes";

const TOTAL_SECONDS = 5 * 60; // 5 minutes

export default function LiveMonitor({ theme }: { theme: Theme }) {
  const [seconds, setSeconds] = useState(TOTAL_SECONDS);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : TOTAL_SECONDS));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  const pct = seconds / TOTAL_SECONDS;
  const isUrgent = seconds < 60;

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
      {/* Urgency bar */}
      <div style={{
        height: 2,
        background: `rgba(${theme.accentRgb},0.1)`,
        position: "relative",
      }}>
        <motion.div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            background: isUrgent
              ? "linear-gradient(90deg, #ef4444, #dc2626)"
              : `linear-gradient(90deg, ${theme.accent}, ${theme.accentLight})`,
            boxShadow: `0 0 8px ${isUrgent ? "#ef4444" : theme.accent}`,
          }}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div style={{ padding: "12px 14px" }}>
        {/* Slots remaining */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ position: "relative" }}>
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{
                  position: "absolute",
                  inset: -2,
                  borderRadius: "50%",
                  background: theme.statusDot,
                }}
              />
              <div style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: theme.statusDot,
                position: "relative",
                boxShadow: `0 0 6px ${theme.statusDot}`,
              }} />
            </div>
            <div>
              <span style={{
                fontSize: 13,
                fontWeight: 700,
                color: theme.text,
                letterSpacing: "-0.02em",
              }}>
                <span style={{ color: theme.accentLight }}>7 Priority Slots</span> Remaining
              </span>
              <div style={{
                fontSize: 10,
                color: theme.textMuted,
                marginTop: 1,
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.02em",
              }}>
                Beaumont Zone · Today Only
              </div>
            </div>
          </div>

          <div style={{
            background: `rgba(${theme.accentRgb},0.08)`,
            border: `1px solid rgba(${theme.accentRgb},0.2)`,
            borderRadius: 8,
            padding: "4px 8px",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}>
            <MapPin size={10} color={theme.accent} />
            <span style={{ fontSize: 9, color: theme.accent, fontWeight: 700, letterSpacing: "0.04em" }}>LOCAL</span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: `rgba(${theme.accentRgb},0.08)`, marginBottom: 10 }} />

        {/* Countdown timer */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Clock size={12} color={isUrgent ? "#ef4444" : theme.textMuted} />
            <span style={{
              fontSize: 10,
              color: theme.textMuted,
              fontWeight: 500,
            }}>
              Reservation held for:
            </span>
          </div>

          <motion.div
            animate={isUrgent ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            {isUrgent && <AlertTriangle size={10} color="#ef4444" />}
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 20,
              fontWeight: 700,
              color: isUrgent ? "#ef4444" : theme.accentLight,
              letterSpacing: "0.04em",
              textShadow: isUrgent
                ? "0 0 12px rgba(239,68,68,0.6)"
                : `0 0 12px rgba(${theme.accentRgb},0.5)`,
            }}>
              {mins}:{secs}
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
