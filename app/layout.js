import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// Inter covers Mongolian Cyrillic (Ө, Ү); both fonts are self-hosted by Next at build time.
const sans = Inter({ subsets: ['latin', 'cyrillic', 'cyrillic-ext'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin', 'cyrillic'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  title: 'Computing Practice',
  description: 'Мэдээллийн технологийн хичээлийн дасгал',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e3680',
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
