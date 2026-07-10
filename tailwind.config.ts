import type { Config } from "tailwindcss";

/* Design tokens — Master Prompt §3–7. Do not add accent colors. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#14B8A6", deep: "#0F9488", soft: "#CCFBF1" },
        canvas: { DEFAULT: "#FFFFFF", soft: "#F8F9FA" },
        surface: { dark: "#0D0F12", "dark-elevated": "#16191D" },
        hairline: { DEFAULT: "#E5E7EB", strong: "#D1D5DB" },
        ink: { DEFAULT: "#14171A", secondary: "#3A3F44", mute: "#6B7280", faint: "#9CA3AF" },
        "on-dark-mute": "rgba(255,255,255,0.7)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "Helvetica", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": ["56px", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-lg": ["40px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }],
        "heading-lg": ["28px", { lineHeight: "1.25", fontWeight: "600" }],
        "heading-md": ["22px", { lineHeight: "1.3", fontWeight: "600" }],
        "heading-sm": ["18px", { lineHeight: "1.4", fontWeight: "600" }],
        "card-title": ["17px", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6" }],
        "body-md": ["16px", { lineHeight: "1.55" }],
        "body-sm": ["14px", { lineHeight: "1.5" }],
        "button-md": ["15px", { lineHeight: "1", fontWeight: "600" }],
        caption: ["13px", { lineHeight: "1.4", fontWeight: "500" }],
        code: ["14px", { lineHeight: "1.5" }],
      },
      boxShadow: {
        "card-hover": "0 4px 16px rgba(0, 0, 0, 0.08)",
        "nav-scrolled": "0 1px 8px rgba(0, 0, 0, 0.06)",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
