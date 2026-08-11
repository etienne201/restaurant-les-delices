import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette officielle issue du logo (cf. cahier des charges, section 3)
        ember: {
          50: "#FFF4EE",
          100: "#FFE4D2",
          200: "#FFC5A0",
          300: "#FFA166",
          400: "#FA8544",
          500: "#F46A30", // Orange principal
          600: "#DE5420",
          700: "#B8411A",
          800: "#93341A",
          900: "#782C19",
        },
        gold: {
          50: "#FEFBEA",
          100: "#FCF4C2",
          200: "#F9E98A",
          300: "#F5DD5F",
          400: "#F1D13C", // Doré / Accent
          500: "#E0B822",
          600: "#BC941A",
          700: "#8F7016",
          800: "#6B5417",
          900: "#584518",
        },
        anthracite: {
          50: "#F5F4F4",
          100: "#E5E3E2",
          200: "#C9C5C3",
          300: "#A29B98",
          400: "#726A67",
          500: "#4C4543",
          600: "#3A3433",
          700: "#2D2827",
          800: "#231F20", // Anthracite / Texte
          900: "#161313",
        },
        cream: "#FFFBF6",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        script: ["var(--font-caveat)", "cursive"],
      },
      backgroundImage: {
        "ember-arc":
          "linear-gradient(90deg, #F1D13C 0%, #F46A30 55%, #DE5420 100%)",
        "ember-radial":
          "radial-gradient(circle at 30% 20%, rgba(244,106,48,0.18), transparent 55%)",
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(35, 31, 32, 0.18)",
        "card-hover": "0 20px 40px -15px rgba(244, 106, 48, 0.35)",
        glow: "0 0 0 6px rgba(241, 209, 60, 0.15)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-soft": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.35)" },
          "50%": { boxShadow: "0 0 0 10px rgba(37,211,102,0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        float: "float 5s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
