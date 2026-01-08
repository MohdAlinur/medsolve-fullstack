/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: { 
        medsolve: {
          'primary': '#1ABC9C', //500
          'secondary': '#A1E070', //300
          'accent': '#17A589', //600
          'background': '#148F77', //700
        },
      },
      gridTemplateColumns: {
        // This is no longer used in the JSX, but kept here as per your original config
        'auto': 'repeat(auto-fill, minmax(200px, 1fr))',
      }, 
    },
  },
  plugins: [],
}