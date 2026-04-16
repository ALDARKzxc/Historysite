import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2F5D9F",
        background: "#F5F7FA",
        accent: "#C94B4B",
        text: "#2A2A2A",
        ink: "#11233C",
        mist: "#D7E2F1"
      },
      boxShadow: {
        soft: "0 20px 50px rgba(47, 93, 159, 0.12)",
        float: "0 16px 40px rgba(42, 42, 42, 0.12)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        atlas:
          "radial-gradient(circle at top left, rgba(201, 75, 75, 0.15), transparent 32%), radial-gradient(circle at bottom right, rgba(47, 93, 159, 0.18), transparent 34%), linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(236, 241, 248, 0.95))"
      }
    }
  },
  plugins: []
};

export default config;

