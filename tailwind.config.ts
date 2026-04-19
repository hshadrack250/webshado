import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        neon: '#22d3ee',
        accent: '#34d399',
        base: '#020617',
      },
      boxShadow: {
        glow: '0 0 40px rgba(34, 211, 238, 0.25)',
      },
      backgroundImage: {
        circuit:
          "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.2), transparent 30%), radial-gradient(circle at 80% 80%, rgba(52,211,153,0.2), transparent 30%)",
      },
    },
  },
  plugins: [],
};

export default config;
