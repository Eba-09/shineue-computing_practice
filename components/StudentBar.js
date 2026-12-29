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
  const sub = cls ? t(`Class ${cls}`, `${cls} анги`) : '';
  return <TopBar nav={nav} active={active} menu={{ name, sub, pinHref: '/pin', logout: studentLogout }} />;
}
