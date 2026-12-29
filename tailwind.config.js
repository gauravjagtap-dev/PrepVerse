/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/Dashboard/**/*.{js,jsx,ts,tsx}",
    "./src/aptitude/**/*.{js,jsx,ts,tsx}",
    "./src/Coding Problems/**/*.{js,jsx,ts,tsx}",
    "./src/Chatbot/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      transformOrigin: {
        'center': 'center',
      },
    },
  },
  plugins: [],
}
