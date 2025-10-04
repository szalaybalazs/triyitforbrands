import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["--font-poppins", ...defaultTheme.fontFamily.sans],
      },
      screens: {
        xs: "320px",
      },
      colors: {
        brand: {
          200: "#f5cda7",
          300: "#f3bf90",
          400: "#f0b279",
          500: "#eea562",
          600: "#eb984b",
          700: "#e98b34",
          800: "#e77d1d",
          900: "#e26587",
        },
        navy: {
          50: "#4c4096",
          100: "#433884",
          200: "#3a3173",
          300: "#312961",
          400: "#28224f",
          500: "#1f1a3d",
          600: "#16122b",
          700: "#0d0b19",
          800: "#040307",
        },
        coral: {
          100: "#f68ca2",
          200: "#f4748f",
          300: "#f35c7c",
          400: "#f14569",
          500: "#ef2d56",
          600: "#ed1543",
          700: "#d8103b",
          800: "#c10f34",
          900: "#a90d2e",
        },
      },
    },
  },
};
