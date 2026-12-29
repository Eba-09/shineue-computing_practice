import Link from 'next/link';
import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import TeacherBar from '@/components/TeacherBar';
import WsProgress from '@/components/WsProgress';
import { getStudentSession, isTeacher } from '@/lib/session';
import { getClass } from '@/lib/db';
import { getT, getLang } from '@/lib/lang';
import { TERMS, sheetsForGrade, termStart, isOpen, allQuestions, totalMarks } from '@/lib/worksheet';

export const dynamic = 'force-dynamic';

const ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

export default async function Worksheets({ searchParams }) {
  const tr = getT();
  const s = getStudentSession();
  const teacher = !s && isTeacher();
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
          <h1>Worksheets · {tr(`Grade ${grade}`, `${grade}-р анги`)}</h1>
          <p className="muted" hidden={sheets.length === 0}>
            {tr('Each term has two worksheets, A and B. You can do the questions in your notebook. Write the Python tasks in the Compiler.', 'Хичээлийн улирал бүр дээрх ажлын хуудас A, B гэсэн хоёр хувилбартай. Асуултыг дэвтэрт хийж болно. Python код бичих дасгалыг сайтын Compiler хэсэгт хийнэ үү.')}
          </p>
        </div>

        {teacher && (
          <div className="seg" role="tablist" aria-label="Grade">
            {[6, 7, 8].map((g) => (
              <Link key={g} href={`/worksheets?g=${g}`} className={g === grade ? 'on' : ''}>
                {tr(`Grade ${g}`, `${g}-р анги`)}
              </Link>
            ))}
          </div>
        )}

        {sheets.length === 0 && (
          <div className="empty">{tr('There are no worksheets for this grade yet.', 'Энэ ангид одоогоор worksheet алга.')}</div>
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
                  <h2>{tr(`Term ${ROMAN[t]}`, `${ROMAN[t]} улирал`)}</h2>
                  {!open && start && <span className="muted small">{tr(`Opens ${Number(start.slice(8, 10))} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(start.slice(5, 7)) - 1]}`, `${Number(start.slice(5, 7))}-р сарын ${Number(start.slice(8, 10))}-нд нээгдэнэ`)}</span>}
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
                            {tr(`${allQuestions(x).length} questions · ${totalMarks(x)} marks`, `${allQuestions(x).length} асуулт · ${totalMarks(x)} оноо`)}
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
                    <span className="muted small">{tr('By topic:', 'Сэдвээр нь:')}</span>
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
