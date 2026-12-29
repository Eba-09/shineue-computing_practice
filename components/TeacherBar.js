import TopBar from './TopBar';
import { teacherLogout } from '@/app/actions';
import { getT } from '@/lib/lang';

export default function TeacherBar({ active }) {
  const t = getT();
  const nav = [
    ['/teacher', 'Dashboard'],
    ['/teacher/insights', t('Insights', 'Сэдвийн ойлголт')],
    ['/teacher/lessons', t('Lessons', 'Хичээл')],
    ['/teacher/setup', t('Classes', 'Анги')],
    ['/worksheets', 'Worksheets'],
    ['/compiler', 'Compiler'],
  ];
  return <TopBar nav={nav} active={active} menu={{ name: t('Teacher', 'Багш'), sub: t('Teacher account', 'Багшийн эрх'), logout: teacherLogout }} />;
}
