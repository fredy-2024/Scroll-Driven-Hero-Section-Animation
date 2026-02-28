/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0d14",
        mist: "#d9dde7",
        sun: "#f5b84b",
        ember: "#f37a55",
        tide: "#4fc3d9"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(79, 195, 217, 0.25)"
      }
    }
  },
  plugins: []
};
