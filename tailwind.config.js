/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            DEFAULT: "#0098DA",
            dark: "#0077AD",
            deep: "#04374A",
            light: "#E5F5FC",
          },
          magenta: {
            DEFAULT: "#EC268F",
            dark: "#B81C6E",
            deep: "#4E1032",
            light: "#FDE6F1",
          },
          gold: {
            DEFAULT: "#FFCF27",
            dark: "#D9AE00",
            light: "#FFF7DA",
          },
          ink: "#201E1E",
        },
      },
      keyframes: {
        "logo-in": {
          "0%": { opacity: "0", transform: "translateY(-4px) scale(0.94)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "logo-in": "logo-in 600ms cubic-bezier(0.22, 1, 0.36, 1) backwards",
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}