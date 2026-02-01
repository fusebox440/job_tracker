/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      display: ['Poppins', 'system-ui', 'sans-serif'],
    },
    boxShadow: {
      sm: "0 2px 4px 0 rgba(0, 0, 0, 0.1)",
      DEFAULT: "0 4px 12px 0 rgba(0, 0, 0, 0.15)",
      md: "0 8px 20px -2px rgba(0, 0, 0, 0.2)",
      lg: "0 16px 32px -4px rgba(0, 0, 0, 0.25)",
      xl: "0 24px 48px -8px rgba(0, 0, 0, 0.3)",
      '2xl': "0 32px 64px -12px rgba(0, 0, 0, 0.35)",
      glow: "0 0 20px rgba(34, 197, 94, 0.3)",
      'glow-lg': "0 0 40px rgba(34, 197, 94, 0.4)",
      neon: "0 0 25px rgba(59, 130, 246, 0.6), 0 0 50px rgba(59, 130, 246, 0.4)",
      glass: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
      none: "none",
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      // Deep Ocean Theme
      ocean: {
        50: "#f0f9ff",
        100: "#e0f2fe", 
        200: "#bae6fd",
        300: "#7dd3fc",
        400: "#38bdf8",
        500: "#0ea5e9", // Primary Blue
        600: "#0284c7",
        700: "#0369a1",
        800: "#075985", // Deep Ocean
        850: "#064569",
        900: "#0c4a6e", // Deepest Ocean
        950: "#082f49",
      },
      slate: {
        50: "#f8fafc",
        100: "#f1f5f9",
        200: "#e2e8f0", 
        300: "#cbd5e1",
        400: "#94a3b8",
        500: "#64748b",
        600: "#475569",
        700: "#334155", // Dark UI
        800: "#1e293b", // Darker UI
        850: "#172033",
        900: "#0f172a", // Darkest BG
        950: "#020617",
      },
      // Electric Accents
      electric: {
        300: "#7dd3fc",
        400: "#22d3ee", // Cyan Electric
        500: "#06b6d4",
        600: "#0891b2",
        700: "#0e7490",
      },
      lime: {
        300: "#bef264",
        400: "#a3e635", // Bright Lime
        500: "#84cc16",
        600: "#65a30d",
      },
      // Status Colors  
      success: {
        300: "#86efac",
        400: "#4ade80",
        500: "#22c55e", // Success Green
        600: "#16a34a",
        700: "#15803d",
        800: "#166534",
        900: "#14532d"
      },
      warning: {
        300: "#fcd34d",
        400: "#fbbf24",
        500: "#f59e0b", // Warning Amber
        600: "#d97706",
      },
      danger: {
        300: "#fca5a5", 
        400: "#f87171",
        500: "#ef4444", // Danger Red
        600: "#dc2626",
        700: "#b91c1c",
        800: "#991b1b",
        900: "#7f1d1d"
      },
      // Neutral Grays
      neutral: {
        50: "#fafafa",
        100: "#f5f5f5",
        200: "#e5e5e5",
        300: "#d4d4d4",
        400: "#a3a3a3", // Medium Gray
        500: "#737373",
        600: "#525252",
        700: "#404040", // UI Gray
        800: "#262626",
        900: "#171717"
      }
    },
    extend: {
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient': 'gradient 3s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(34, 197, 94, 0.6)' }
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh': 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
      },
      backgroundSize: {
        'mesh': '20px 20px',
      }
    },
  },
  plugins: [],
};
