/** Thème Tailwind. Après modification : npm run build */
module.exports = {
  content: ["./index.html", "./assets/js/*.js"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"]
      },
      colors: {
        rhum: {
          dark: "#0f0a07",
          wood: "#18100c",
          card: "#221712",
          border: "#3a271d",
          amber: "#d97706",
          copper: "#c87533",
          gold: "#e5a93c",
          cream: "#f5ece1",
          muted: "#a89685"
        }
      }
    }
  }
};
