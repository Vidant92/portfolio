/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAF8F5",
          raised: "#FFFFFF"
        },
        ink: {
          DEFAULT: "#121314",
          muted: "#6E6D68",
          onDeep: "#FAF8F5"
        },
        accent: {
          DEFAULT: "#FF522C",
          soft: "#FFF0EC",
          deep: "#E5401D"
        },
        deep: {
          DEFAULT: "#18191A",
          raised: "#222325"
        },
        line: "#E7E1D7",
        lineDeep: "rgba(255,255,255,0.08)",
        success: "#2D6A4F"
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"]
      },
      backgroundImage: {
        "dot-texture":
          "radial-gradient(circle, rgba(20,23,28,0.09) 1px, transparent 1px)"
      },
      backgroundSize: {
        dots: "22px 22px"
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
        card: "0 1px 2px rgba(20,17,10,0.04), 0 12px 32px -12px rgba(20,17,10,0.12)",
        cardHover: "0 4px 8px rgba(20,17,10,0.06), 0 24px 48px -16px rgba(20,17,10,0.18)",
        glowAccent: "0 0 0 1px rgba(255,90,54,0.12), 0 16px 40px -12px rgba(255,90,54,0.35)"
      }
    }
  },
  plugins: []
};
