import { motion } from "framer-motion";
import themes, { type ThemeKey } from "../lib/themes";

const LABELS: Record<ThemeKey, string> = {
  liquidNitrogen: "❄️",
  solcoreFlare: "☀️",
  emeraldGrid: "⚡",
};

interface Props {
  active: ThemeKey;
  onChange: (k: ThemeKey) => void;
}

export default function ThemeSwitcher({ active, onChange }: Props) {
  return (
    <div style={{
      position: "fixed",
      top: "50%",
      right: 16,
      transform: "translateY(-50%)",
      zIndex: 100,
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}>
      {(Object.keys(themes) as ThemeKey[]).map((key) => {
        const t = themes[key];
        const isActive = key === active;
        return (
          <motion.button
            key={key}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(key)}
            title={t.name}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: `2px solid ${isActive ? t.accent : "rgba(255,255,255,0.1)"}`,
              background: isActive
                ? `linear-gradient(135deg, ${t.accent}, ${t.accentDark})`
                : "rgba(255,255,255,0.05)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              boxShadow: isActive ? `0 0 12px rgba(${t.accentRgb},0.5)` : "none",
              transition: "all 0.2s ease",
              backdropFilter: "blur(8px)",
            }}
          >
            {LABELS[key]}
          </motion.button>
        );
      })}
    </div>
  );
}
