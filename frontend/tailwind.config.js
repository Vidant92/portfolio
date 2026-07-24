/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F6F4EF",
          raised: "#FCFCFB"
        },
        ink: {
          DEFAULT: "#161616",
          muted: "#5F6368",
          onDeep: "#F6F4EF"
        },
        accent: {
          DEFAULT: "#2563EB",
          hover: "#1D4ED8",
          soft: "#EFF6FF",
          deep: "#1D4ED8"
        },
        orange: {
          DEFAULT: "#FF6A3D",
          soft: "#FFF4F0"
        },
        deep: {
          DEFAULT: "#111827",
          raised: "#1F2937"
        },
        line: "#E4DED4",
        lineDeep: "rgba(255,255,255,0.12)",
        success: "#16A34A"
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"]
      },
      backgroundImage: {
        "dot-texture":
          "radial-gradient(circle, rgba(22,22,22,0.07) 1px, transparent 1px)"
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
        card: "0 1px 2px rgba(22,22,22,0.03), 0 12px 32px -12px rgba(22,22,22,0.08)",
        cardHover: "0 4px 12px rgba(22,22,22,0.06), 0 20px 40px -16px rgba(22,22,22,0.12)",
        glowAccent: "0 0 0 1px rgba(37,99,235,0.15), 0 16px 40px -12px rgba(37,99,235,0.25)"
      }
    }
  },
  plugins: []
};
