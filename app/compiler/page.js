import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import TeacherBar from '@/components/TeacherBar';
import PyRunner from '@/components/PyRunner';
import { getStudentSession, isTeacher } from '@/lib/session';
import { getClass } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Python compiler' };

export default async function CompilerPage({ searchParams }) {
  let bar;
  if (isTeacher()) bar = <TeacherBar active="/compiler" />;
  else {
    const s = getStudentSession();
    if (!s) redirect('/');
    if (s.mc) redirect('/pin');
    const cls = await getClass(s.classId);
    bar = <StudentBar name={s.name} cls={cls?.name || ''} active="/compiler" />;
  }
  const code = typeof searchParams.code === 'string' ? searchParams.code.slice(0, 5000) : null;
  return (
    <>
      {bar}
      <main className="wrap">
        <div className="page-title">
          <h1>Python compiler</h1>
          <p className="muted">Кодоо бичээд ажиллуулна. Код таны компьютер дээр ажилладаг тул интернэт удаан байсан ч хурдан.</p>
        </div>
        <PyRunner initialCode={code} />
      </main>
    </>
  );
}
