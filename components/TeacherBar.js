import TopBar from './TopBar';
import { teacherLogout } from '@/app/actions';
import { getT } from '@/lib/lang';

export default function TeacherBar({ active }) {
  const t = getT();
  const nav = [
    ['/teacher', t('Dashboard', 'Dashboard')],
    ['/teacher/insights', t('Topic insights', 'Сэдвийн ойлголт')],
    ['/teacher/lessons', t('Lessons & slides', 'Хичээл ба слайд')],
    ['/teacher/setup', t('Classes & students', 'Анги ба сурагч')],
    ['/worksheets', 'Worksheets'],
    ['/compiler', 'Compiler'],
  ];
  return (
    <TopBar nav={nav} active={active}>
      <form action={teacherLogout}>
        <button className="btn ghost sm">{t('Log out', 'Гарах')}</button>
      </form>
    </TopBar>
  );
}
