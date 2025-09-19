// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",     // this single glob safely covers pages, components, product/, etc.
    // If you prefer explicit folders, include:
    // "./src/components/**/*.{js,jsx,ts,tsx}",
    // "./src/pages/**/*.{js,jsx,ts,tsx}",
    // "./src/context/**/*.{js,jsx,ts,tsx}",
  ],
  theme: { extend: {} },
  plugins: [],
};
