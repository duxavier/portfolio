/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
        muted: '#64748b',
        primary: '#2563eb',
        surface: '#0b1220',
        panel: '#0f172a',
        border: '#1f2937',
      },
    },
  },
  plugins: [],
};
