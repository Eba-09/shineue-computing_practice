import Link from 'next/link';
import Prefs from './Prefs';
import { getT, getTheme } from '@/lib/lang';

export default function TopBar({ children, nav, active }) {
  const t = getT();
  return (
    <header className="top">
      <div className="top-in">
        <Link href="/" className="brand">
          <img src="/logo.png" alt={t('Shine Ue School', 'Шинэ Үе сургууль')} width="42" height="42" />
          <span className="bt">
            <b>Computing Practice</b>
            <span>{t('Shine Ue School', 'Шинэ Үе сургууль')}</span>
          </span>
        </Link>
        {nav && (
          <nav>
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className={active === href ? 'on' : ''}>
                {label}
              </Link>
            ))}
          </nav>
        )}
        <div className="who">
          {children}
          <Prefs theme={getTheme()} />
        </div>
      </div>
    </header>
  );
}
