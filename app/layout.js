import { Inter, JetBrains_Mono } from 'next/font/google';
import { LangProvider } from '@/components/Lang';
import { getLang, getTheme } from '@/lib/lang';
import './globals.css';

// Inter covers Mongolian Cyrillic (Ө, Ү); both fonts are self-hosted by Next at build time.
const sans = Inter({ subsets: ['latin', 'cyrillic', 'cyrillic-ext'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin', 'cyrillic'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  title: 'Computing Practice',
  description: 'Computing practice for Shine Ue School',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e3680',
};

export default function RootLayout({ children }) {
  const lang = getLang();
  return (
    <html lang={lang} data-theme={getTheme()} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
