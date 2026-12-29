import Link from 'next/link';
import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import TeacherBar from '@/components/TeacherBar';
import WsProgress from '@/components/WsProgress';
import { getStudentSession, isTeacher } from '@/lib/session';
import { getClass } from '@/lib/db';
import { TERMS, sheetsForGrade, termStart, isOpen, allQuestions, totalMarks } from '@/lib/worksheet';

export const dynamic = 'force-dynamic';

const ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

export default async function Worksheets({ searchParams }) {
  const teacher = isTeacher();
  const s = getStudentSession();
  let grade;
  let who;
  let bar;
  if (s && !teacher) {
    if (s.mc) redirect('/pin');
    const cls = await getClass(s.classId);
    if (!cls) redirect('/');
    grade = cls.grade;
    who = s.id;
    bar = <StudentBar name={s.name} cls={cls.name} active="/worksheets" />;
  } else if (teacher) {
    grade = [6, 7, 8].includes(Number(searchParams.g)) ? Number(searchParams.g) : 8;
    who = 'teacher';
    bar = <TeacherBar active="/worksheets" />;
  } else {
    redirect('/');
  }

  const sheets = sheetsForGrade(grade);

  return (
    <>
      {bar}
      <main className="wrap">
        <div className="page-title">
          <h1>Worksheet · {grade}-р анги</h1>
          <p className="muted">
            Хичээлийн улирал бүр дээрх ажлын хуудас A, B гэсэн хоёр хувилбартай. Асуултыг дэвтэрт хийж болно. Python код
            бичих дасгалыг сайтын Compiler хэсэгт хийнэ үү.
          </p>
        </div>

        {teacher && (
          <div className="seg" role="tablist" aria-label="Анги">
            {[6, 7, 8].map((g) => (
              <Link key={g} href={`/worksheets?g=${g}`} className={g === grade ? 'on' : ''}>
                {g}-р анги
              </Link>
            ))}
          </div>
        )}

        <div className="terms">
          {TERMS.map((t) => {
            const pair = sheets.filter((x) => x.term === t);
            if (!pair.length) return null;
            const open = teacher || isOpen(pair[0]);
            const start = termStart(grade, t);
            const topics = [...new Set(pair.flatMap((x) => allQuestions(x).map((q) => q.t)).filter(Boolean))];
            return (
              <section key={t} className={`term ${open ? '' : 'locked'}`}>
                <header>
                  <h2>{ROMAN[t]} улирал</h2>
                  {!open && start && <span className="muted small">{Number(start.slice(5, 7))}-р сарын {Number(start.slice(8, 10))}-нд нээгдэнэ</span>}
                </header>
                <div className="ws-pair">
                  {pair.map((x) =>
                    open ? (
                      <Link key={x.id} href={`/worksheets/${x.id}`} className="ws-card">
                        <span className="ws-v">{x.variant}</span>
                        <span className="ws-body">
                          <b>Worksheet {x.variant}</b>
                          <span className="muted small">{x.title}</span>
                          <span className="small">
                            {allQuestions(x).length} асуулт · {totalMarks(x)} оноо
                          </span>
                        </span>
                        <WsProgress who={who} id={x.id} total={totalMarks(x)} />
                      </Link>
                    ) : (
                      <div key={x.id} className="ws-card off">
                        <span className="ws-v">{x.variant}</span>
                        <span className="ws-body">
                          <b>Worksheet {x.variant}</b>
                          <span className="muted small">{x.title}</span>
                        </span>
                      </div>
                    )
                  )}
                </div>
                {open && topics.length > 0 && (
                  <div className="topic-list">
                    <span className="muted small">Сэдвээр нь:</span>
                    {topics.map((tp) => (
                      <span key={tp} className="topic">
                        {tp}
                        {pair.map((x) =>
                          allQuestions(x).some((q) => q.t === tp) ? (
                            <Link key={x.id} href={`/worksheets/${x.id}?t=${encodeURIComponent(tp)}`}>
                              {x.variant}
                            </Link>
                          ) : null
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
