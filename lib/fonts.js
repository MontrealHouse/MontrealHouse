import localFont from 'next/font/local';

const interTight = localFont({
  src: '../app/fonts/inter-tight-variable.woff2',
  weight: '300 600',
  display: 'swap',
  variable: '--font-inter-tight',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
});

export { interTight };
