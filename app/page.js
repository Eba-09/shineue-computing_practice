import Link from 'next/link';
import TopBar from '@/components/TopBar';
import { listClasses } from '@/lib/db';
import { getStudentSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const classes = await listClasses();
  const s = getStudentSession();
  const grades = [...new Set(classes.map((c) => c.grade))].sort((a, b) => a - b);

  return (
    <>
      <TopBar>
        {s ? (
          <Link href="/learn" className="btn sm">
            {s.name}: үргэлжлүүлэх
          </Link>
        ) : null}
      </TopBar>
      <section className="hero">
        <div className="hero-in">
          <img src="/logo.png" alt="Шинэ Үе сургууль" width="88" height="88" />
          <div>
            <h1>Мэдээллийн технологи</h1>
            <p>6–8-р анги. Ангиа сонгоод нэр, PIN кодоороо нэвтэрнэ.</p>
          </div>
        </div>
      </section>
      <main className="wrap">
        {classes.length === 0 && (
          <div className="empty">
            Анги хараахан нэмэгдээгүй байна. Багш <Link href="/teacher/setup">тохиргоо</Link> хэсгээс анги нэмнэ.
          </div>
        )}
        <div className="grades">
        {grades.map((g) => (
          <section className="grade" key={g}>
            <h2>{g}-р анги</h2>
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
