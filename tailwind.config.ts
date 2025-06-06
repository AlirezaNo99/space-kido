/** @type {import('tailwindcss').Config} */
export default {
    content: [
      './src/app/**/*.{js,ts,jsx,tsx,mdx}', // Update to src/app
      './src/pages/**/*.{js,ts,jsx,tsx,mdx}', // If using pages/ under src/
      './src/components/**/*.{js,ts,jsx,tsx,mdx}', // If using components/ under src/
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }