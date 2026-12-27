// config/themes.ts
// ─────────────────────────────────────────────────────────────
// PUBLIC THEME DEFINITIONS (browser-safe)
//
// Three selectable themes:
//   1. default  → Navy / Royal Blue / Gold
//   2. emerald  → Deep Emerald / Emerald / Amber Gold
//   3. burgundy → Deep Burgundy / Crimson / Warm Gold
//
// The actual CSS variables are applied in app/globals.css
// via the data-theme attribute on <html>.
//
// SECURITY: No secrets here.
// ─────────────────────────────────────────────────────────────

// Allowed theme identifiers.
export type ThemeId = "default" | "emerald" | "burgundy";

// Shape of a single theme.
export interface ThemeTokens {
  id: ThemeId;
  name: string;
  description: string;
  colors: {
    navy: string;     // headers, sidebar, footer, hero
    primary: string;  // primary buttons, links, active states
    gold: string;     // buy / pay / approve highlights
    bg: string;       // page background
    surface: string;  // cards
    text: string;     // main text
  };
}

// The fallback theme when nothing valid is selected.
export const DEFAULT_THEME_ID: ThemeId = "default";

// All themes. Add a new one here and in app/globals.css.
export const themes: Record<ThemeId, ThemeTokens> = {
  default: {
    id: "default",
    name: "Navy & Gold",
    description: "Default Business Starter theme: Navy, Royal Blue, Gold.",
    colors: {
      navy: "#0B1220",
      primary: "#2563EB",
      gold: "#F5B301",
      bg: "#F1F5F9",
      surface: "#FFFFFF",
      text: "#111827",
    },
  },
  emerald: {
    id: "emerald",
    name: "Emerald Trade",
    description: "Alternative theme: Deep Emerald, Emerald Green, Amber Gold.",
    colors: {
      navy: "#052E2B",
      primary: "#059669",
      gold: "#F59E0B",
      bg: "#F1F5F9",
      surface: "#FFFFFF",
      text: "#111827",
    },
  },
  burgundy: {
    id: "burgundy",
    name: "Royal Burgundy",
    description: "Alternative theme: Deep Burgundy, Crimson, Warm Gold.",
    colors: {
      navy: "#1F0A14",
      primary: "#9F1239",
      gold: "#FBBF24",
      bg: "#F8F5F5",
      surface: "#FFFFFF",
      text: "#111827",
    },
  },
};

// Type guard: checks whether a string is a valid theme ID.
// Useful when reading a theme from storage or a database setting.
export function isValidThemeId(value: string): value is ThemeId {
  return value === "default" || value === "emerald" || value === "burgundy";
}

// Returns the theme tokens safely; falls back to default if invalid.
export function getTheme(themeId: string): ThemeTokens {
  return isValidThemeId(themeId) ? themes[themeId] : themes[DEFAULT_THEME_ID];
}

// Converts a theme into a CSS variable map.
// Used later by the theme controller to apply styles dynamically.
export function getThemeCssVars(themeId: string): Record<string, string> {
  const theme = getTheme(themeId);
  return {
    "--color-navy": theme.colors.navy,
    "--color-primary": theme.colors.primary,
    "--color-gold": theme.colors.gold,
    "--color-bg": theme.colors.bg,
    "--color-surface": theme.colors.surface,
    "--color-text": theme.colors.text,
  };
}
