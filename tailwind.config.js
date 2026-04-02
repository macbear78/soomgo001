/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          sky: '#4FC3F7',
          skySoft: '#E3F2FD',
          navy: '#0F172A',
          cta: '#FF6A00',
        },
      },
      fontFamily: {
        sans: [
          'Apple SD Gothic Neo',
          'Malgun Gothic',
          'Noto Sans KR',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        card:
          '0 10px 40px rgba(79, 195, 247, 0.12), 0 0 0 1px rgba(227, 242, 253, 0.9)',
        emphasis:
          '0 12px 48px rgba(79, 195, 247, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
      },
      animation: {
        'fade-up': 'fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        /** 회원가입 CTA 시선 유도 (과하지 않게) */
        'cta-pulse': 'ctaPulse 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ctaPulse: {
          '0%, 100%': {
            boxShadow: '0 4px 20px rgba(255, 106, 0, 0.35)',
          },
          '50%': {
            boxShadow: '0 8px 32px rgba(255, 106, 0, 0.55)',
          },
        },
      },
    },
  },
  plugins: [],
}
