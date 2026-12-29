import Link from 'next/link';
import UserMenu from './UserMenu';
import { getT, getTheme } from '@/lib/lang';

// menu: props for the account menu on the right ({ name, sub, pinHref, logout }).
// Without a user it is still there, holding just language and theme.
export default function TopBar({ nav, active, menu = {} }) {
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
              <Link key={href} href={href} className={active === href ? 'on' : ''} aria-current={active === href ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        )}
        <div className="who">
          <UserMenu {...menu} theme={getTheme()} />
        </div>
      </div>
    </header>
  );
}
