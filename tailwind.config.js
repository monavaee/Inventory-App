/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/js/productView.js"],
  theme: {
    extend: {},
  },
  plugins: [require("@tailwindcss/forms")],
};
