import Link from 'next/link';
import { redirect } from 'next/navigation';
import TeacherBar from '@/components/TeacherBar';
import { BarList, heat } from '@/components/Charts';
import { isTeacher } from '@/lib/session';
import { listClasses, listStudents, getProgressForStudents, getWsResults } from '@/lib/db';
import { fmtShort, lessonLabel } from '@/lib/lessons';
import { getT, getLang } from '@/lib/lang';
import { studentLessons, byTopic, wsByTopic, topicOf, pct } from '@/lib/stats';

export const dynamic = 'force-dynamic';

const LOW = 60; // below this a topic counts as not yet understood

function Heat({ p, tip }) {
  return (
    <span className={`hc ${heat(p)}`} data-tip={tip}>
      {p === null || p === undefined ? '·' : p}
    </span>
  );
}

export default async function Insights({ searchParams }) {
  if (!isTeacher()) redirect('/teacher');
  const tr = getT();
  const lang = getLang();
  const classes = await listClasses();
  const cls = classes.find((c) => c.id === searchParams.class) || classes[0];
  if (!cls) redirect('/teacher/setup');

  const students = await listStudents(cls.id);
  const ids = students.map((s) => s.id);
  const [rows, ws] = await Promise.all([getProgressForStudents(ids), getWsResults(ids)]);

  // per student
  const per = students.map((st) => {
    const lessons = studentLessons(rows.filter((r) => r.student_id === st.id));
    const topics = byTopic(lessons);
    const wsTopics = wsByTopic(ws.filter((r) => r.student_id === st.id));
    const got = lessons.reduce((n, l) => n + l.got, 0) + wsTopics.reduce((n, t) => n + t.got, 0);
    const max = lessons.reduce((n, l) => n + l.max, 0) + wsTopics.reduce((n, t) => n + t.max, 0);
    return { st, lessons, topics, wsTopics, pct: pct(got, max) };
  });

  // lesson columns, oldest first
  const lessonMap = new Map();
  per.forEach((p) => p.lessons.forEach((l) => lessonMap.set(l.lesson.id, l)));
  const cols = [...lessonMap.values()].sort((a, b) => String(a.day).localeCompare(String(b.day)));
  const colAvg = (id) => {
    let g = 0;
    let m = 0;
    per.forEach((p) => {
      const l = p.lessons.find((x) => x.lesson.id === id);
      if (l) {
        g += l.got;
        m += l.max;
      }
    });
    return pct(g, m);
  };

  // topics (lesson units + worksheet topics) for the whole class
  const topicAgg = (key) => {
    const m = new Map();
    per.forEach((p) =>
      p[key].forEach((t) => {
        const cur = m.get(t.topic) || { topic: t.topic, got: 0, max: 0, low: [] };
        cur.got += t.got;
        cur.max += t.max;
        if (t.pct !== null && t.pct < LOW) cur.low.push({ name: p.st.name, pct: t.pct });
        m.set(t.topic, cur);
      })
    );
    return [...m.values()].map((t) => ({ ...t, pct: pct(t.got, t.max) }));
  };
  const lessonTopics = topicAgg('topics');
  const wsTopicList = topicAgg('wsTopics');
  const attention = [...lessonTopics.map((t) => ({ ...t, src: tr('Lessons', 'Хичээл') })), ...wsTopicList.map((t) => ({ ...t, src: 'Worksheet' }))]
    .filter((t) => t.pct !== null)
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 6);

  const active = per.filter((p) => p.pct !== null);
  const classPct = pct(
    active.reduce((n, p) => n + p.lessons.reduce((a, l) => a + l.got, 0) + p.wsTopics.reduce((a, t) => a + t.got, 0), 0),
    active.reduce((n, p) => n + p.lessons.reduce((a, l) => a + l.max, 0) + p.wsTopics.reduce((a, t) => a + t.max, 0), 0)
  );
  const struggling = active
    .filter((p) => p.pct < LOW)
    .sort((a, b) => a.pct - b.pct)
    .map((p) => {
      const worst = [...p.topics, ...p.wsTopics].filter((t) => t.pct !== null).sort((a, b) => a.pct - b.pct)[0];
      return { ...p, worst };
    });
  const wsCols = wsTopicList.map((t) => t.topic);

  return (
    <>
      <TeacherBar active="/teacher/insights" />
      <main className="wrap">
        <div className="page-title">
          <h1>{tr('Topic insights', 'Сэдвийн ойлголт')}</h1>
          <p className="muted">
            {tr('From Quick check, exercise and worksheet scores. Only answered questions count.', 'Quick check, дасгал болон worksheet-ийн оноогоор. Зөвхөн хариулсан асуулт тооцогдоно.')}
          </p>
        </div>

        <div className="seg" role="tablist" aria-label="Class">
          {classes.map((c) => (
            <Link key={c.id} href={`/teacher/insights?class=${c.id}`} className={c.id === cls.id ? 'on' : ''}>
              {c.name}
            </Link>
          ))}
        </div>

        <div className="stats">
          <div className="stat hi">
            <span>{tr('Class average', 'Ангийн дундаж')}</span>
            <b>{classPct ?? '—'}{classPct !== null && <small>%</small>}</b>
          </div>
          <div className="stat">
            <span>{tr('Students with scores', 'Дүнтэй сурагч')}</span>
            <b>
              {active.length}
              <small> / {students.length}</small>
            </b>
          </div>
          <div className="stat">
            <span>{tr(`Below ${LOW}%`, `${LOW}%-иас доош`)}</span>
            <b>{struggling.length}</b>
          </div>
          <div className="stat">
            <span>{tr('Weakest topic', 'Хамгийн сул сэдэв')}</span>
            <b className="stat-text">{attention[0] ? `${attention[0].topic} · ${attention[0].pct}%` : '—'}</b>
          </div>
        </div>

        {active.length === 0 ? (
          <div className="empty">{tr('No scores in this class yet.', 'Энэ ангид одоогоор дүн алга.')}</div>
        ) : (
          <>
            <div className="grid2">
              <section className="box">
                <h2 className="box-h">{tr('Topics to watch', 'Анхаарах сэдэв')}</h2>
                <ul className="attn">
                  {attention.map((t) => (
                    <li key={t.src + t.topic}>
                      <div className="attn-top">
                        <b>{t.topic}</b>
                        <span className="pill">{t.src}</span>
                        <span className="mono attn-pct">{t.pct}%</span>
                      </div>
                      <div className="bl-track">
                        <i style={{ width: `${t.pct}%` }} />
                      </div>
                      {t.low.length > 0 && (
                        <p className="small muted">
                          {tr(`Below ${LOW}%:`, `${LOW}%-иас доош:`)} {t.low.sort((a, b) => a.pct - b.pct).map((x) => `${x.name} (${x.pct}%)`).join(', ')}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
              <section className="box">
                <h2 className="box-h">{tr('Students to watch', 'Анхаарах сурагчид')}</h2>
                {struggling.length === 0 ? (
                  <p className="muted">{tr(`No students below ${LOW}%.`, `${LOW}%-иас доош сурагч алга.`)}</p>
                ) : (
                  <table className="plain">
                    <thead>
                      <tr>
                        <th>{tr('Student', 'Сурагч')}</th>
                        <th>{tr('Average', 'Дундаж')}</th>
                        <th>{tr('Weakest topic', 'Хамгийн сул сэдэв')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {struggling.map((p) => (
                        <tr key={p.st.id}>
                          <td>{p.st.name}</td>
                          <td>
                            <b>{p.pct}%</b>
                          </td>
                          <td className="small">{p.worst ? `${p.worst.topic} (${p.worst.pct}%)` : '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            </div>

            <section style={{ marginTop: 22 }}>
              <h2 className="box-h">{tr('Lesson scores, %', 'Хичээл бүрийн оноо, хувиар')}</h2>
              <p className="small muted" style={{ marginBottom: 10 }}>
                {tr('Each cell is one student\'s score for a lesson. Hover to see the lesson name. A dot (·) means not done.', 'Нүд бүр нэг сурагчийн тухайн хичээлийн оноо. Хулганаа барьж хичээлийн нэрийг харна. Цэг (·) нь хийгээгүй гэсэн үг.')}
              </p>
              <div className="matrix-wrap">
                <table className="matrix heatmap">
                  <thead>
                    <tr>
                      <th className="nm">{tr('Student', 'Сурагч')}</th>
                      {cols.map((c) => (
                        <th key={c.lesson.id} title={`${lessonLabel(c.lesson, lang)} · ${c.lesson.title}`}>
                          <b>{c.lesson.no ?? '·'}</b>
                          {fmtShort(c.day)}
                        </th>
                      ))}
                      <th>{tr('Average', 'Дундаж')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {per.map((p) => (
                      <tr key={p.st.id}>
                        <td className="nm">{p.st.name}</td>
                        {cols.map((c) => {
                          const l = p.lessons.find((x) => x.lesson.id === c.lesson.id);
                          return (
                            <td key={c.lesson.id}>
                              <Heat p={l?.pct ?? null} tip={`${p.st.name} · ${c.lesson.title}${l ? `: ${l.got}/${l.max}` : ''}`} />
                            </td>
                          );
                        })}
                        <td>
                          <b>{p.pct ?? '—'}</b>
                        </td>
                      </tr>
                    ))}
                    <tr className="avg-row">
                      <td className="nm">{tr('Class average', 'Ангийн дундаж')}</td>
                      {cols.map((c) => (
                        <td key={c.lesson.id}>
                          <Heat p={colAvg(c.lesson.id)} tip={`${topicOf(c.lesson)} · ${c.lesson.title}`} />
                        </td>
                      ))}
                      <td>
                        <b>{classPct ?? '—'}</b>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Legend tr={tr} />
            </section>

            <section className="box" style={{ marginTop: 22 }}>
              <h2 className="box-h">{tr('By topic (lessons)', 'Сэдвээр (хичээл)')}</h2>
              <BarList items={lessonTopics.map((t) => ({ key: t.topic, label: t.topic, pct: t.pct, note: `${t.got} / ${t.max}` }))} />
            </section>

            <section style={{ marginTop: 22 }}>
              <h2 className="box-h">{tr('Worksheets by topic', 'Worksheet, сэдвээр')}</h2>
              {wsCols.length === 0 ? (
                <div className="empty">
                  {tr('No worksheet scores yet. They appear when students check worksheet answers.', 'Worksheet-ийн дүн алга. Сурагчид worksheet-ийн асуулт шалгахад энд гарна.')}
                </div>
              ) : (
                <>
                  <div className="matrix-wrap">
                    <table className="matrix heatmap">
                      <thead>
                        <tr>
                          <th className="nm">{tr('Student', 'Сурагч')}</th>
                          {wsCols.map((t) => (
                            <th key={t} className="ex">
                              {t}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {per
                          .filter((p) => p.wsTopics.length)
                          .map((p) => (
                            <tr key={p.st.id}>
                              <td className="nm">{p.st.name}</td>
                              {wsCols.map((t) => {
                                const x = p.wsTopics.find((y) => y.topic === t);
                                return (
                                  <td key={t}>
                                    <Heat p={x?.pct ?? null} tip={`${p.st.name} · ${t}${x ? `: ${x.got}/${x.max}` : ''}`} />
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        <tr className="avg-row">
                          <td className="nm">{tr('Class average', 'Ангийн дундаж')}</td>
                          {wsTopicList.map((t) => (
                            <td key={t.topic}>
                              <Heat p={t.pct} tip={`${t.topic}: ${t.got}/${t.max}`} />
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <Legend tr={tr} />
                </>
              )}
            </section>
          </>
        )}
      </main>
    </>
  );
}

function Legend({ tr }) {
  return (
    <div className="legend">
      {[
        ['h1', tr('under 40%', '40%-иас доош')],
        ['h2', '40–59%'],
        ['h3', '60–74%'],
        ['h4', '75–89%'],
        ['h5', tr('90% and up', '90% ба дээш')],
      ].map(([c, t]) => (
        <span key={c}>
          <i className={`hc-key ${c}`} />
          {t}
        </span>
      ))}
    </div>
  );
}
