export default {
  darkMode: "class", // pakai class 'dark' untuk mode gelap
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3B82F6", // biru Tailwind
          dark: "#2563EB",
        },
        background: {
          light: "#FFFFFF",
          dark: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mon)", "ui-monospace", "SFMono-Regular"],
      },
    },
  },
  plugins: [],
};
