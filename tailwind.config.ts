import type { Config } from "tailwindcss";

// Semantic tokens: components use these names, never raw hex values.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: "#8e98f1", soft: "#a3acf6", line: "#9ea7f5" },
        board: { DEFAULT: "#33357a", deep: "#26286a" },
        tile: { DEFAULT: "#45479f", edge: "#2d2f7c", win: "#6466c9", num: "#5759b4" },
        dot: "#8f94f5",
        piece: { x: "#bfe6ff", o: "#f6a8e8" },
        chip: { pink: "#f9cdef", yellow: "#fbe4ae", cyan: "#c7f1f2" },
        ink: { DEFAULT: "#26286a", soft: "#4b4d93" },
        note: "#f6edcc",
      },
      fontFamily: {
        display: ["'Lilita One'", "system-ui", "sans-serif"],
        body: ["'Fredoka Variable'", "system-ui", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      boxShadow: {
        tile: "0 6px 0 0 #2d2f7c",
        "tile-press": "0 2px 0 0 #2d2f7c",
        board: "0 14px 0 0 #26286a, 0 30px 60px -20px rgba(30, 32, 100, 0.55)",
        float: "0 8px 0 0 #2d2f7c",
      },
      keyframes: {
        bob: { "0%,100%": { transform: "translateY(0) rotate(var(--r))" }, "50%": { transform: "translateY(-10px) rotate(var(--r))" } },
        pop: { "0%": { transform: "scale(0.4)", opacity: "0" }, "70%": { transform: "scale(1.12)" }, "100%": { transform: "scale(1)", opacity: "1" } },
      },
      animation: { bob: "bob 6s ease-in-out infinite", pop: "pop 220ms ease-out both" },
    },
  },
  plugins: [],
};

export default config;
