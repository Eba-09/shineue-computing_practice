import Link from 'next/link';

export default function TopBar({ children, nav, active }) {
  return (
    <header className="top">
      <div className="top-in">
        <Link href="/" className="brand">
          <img src="/logo.png" alt="Шинэ Үе сургууль" width="42" height="42" />
          <span className="bt">
            <b>Computing Practice</b>
            <span>Шинэ Үе сургууль</span>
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
        <div className="who">{children}</div>
      </div>
    </header>
  );
}
