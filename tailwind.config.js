/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        theme: {
          bg: {
            light: '#F7F5F0',
            dark: '#0B0C0E',
          },
          surface: {
            light: '#EDE9E0',
            dark: '#141619',
          },
          border: {
            light: '#DAD4C8',
            dark: '#24272C',
          },
          ink: {
            light: '#111215',
            dark: '#F3F1EC',
          },
          muted: {
            light: '#595D66',
            dark: '#989DA8',
          },
          accent: {
            light: '#D94423',
            dark: '#FF623D',
          },
          shipped: {
            light: '#15803D',
            dark: '#22C55E',
          },
        },
      },
      fontFamily: {
        display: ['Outfit', '"IBM Plex Sans Arabic"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
