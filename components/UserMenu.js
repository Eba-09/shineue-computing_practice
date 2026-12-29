'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLang, useT } from './Lang';

const YEAR = 60 * 60 * 24 * 365;
const setCookie = (k, v) => (document.cookie = `${k}=${v}; path=/; max-age=${YEAR}; samesite=lax`);

// The given name is the last word in the roster ("Batod Javkhlan" → J).
const initial = (name) => (String(name || '').trim().split(/\s+/).at(-1)?.[0] || '?').toUpperCase();

// One button on the right of the top bar. It opens a small panel with the account,
// language, theme, PIN change and log out, so the bar itself stays short.
export default function UserMenu({ name, sub, pinHref, logout, theme: theme0 }) {
  const t = useT();
  const lang = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(theme0);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pickLang = (l) => {
    if (l === lang) return;
    setCookie('lang', l);
    document.documentElement.lang = l;
    router.refresh();
  };
  const pickTheme = (v) => {
    setTheme(v);
    setCookie('theme', v);
    document.documentElement.dataset.theme = v;
  };

  return (
    <div className="umenu" ref={box}>
      <button
        type="button"
        className={`um-btn ${name ? '' : 'plain'}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={name ? `${name}: ${t('menu', 'цэс')}` : t('Settings', 'Тохиргоо')}
        onClick={() => setOpen((o) => !o)}
      >
        {name ? (
          <>
            <span className="um-av">{initial(name)}</span>
            <span className="um-name">{String(name).trim().split(/\s+/).at(-1)}</span>
          </>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
        <svg className="um-chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden>
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="um-panel" role="menu">
          {name && (
            <div className="um-head">
              <span className="um-av lg">{initial(name)}</span>
              <span>
                <b>{name}</b>
                {sub && <small>{sub}</small>}
              </span>
            </div>
          )}
          <div className="um-row">
            <span>{t('Language', 'Хэл')}</span>
            <div className="um-seg" role="group" aria-label={t('Language', 'Хэл')}>
              {[
                ['en', 'English'],
                ['mn', 'Монгол'],
              ].map(([l, label]) => (
                <button key={l} type="button" className={l === lang ? 'on' : ''} aria-pressed={l === lang} onClick={() => pickLang(l)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="um-row">
            <span>{t('Theme', 'Өнгө')}</span>
            <div className="um-seg" role="group" aria-label={t('Theme', 'Өнгө')}>
              {[
                ['light', t('Light', 'Цайвар')],
                ['dark', t('Dark', 'Бараан')],
              ].map(([v, label]) => (
                <button key={v} type="button" className={v === theme ? 'on' : ''} aria-pressed={v === theme} onClick={() => pickTheme(v)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          {(pinHref || logout) && <hr />}
          {pinHref && (
            <Link href={pinHref} className="um-item" role="menuitem" onClick={() => setOpen(false)}>
              {t('Change PIN', 'PIN солих')}
            </Link>
          )}
          {logout && (
            <form action={logout}>
              <button className="um-item danger" role="menuitem">
                {t('Log out', 'Гарах')}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
