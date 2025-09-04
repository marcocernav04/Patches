/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'blue-dark': '#0B2545',
        'blue-medium': '#134074',
        'blue-light': '#8DA9C4',
        'gray-light': '#EEF4ED',
        'red-primary': '#D72631',
        'gray-dark': '#1E1E24'
      }
    },
  },
  plugins: [],
}

export default eslintConfig;
