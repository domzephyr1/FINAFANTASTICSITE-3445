import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Thermometer, Volume2, Droplets, TrendingUp, Search } from "lucide-react";
import type { Theme } from "../lib/themes";

const SYMPTOMS = [
  { id: "warm", label: "Warm Air", icon: Thermometer, desc: "AC blowing hot" },
  { id: "noise", label: "Loud Noises", icon: Volume2, desc: "Banging, rattling" },
  { id: "leak", label: "Leaking", icon: Droplets, desc: "Water or refrigerant" },
  { id: "bills", label: "High Bills", icon: TrendingUp, desc: "Spike in energy cost" },
];

interface Props {
  theme: Theme;
  onSelect: (symptom: string) => void;
  selected: string | null;
}

export default function SymptomChecker({ theme, onSelect, selected }: Props) {
  const [analyzing, setAnalyzing] = useState(false);

  const handleSelect = (id: string) => {
    if (analyzing || selected) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      onSelect(id);
    }, 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.35 }}
      style={{
        margin: "0 16px 12px",
        borderRadius: 16,
        border: `1px solid rgba(${theme.accentRgb},0.15)`,
        background: theme.glass,
        backdropFilter: "blur(12px)",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "14px 14px 12px" }}>
        <div style={{ marginBottom: 12 }}>
          <div style={{
            fontSize: 12,
            fontWeight: 700,
            color: theme.text,
            letterSpacing: "-0.02em",
            marginBottom: 2,
          }}>
            What's your system doing?
          </div>
          <div style={{ fontSize: 10, color: theme.textMuted }}>
            Select your primary symptom to begin
          </div>
        </div>

        <AnimatePresence mode="wait">
          {analyzing ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ padding: "8px 0" }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 12,
              }}>
                <Search size={14} color={theme.accent} />
                <span style={{
                  fontSize: 11,
                  color: theme.accent,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                }}>
                  Analyzing system profiles...
                </span>
              </div>
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    background: [
                      `rgba(${theme.accentRgb},0.04)`,
                      `rgba(${theme.accentRgb},0.12)`,
                      `rgba(${theme.accentRgb},0.04)`,
                    ],
                  }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                  style={{
                    height: 12,
                    borderRadius: 6,
                    marginBottom: 8,
                    width: ["80%", "60%", "70%"][i - 1],
                  }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {SYMPTOMS.map((s) => {
                const Icon = s.icon;
                const isSelected = selected === s.id;
                return (
                  <motion.button
                    key={s.id}
                    onClick={() => handleSelect(s.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      minHeight: 64,
                      padding: "12px 10px",
                      borderRadius: 12,
                      border: `1px solid ${isSelected ? theme.accent : `rgba(${theme.accentRgb},0.15)`}`,
                      background: isSelected
                        ? `linear-gradient(135deg, rgba(${theme.accentRgb},0.2), rgba(${theme.accentRgb},0.08))`
                        : `rgba(${theme.accentRgb},0.04)`,
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 6,
                      textAlign: "left",
                      transition: "all 0.2s ease",
                      boxShadow: isSelected ? `0 0 16px rgba(${theme.accentRgb},0.2)` : "none",
                    }}
                  >
                    <Icon
                      size={16}
                      color={isSelected ? theme.accentLight : theme.accent}
                      strokeWidth={1.5}
                    />
                    <div>
                      <div style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: isSelected ? theme.accentLight : theme.text,
                        marginBottom: 1,
                        letterSpacing: "-0.01em",
                      }}>
                        {s.label}
                      </div>
                      <div style={{
                        fontSize: 9,
                        color: theme.textMuted,
                        lineHeight: 1.3,
                      }}>
                        {s.desc}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
