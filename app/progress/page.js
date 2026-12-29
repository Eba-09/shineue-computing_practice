import Link from 'next/link';
import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import { ColumnChart, BarList } from '@/components/Charts';
import { getStudentSession } from '@/lib/session';
import { getClass, getProgressForStudents, getWsResults } from '@/lib/db';
import { fmtShort, lessonLabel } from '@/lib/lessons';
import { getT, getLang } from '@/lib/lang';
import { studentLessons, byTopic, wsByTopic, wsBySheet, pct } from '@/lib/stats';

export const dynamic = 'force-dynamic';

export default async function MyProgress() {
  const tr = getT();
  const lang = getLang();
  const s = getStudentSession();
  if (!s) redirect('/');
  if (s.mc) redirect('/pin');
  const [cls, rows, ws] = await Promise.all([getClass(s.classId), getProgressForStudents([s.id]), getWsResults([s.id])]);
  if (!cls) redirect('/');

  const lessons = studentLessons(rows);
  const topics = byTopic(lessons);
  const got = lessons.reduce((n, l) => n + l.got, 0);
  const max = lessons.reduce((n, l) => n + l.max, 0);
  const qcRight = lessons.reduce((n, l) => n + (l.qc?.right || 0), 0);
  const qcDone = lessons.reduce((n, l) => n + (l.qc?.done || 0), 0);
  const sheets = wsBySheet(ws);
  const wsTopics = wsByTopic(ws);
  const wsGot = sheets.reduce((n, x) => n + x.got, 0);
  const wsMax = sheets.reduce((n, x) => n + x.max, 0);
  const weak = [...topics, ...wsTopics].filter((t) => t.pct !== null && t.pct < 60).sort((a, b) => a.pct - b.pct).slice(0, 3);

  return (
    <>
      <StudentBar name={s.name} cls={cls.name} active="/progress" />
      <main className="wrap">
        <div className="page-title">
          <h1>{tr('My progress', 'Миний явц')}</h1>
          <p className="muted">{tr('Your Quick check, exercise and worksheet scores.', 'Хичээл бүрийн Quick check, дасгал болон worksheet-ийн оноо.')}</p>
        </div>

        <div className="stats">
          <div className="stat hi">
            <span>{tr('Average score', 'Дундаж оноо')}</span>
            <b>{pct(got, max) ?? '—'}{max ? <small>%</small> : null}</b>
          </div>
          <div className="stat">
            <span>{tr('Lessons done', 'Хийсэн хичээл')}</span>
            <b>{lessons.length}</b>
          </div>
          <div className="stat">
            <span>{tr('Quick check correct', 'Quick check зөв')}</span>
            <b>
              {qcRight}
              <small> / {qcDone}</small>
            </b>
          </div>
          <div className="stat">
            <span>{tr('Worksheet marks', 'Worksheet оноо')}</span>
            <b>
              {wsGot}
              <small> / {wsMax}</small>
            </b>
          </div>
        </div>

        {lessons.length === 0 ? (
          <div className="empty">{tr('No scores yet. They show up here after you do a Quick check or an exercise.', 'Одоогоор дүн алга. Quick check эсвэл дасгал хийсний дараа энд харагдана.')}</div>
        ) : (
          <>
            <section className="box" style={{ marginTop: 6 }}>
              <h2 className="box-h">{tr('Score per lesson', 'Хичээл бүрийн оноо')}</h2>
              <ColumnChart
                items={lessons.map((l) => ({
                  key: l.lesson.id,
                  pct: l.pct,
                  label: l.lesson.no ?? '·',
                  sub: fmtShort(l.day),
                  tip: `${lessonLabel(l.lesson, lang)} · ${l.lesson.title}: ${l.pct}% (${l.got}/${l.max})`,
                }))}
              />
              <div className="table-scroll flat">
                <table className="plain">
                  <thead>
                    <tr>
                      <th>{tr('Date', 'Огноо')}</th>
                      <th>{tr('Lesson', 'Хичээл')}</th>
                      <th>Quick check</th>
                      <th>{tr('Exercises', 'Дасгал')}</th>
                      <th>%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...lessons].reverse().map((l) => (
                      <tr key={l.lesson.id}>
                        <td className="mono">{fmtShort(l.day)}</td>
                        <td>
                          {l.lesson.no ? `${l.lesson.no}. ` : ''}
                          {l.lesson.title}
                        </td>
                        <td>{l.qc ? `${l.qc.right} / ${l.qc.done}${l.qc.done < l.qc.n ? tr(` (of ${l.qc.n})`, ` (${l.qc.n}-аас)`) : ''}` : '—'}</td>
                        <td>{l.ex ? `${l.ex.score} / ${l.ex.done}` : '—'}</td>
                        <td>
                          <b>{l.pct}%</b>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="grid2" style={{ marginTop: 16 }}>
              <section className="box">
                <h2 className="box-h">{tr('By topic', 'Сэдвээр')}</h2>
                <BarList items={topics.map((t) => ({ key: t.topic, label: t.topic, pct: t.pct, note: `${t.got} / ${t.max}` }))} />
              </section>
              <section className="box">
                <h2 className="box-h">{tr('Topics to revise', 'Давтах сэдэв')}</h2>
                {weak.length ? (
                  <ul className="weak">
                    {weak.map((t) => (
                      <li key={t.topic}>
                        <b>{t.topic}</b>
                        <span className="muted"> · {t.pct}%</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">{tr('No topics below 60%.', '60%-иас доош сэдэв алга.')}</p>
                )}
                <p className="small muted" style={{ marginTop: 10 }}>
                  {tr('Revise these topics with a ', 'Эдгээр сэдвийг ')}<Link href="/worksheets">worksheet</Link>{tr('.', '-ээр давтаарай.')}
                </p>
              </section>
            </div>
          </>
        )}

        <section className="box" style={{ marginTop: 16 }}>
          <h2 className="box-h">Worksheet</h2>
          {sheets.length === 0 ? (
            <p className="muted">
              {tr('No worksheets checked yet. Start from ', 'Одоогоор шалгасан worksheet алга. ')}<Link href="/worksheets">Worksheets</Link>{tr('.', ' хэсгээс эхлээрэй.')}
            </p>
          ) : (
            <div className="grid2">
              <ul className="ws-done">
                {sheets.map((x) => (
                  <li key={x.id}>
                    <Link href={`/worksheets/${x.id}`}>
                      {tr(`Term ${x.sheet.term}`, `${x.sheet.term}-р улирал`)} · Worksheet {x.sheet.variant}
                    </Link>
                    <span className="mono">
                      {x.got} / {x.max}
                    </span>
                  </li>
                ))}
              </ul>
              <BarList items={wsTopics.map((t) => ({ key: t.topic, label: t.topic, pct: t.pct, note: `${t.got} / ${t.max}` }))} />
            </div>
          )}
        </section>
      </main>
    </>
  );
}
