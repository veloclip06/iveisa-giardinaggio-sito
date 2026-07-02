/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F4",
        "cream-dark": "#F1EDE5",
        blu: "#16344F",
        "blu-scuro": "#0C2136",
        text: "#3B4652",
        whatsapp: { DEFAULT: "#1BA94C", hover: "#15803A" },
        gold: { DEFAULT: "#C08A3E", light: "#DDA95C" },
        border: "#E2DACB",
        muted: "#5A6470",
        placeholder: "#8A8271",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1100px" },
    },
  },
  plugins: [],
};