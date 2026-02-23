/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                inter: ["var(--font-inter)", "system-ui", "sans-serif"],
            },
            colors: {
                bgPrimary: "#080c14",
                bgSurface: "#0f172a",
                bgCard: "#1e293b",
                accentBlue: "#3b82f6",
                accentCyan: "#06b6d4",
            },
        },
    },
    plugins: [],
};
