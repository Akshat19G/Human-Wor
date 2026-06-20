import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        carbon: "#0D0D0D",
        signal: "#FF2D2D",
        ember: "#FF4545",
        ash: "#A0A0A0"
      },
      fontFamily: {
        display: [
          "SF Pro Display",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        red: "0 0 42px rgba(255, 45, 45, 0.24)"
      }
    }
  },
  plugins: []
};

export default config;
