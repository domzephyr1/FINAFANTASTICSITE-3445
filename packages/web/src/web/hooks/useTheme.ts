import { useState } from "react";
import themes, { type ThemeKey } from "../lib/themes";

// ─── MASTER SWITCH ───────────────────────────────────────────────────────────
const ACTIVE_THEME: ThemeKey = "liquidNitrogen";
// Options: "liquidNitrogen" | "solcoreFlare" | "emeraldGrid"
// ─────────────────────────────────────────────────────────────────────────────

export function useTheme() {
  const [themeKey, setThemeKey] = useState<ThemeKey>(ACTIVE_THEME);
  const theme = themes[themeKey];

  return { theme, themeKey, setThemeKey, allThemeKeys: Object.keys(themes) as ThemeKey[] };
}
