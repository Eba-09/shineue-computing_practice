import Link from 'next/link';
import TopBar from './TopBar';
import { studentLogout } from '@/app/actions';

export default function StudentBar({ name, cls }) {
  return (
    <TopBar>
      <span>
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
