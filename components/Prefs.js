'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useLang } from './Lang';

const YEAR = 60 * 60 * 24 * 365;
const setCookie = (k, v) => (document.cookie = `${k}=${v}; path=/; max-age=${YEAR}; samesite=lax`);

// EN | MN and light/dark switches in the top bar.
export default function Prefs({ theme: theme0 }) {
  const lang = useLang();
  const router = useRouter();
  const [theme, setTheme] = useState(theme0);

  const pickLang = (l) => {
    if (l === lang) return;
    setCookie('lang', l);
    document.documentElement.lang = l;
    router.refresh();
  };
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setCookie('theme', next);
    document.documentElement.dataset.theme = next;
  };

  return (
    <div className="prefs">
      <div className="langs" role="group" aria-label="Language">
        {['en', 'mn'].map((l) => (
          <button key={l} type="button" className={l === lang ? 'on' : ''} onClick={() => pickLang(l)} aria-pressed={l === lang}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <button type="button" className="theme-btn" onClick={flip} aria-label={theme === 'dark' ? 'Light theme' : 'Dark theme'} title={theme === 'dark' ? 'Light' : 'Dark'}>
        {theme === 'dark' ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
        )}
      </button>
    </div>
  );
}
