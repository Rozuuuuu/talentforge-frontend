/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00288e',
        'on-primary': '#ffffff',
        'on-surface': '#191c1e',
        'on-surface-variant': '#444653',
        'surface': '#f8f9fb',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f3f4f6',
        'surface-variant': '#e1e2e4',
        'outline-variant': '#c4c5d5',
        'text-muted': '#6B7280',
        'secondary-container': '#dce3ec',
        'status-medium': '#F59E0B',
        'status-high': '#10B981',
        'status-low': '#EF4444',
        'surface-tint': '#3755c3',
        'background': '#f8f9fb',
      },
    },
  },
  plugins: [],
}