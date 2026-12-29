import Link from 'next/link';
import TopBar from './TopBar';
import { studentLogout } from '@/app/actions';

const NAV = [
  ['/learn', 'Хичээл'],
  ['/worksheets', 'Worksheet'],
  ['/compiler', 'Compiler'],
  ['/progress', 'Миний явц'],
];

export default function StudentBar({ name, cls, active }) {
  return (
    <TopBar nav={NAV} active={active}>
      <span className="who-name">
        <strong>{name}</strong> · {cls}
      </span>
      <Link href="/pin" className="btn ghost sm">
        PIN солих
      </Link>
      <form action={studentLogout}>
        <button className="btn ghost sm">Гарах</button>
      </form>
    </TopBar>
  );
}
