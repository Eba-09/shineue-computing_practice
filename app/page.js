import Link from 'next/link';
import TopBar from '@/components/TopBar';
import { listClasses } from '@/lib/db';
import { getStudentSession } from '@/lib/session';
import { getT, getLang } from '@/lib/lang';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const t = getT();
  const classes = await listClasses();
  const s = getStudentSession();
  const grades = [...new Set(classes.map((c) => c.grade))].sort((a, b) => a - b);

  return (
    <>
      <TopBar>
        {s ? (
          <Link href="/learn" className="btn sm">
            {s.name}: {t('continue', 'үргэлжлүүлэх')}
          </Link>
        ) : null}
      </TopBar>
      <main className="wrap">
        <h1 style={{ marginBottom: 18 }}>{t('Choose your class', 'Ангиа сонго')}</h1>
        {classes.length === 0 && (
          <div className="empty">
            {t('No classes yet. The teacher adds them in ', 'Анги хараахан нэмэгдээгүй байна. Багш ')}<Link href="/teacher/setup">{t('setup', 'тохиргоо')}</Link>{t('.', ' хэсгээс анги нэмнэ.')}
          </div>
        )}
        <div className="grades">
        {grades.map((g) => (
          <section className="grade" key={g}>
            <h2>{t(`Grade ${g}`, `${g}-р анги`)}</h2>
            <div className="tiles">
              {classes
                .filter((c) => c.grade === g)
                .map((c) => (
                  <Link key={c.id} href={`/class/${c.id}`} className="tile">
                    {c.name}
                  </Link>
                ))}
            </div>
          </section>
        ))}
        </div>
      </main>
    </>
  );
}
