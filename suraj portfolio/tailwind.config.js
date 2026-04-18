/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        slatewave: "#06111f",
        biosignal: "#3DFFAE",
        cyanova: "#64E4FF",
        aurora: "#0b1f35"
      },
      boxShadow: {
        glow: "0 0 24px rgba(61, 255, 174, 0.18)",
        glass: "0 20px 40px rgba(2, 6, 23, 0.28)"
      },
      fontFamily: {
        display: ["Space Grotesk", "IBM Plex Sans", "system-ui", "sans-serif"],
        body: ["IBM Plex Sans", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
