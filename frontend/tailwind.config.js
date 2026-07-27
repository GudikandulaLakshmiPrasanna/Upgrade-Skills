/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    // DaisyUI ప్లగిన్ ఇక్కడ యాడ్ చేశాం
    require('daisyui'),
  ],
  daisyui: {
    themes: ["light", "dark"], // లైట్, డార్క్ థీమ్స్ ఎనేబుల్ అయిపోతాయి
  },
}