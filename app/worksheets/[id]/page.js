import Link from 'next/link';
import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import TeacherBar from '@/components/TeacherBar';
import WorksheetView from '@/components/WorksheetView';
import { getStudentSession, isTeacher } from '@/lib/session';
import { getClass } from '@/lib/db';
import { getSheet, isOpen, publicSheet } from '@/lib/worksheet';
import { getT, getLang } from '@/lib/lang';

export const dynamic = 'force-dynamic';

export default async function WorksheetPage({ params, searchParams }) {
  const t = getT();
  const s = getStudentSession();
  const teacher = !s && isTeacher();
  const sheet = getSheet(params.id);
  let bar;
  let who;
  if (s && !teacher) {
    if (s.mc) redirect('/pin');
    const cls = await getClass(s.classId);
    if (!cls) redirect('/');
    bar = <StudentBar name={s.name} cls={cls.name} active="/worksheets" />;
    who = s.id;
    if (!sheet || sheet.grade !== cls.grade || !isOpen(sheet)) {
      return (
        <>
          {bar}
          <main className="wrap">
            <div className="empty">
              {t('This worksheet is not open yet.', 'Энэ worksheet одоогоор нээлттэй биш байна.')} <Link href="/worksheets">{t('Back', 'Буцах')}</Link>
            </div>
          </main>
        </>
      );
    }
  } else if (teacher) {
    if (!sheet) redirect('/worksheets');
    bar = <TeacherBar active="/worksheets" />;
    who = 'teacher';
  } else {
    redirect('/');
  }

  return (
    <>
      {bar}
      <main className="wrap ws-wrap">
        <WorksheetView
          sheet={publicSheet(sheet)}
          who={who}
          topic={searchParams.t || null}
          back={teacher ? `/worksheets?g=${sheet.grade}` : '/worksheets'}
        />
      </main>
    </>
  );
}
