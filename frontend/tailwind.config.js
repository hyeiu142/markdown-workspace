/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: '#0f1117',
          1: '#161b27',
          2: '#1c2333',
          3: '#242d3f',
        },
        accent: {
          DEFAULT: '#6366f1',
          hover: '#4f52d9',
          muted: 'rgba(99,102,241,0.15)',
        },
        border: 'rgba(255,255,255,0.07)',
      },
      typography: (theme) => ({
        invert: {
          css: {
            '--tw-prose-body': theme('colors.slate[300]'),
            '--tw-prose-headings': theme('colors.white'),
            '--tw-prose-links': theme('colors.indigo[400]'),
            '--tw-prose-code': theme('colors.indigo[300]'),
            '--tw-prose-pre-bg': theme('colors.slate[900]'),
            '--tw-prose-quotes': theme('colors.slate[400]'),
            '--tw-prose-hr': theme('colors.white / 10%'),
          },
        },
      }),
    },
  },
  plugins: [],
}
