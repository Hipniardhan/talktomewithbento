window.tailwind = window.tailwind || {};

tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        night: "#07080c",
      },
      boxShadow: {
        cyanGlow: "0 0 0 1px rgba(34, 211, 238, 0.18), 0 0 36px rgba(34, 211, 238, 0.12)",
        emeraldGlow: "0 0 0 1px rgba(52, 211, 153, 0.18), 0 0 36px rgba(16, 185, 129, 0.14)",
      },
    },
  },
};
