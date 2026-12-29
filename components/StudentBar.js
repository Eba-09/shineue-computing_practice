import Link from 'next/link';
import TopBar from './TopBar';
import { studentLogout } from '@/app/actions';
import { getT } from '@/lib/lang';

export default function StudentBar({ name, cls, active }) {
  const t = getT();
  const nav = [
    ['/learn', t('Lessons', 'Хичээл')],
    ['/worksheets', 'Worksheets'],
    ['/compiler', 'Compiler'],
    ['/progress', t('My progress', 'Миний явц')],
  ];
  return (
    <TopBar nav={nav} active={active}>
      <span className="who-name">
        <strong>{name}</strong> · {cls}
      </span>
      <Link href="/pin" className="btn ghost sm">
        {t('Change PIN', 'PIN солих')}
      </Link>
      <form action={studentLogout}>
        <button className="btn ghost sm">{t('Log out', 'Гарах')}</button>
      </form>
    </TopBar>
  );
}
