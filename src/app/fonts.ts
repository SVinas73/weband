import localFont from 'next/font/local'

export const newsreader = localFont({
  src: [
    { path: '../fonts/newsreader-latin-opsz-normal.woff2', style: 'normal', weight: '200 800' },
    { path: '../fonts/newsreader-latin-opsz-italic.woff2', style: 'italic', weight: '200 800' },
  ],
  variable: '--font-newsreader',
  display: 'swap',
  fallback: ['Iowan Old Style', 'Georgia', 'serif'],
})

export const dmSans = localFont({
  src: [{ path: '../fonts/dm-sans-latin-opsz-normal.woff2', style: 'normal', weight: '100 1000' }],
  variable: '--font-dm-sans',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
})
