// frontend/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Your custom colors
        rsps_blue: '#274b66',
        rsps_chocolatey: '#E97423', 
        rsps_white: '#FFF',
        rsps_offwhite: '#F5F6F5',
        rsps_black: '#000000',
        
        // Amber colors for your design
        amber: {
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
    },
  },
  plugins: [],
}