import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        sm: "1.5rem",
        md: "2rem",
        lg: "2rem",
        xl: "2rem",
        "2xl": "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1280px",
      },
    },

    extend: {
      colors: {
        primary: "#0A192F",
        secondary: "#006B58",

        background: "#F7F9FB",
        surface: "#FFFFFF",

        "surface-container-low": "#F2F4F6",
        "surface-container": "#ECEEF0",
        "surface-container-high": "#E6E8EA",
        "surface-container-highest": "#E0E3E5",

        "surface-variant": "#E0E3E5",

        "on-primary": "#FFFFFF",
        "on-secondary": "#FFFFFF",

        "on-surface": "#191C1E",
        "on-surface-variant": "#44474D",

        outline: "#75777E",
        "outline-variant": "#C5C6CD",

        "primary-container": "#0D1C32",
        "secondary-container": "#5FFBD6",

        tertiary: "#0A192F",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      fontSize: {
        hero: [
          "4rem",
          {
            lineHeight: "1.05",
            fontWeight: "700",
          },
        ],

        h1: [
          "3rem",
          {
            lineHeight: "1.1",
            fontWeight: "700",
          },
        ],

        h2: [
          "2.25rem",
          {
            lineHeight: "1.2",
            fontWeight: "700",
          },
        ],

        h3: [
          "1.5rem",
          {
            lineHeight: "1.3",
            fontWeight: "600",
          },
        ],

        body: [
          "1rem",
          {
            lineHeight: "1.8",
          },
        ],

        lead: [
          "1.125rem",
          {
            lineHeight: "1.9",
          },
        ],
      },

      maxWidth: {
        content: "720px",
      },

      boxShadow: {
        soft: "0 12px 30px rgba(15,23,42,.08)",
        elevated: "0 24px 60px rgba(15,23,42,.12)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },

      spacing: {
        section: "7rem",
      },
    },
  },

  plugins: [],
};

export default config;