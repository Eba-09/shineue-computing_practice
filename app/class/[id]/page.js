import Link from 'next/link';
import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import StudentLogin from '@/components/StudentLogin';
import { getClass, listStudents } from '@/lib/db';
import { getT, getLang } from '@/lib/lang';

export const dynamic = 'force-dynamic';

export default async function ClassPage({ params }) {
  const t = getT();
  const cls = await getClass(params.id);
  if (!cls) notFound();
  const students = (await listStudents(cls.id)).map((s) => ({ id: s.id, name: s.name }));
  return (
    <>
      <TopBar />
      <main className="wrap">
        <Link href="/" className="back">← {t('Change class', 'Анги солих')}</Link>
        <p className="eyebrow" style={{ marginTop: 18 }}>{t(`Class ${cls.name}`, `${cls.name} анги`)}</p>
        <h1 style={{ marginTop: 6 }}>{t('Pick your name and enter your PIN', 'Нэрээ сонгоод PIN кодоо оруул')}</h1>
        <StudentLogin students={students} />
      </main>
    </>
  );
}
