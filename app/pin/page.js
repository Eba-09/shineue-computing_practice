import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import ChangePin from '@/components/ChangePin';
import { getStudentSession } from '@/lib/session';
import { getClass } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function PinPage() {
  const s = getStudentSession();
  if (!s) redirect('/');
  const cls = await getClass(s.classId);
  return (
    <>
      <StudentBar name={s.name} cls={cls?.name || ''} />
      <main className="wrap">
        <ChangePin first={!!s.mc} />
      </main>
    </>
  );
}
