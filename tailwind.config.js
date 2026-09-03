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
    },
  },
  plugins: [require('@tailwindcss/typography')],
}