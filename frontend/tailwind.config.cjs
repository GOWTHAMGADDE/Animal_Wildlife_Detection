module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        moss: "#6b8f71",
        bark: "#5b4a36",
        leaf: "#3b7d3f",
        skywash: "#79a9d1"
      },
      boxShadow: {
        glow: "0 10px 40px rgba(16, 185, 129, 0.25)"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        reveal: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0px)" }
        }
      },
      animation: {
        drift: "drift 4s ease-in-out infinite",
        reveal: "reveal 0.5s ease-out"
      }
    }
  },
  plugins: []
};
