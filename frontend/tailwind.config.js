/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F5EFE6",
          raised: "#FFFDFC"
        },
        ink: {
          DEFAULT: "#1D1D1D",
          muted: "#666666",
          onDeep: "#F5EFE6"
        },
        accent: {
          DEFAULT: "#8A5A44",
          hover: "#6F4434",
          soft: "#F0EAE1",
          deep: "#6F4434"
        },
        deep: {
          DEFAULT: "#1D1D1D",
          raised: "#2A2A2A"
        },
        line: "#E6DED3",
        lineDeep: "rgba(230,222,211,0.5)",
        success: "#2E8B57"
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"]
      },
      backgroundImage: {
        "dot-texture":
          "radial-gradient(circle, rgba(29,29,29,0.06) 1px, transparent 1px)"
      },
      backgroundSize: {
        dots: "24px 24px"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        drawIn: {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 1.8s infinite linear"
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.05)",
        cardHover: "0 14px 40px rgba(0,0,0,0.08)",
        glowAccent: "0 0 0 1px rgba(138,90,68,0.15), 0 12px 32px -10px rgba(138,90,68,0.2)"
      }
    }
  },
  plugins: []
};
