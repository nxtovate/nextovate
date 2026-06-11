import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "hsl(var(--canvas))",
        panel: "hsl(var(--panel))",
        ink: "hsl(var(--ink))",
        soft: "hsl(var(--soft))",
        line: "hsl(var(--line))",
        accent: "hsl(var(--accent))",
        accent2: "hsl(var(--accent2))",
        warm: "hsl(var(--warm))"
      },
      boxShadow: {
        soft: "0 24px 80px rgba(29, 33, 48, .10)",
        dream: "0 30px 110px rgba(124, 104, 238, .20)",
        mint: "0 24px 90px rgba(32, 201, 151, .18)"
      },
      borderRadius: {
        dream: "2.2rem"
      },
      backgroundImage: {
        aurora: "radial-gradient(circle at 14% 18%, hsla(var(--accent), .28), transparent 28%), radial-gradient(circle at 78% 8%, hsla(var(--accent2), .25), transparent 24%), radial-gradient(circle at 65% 84%, hsla(var(--warm), .22), transparent 30%)",
        mesh: "linear-gradient(115deg, hsla(var(--accent), .08), transparent 32%), linear-gradient(245deg, hsla(var(--accent2), .12), transparent 35%)",
        dots: "radial-gradient(hsla(var(--ink), .13) 1px, transparent 1px)"
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translate3d(0,0,0) rotate(0deg)" }, "50%": { transform: "translate3d(0,-18px,0) rotate(1.5deg)" } },
        blob: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "33%": { transform: "translate(22px,-18px) scale(1.08)" }, "66%": { transform: "translate(-18px,18px) scale(.94)" } },
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "200% 50%" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } }
      },
      animation: {
        floaty: "floaty 7s ease-in-out infinite",
        blob: "blob 11s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
        marquee: "marquee 32s linear infinite"
      }
    }
  },
  plugins: []
};
export default config;
