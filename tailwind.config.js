/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0f172a', // Slate-900
          light: '#1e293b',   // Slate-800
        },
        accent: {
          DEFAULT: '#6366f1', // Indigo-500
          success: '#10b981', // Emerald-500
        }
      }
    },
  },
  plugins: [],
}
