'use client';

import { useT } from './Lang';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { toggleShowAnswers, resetStudentLesson } from '@/app/actions';

function CheckResults({ check }) {
  const tr = useT();
  const { questions, students } = check;
  const done = students.filter((s) => s.done > 0);
  const avg = done.length ? (done.reduce((a, s) => a + s.right, 0) / done.length).toFixed(1) : '—';
  return (
    <section style={{ marginTop: 34 }}>
      <h2>Quick check</h2>
      <p className="small muted">{tr('Each student answers each question once. After a wrong answer they see the right answer and an explanation.', 'Сурагч бүр асуулт бүрт нэг л удаа хариулна. Буруу хариулсны дараа зөв хариу, тайлбар нь шууд харагдана.')}</p>
      <div className="stats" style={{ marginTop: 14 }}>
        <div className="stat">
          <span>{tr('Done', 'Хийсэн')}</span>
          <b>{done.length}<small> / {students.length}</small></b>
        </div>
        <div className="stat">
          <span>{tr('Finished all', 'Бүгдийг дуусгасан')}</span>
          <b>{students.filter((s) => s.done === questions.length).length}<small> / {students.length}</small></b>
        </div>
        <div className="stat hi">
          <span>{tr('Average score', 'Дундаж оноо')}</span>
          <b>{avg}<small> / {questions.length}</small></b>
        </div>
      </div>
      <div className="matrix-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <th className="nm">{tr('Student', 'Сурагч')}</th>
              {questions.map((q, i) => (
                <th key={q.id} className="ex" title={q.q}>
                  <b>Q{i + 1}</b>
                  {q.right + q.wrong ? `${Math.round((q.right / (q.right + q.wrong)) * 100)}% ${tr('right', 'зөв')}` : '—'}
                </th>
              ))}
              <th>{tr('Score', 'Оноо')}</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td className="nm">{s.name}</td>
                {questions.map((q) => {
                  const r = s.results[q.id];
                  return (
                    <td key={q.id}>
                      <span className={`cell ${r ? (r.ok ? 'ok' : 'late') : 'none'}`} title={r && !r.ok ? `${tr('Answer', 'Хариулт')}: ${r.given}` : undefined}>
                        {r ? (r.ok ? '✓' : '✗') : '·'}
                      </span>
                    </td>
                  );
                })}
                <td className="mono">
                  <b>{s.right}</b>
                  <span className="muted tiny"> / {questions.length}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="ex-stats">
        {questions
          .map((q, i) => ({ ...q, i }))
          .filter((q) => q.wrong > 0)
          .sort((a, b) => b.wrong - a.wrong)
          .map((q) => (
            <div key={q.id} className="ex-stat">
              <p className="eyebrow">Q{q.i + 1} · {q.wrong} {tr('wrong', 'буруу')}</p>
              <h3>{q.q}</h3>
              <p className="tiny muted">{tr('Right answer', 'Зөв хариулт')}</p>
              <pre className="sol">{q.answer}</pre>
              {q.commonWrong.length > 0 && (
                <ul>
                  {q.commonWrong.map((w, j) => (
                    <li key={j} title={w.answer}>
                      <span>{w.answer || tr('(empty)', '(хоосон)')}</span>
                      <span className="muted">{w.n}×</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
      </div>
    </section>
  );
}

const fmt = (s) => (s == null ? '—' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);

function cellOf(row) {
  if (!row || row.status === 'none') return ['none', '·'];
  if (row.status === 'open') return ['open', row.attempts ? `${row.attempts}×` : '…'];
  if (row.status === 'timeout') return ['late', row.attempts ? `${row.attempts}×` : '0'];
  return row.attempts <= 1 ? ['ok', '✓'] : ['half', `${row.attempts}×`];
}

export default function Dashboard({ classes, cls, options, lessonId }) {
  const tr = useT();
  const router = useRouter();
  const [data, setData] = useState(null);
  const [at, setAt] = useState(null);
  const [err, setErr] = useState(null);
  const [drawer, setDrawer] = useState(null);

  const load = useCallback(async () => {
    if (!lessonId) return;
    try {
      const r = await fetch(`/api/teacher/results?classId=${cls.id}&lessonId=${lessonId}`, { cache: 'no-store' });
      if (!r.ok) throw new Error();
      setData(await r.json());
      setAt(new Date());
      setErr(null);
    } catch {
      setErr(tr('Could not load the data.', 'Мэдээлэл ачаалж чадсангүй.'));
    }
  }, [cls.id, lessonId]);

  useEffect(() => {
    setData(null);
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [load]);

  const go = (c, l) => router.push(`/teacher?class=${c}${l ? `&lesson=${l}` : ''}`);

  const exs = data?.perExercise || [];
  const students = data?.perStudent || [];
  const started = students.filter((s) => s.rows.some((r) => r.status !== 'none'));
  const finished = students.filter((s) => s.finished);
  const avg = started.length ? (started.reduce((a, s) => a + s.score, 0) / started.length).toFixed(1) : '—';

  return (
    <>
      <div className="dash-tools">
        <div>
          <label className="f">{tr('Class', 'Анги')}</label>
          <select value={cls.id} onChange={(e) => go(e.target.value)}>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: '1 1 320px' }}>
          <label className="f">{tr('Lesson', 'Хичээл')}</label>
          <select value={lessonId || ''} onChange={(e) => go(cls.id, e.target.value)} style={{ width: '100%' }}>
            {!lessonId && <option value="">{tr('— no lessons with practice —', '— дасгалтай хичээл алга —')}</option>}
            {options
              .filter((o) => o.hasEx)
              .map((o) => (
                <option key={o.id} value={o.id}>
                  {o.now ? '● ' : ''}
                  {o.label}
                </option>
              ))}
          </select>
        </div>
        <form action={toggleShowAnswers}>
          <input type="hidden" name="classId" value={cls.id} />
          <input type="hidden" name="value" value={cls.show_answers ? '0' : '1'} />
          <button className={`btn ${cls.show_answers ? '' : 'ghost'}`} title="{tr('Students see the right answers on their results page', 'Сурагчдын дүнгийн хуудсанд зөв хариулт харагдана')}">
            {cls.show_answers ? tr('Answers shown', 'Хариулт нээлттэй') : tr('Show answers', 'Хариултыг нээх')}
          </button>
        </form>
      </div>

      {!lessonId ? (
        <div className="empty">
          {tr('No practice is ready for this class yet. Lessons with practice appear in this list.', 'Энэ ангийн хичээлүүдэд дасгал хараахан бэлдээгүй байна. Дасгалтай хичээлүүд энд жагсаалтад гарч ирнэ.')}
        </div>
      ) : !data ? (
        <p className="muted">{err || tr('Loading…', 'Ачаалж байна…')}</p>
      ) : (
        <>
          {exs.length > 0 && (
          <>
          <div className="stats">
            <div className="stat">
              <span>{tr('Started', 'Эхэлсэн')}</span>
              <b>{started.length}<small> / {students.length}</small></b>
            </div>
            <div className="stat">
              <span>{tr('Finished', 'Дуусгасан')}</span>
              <b>{finished.length}<small> / {students.length}</small></b>
            </div>
            <div className="stat hi">
              <span>{tr('Average score', 'Дундаж оноо')}</span>
              <b>{avg}<small> / {exs.filter((e) => !e.bonus).length}</small></b>
            </div>
          </div>
          </>
          )}
          <p className="tiny muted" style={{ marginBottom: 10 }}>
            {err ? <span className="err">{err}</span> : `${tr('Updated', 'Шинэчлэгдсэн')} ${at?.toLocaleTimeString('en-GB')} · ${tr('every 10 s', '10 сек тутам')}`}
          </p>
          {exs.length > 0 && (
          <>

          <div className="matrix-wrap">
            <table className="matrix">
              <thead>
                <tr>
                  <th className="nm">{tr('Student', 'Сурагч')}</th>
                  {exs.map((e, i) => (
                    <th key={e.id} className="ex" title={e.title}>
                      <b>{e.bonus ? tr('Bonus', 'Нэмэлт') : `Ex ${i + 1}`}</b>
                      {e.label.toLowerCase()}
                    </th>
                  ))}
                  <th>{tr('Score', 'Оноо')}</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="nm">{s.name}</td>
                    {s.rows.map((r) => {
                      const [c, t] = cellOf(r);
                      return (
                        <td key={r.id}>
                          <button
                            className={`cell ${c}`}
                            onClick={c === 'none' ? undefined : () => setDrawer({ student: s, ex: exs.find((e) => e.id === r.id), row: r })}
                          >
                            {t}
                          </button>
                        </td>
                      );
                    })}
                    <td className="mono">
                      <b>{s.score}</b>
                      {s.finished ? '' : <span className="muted tiny"> …</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="legend">
            <span><i style={{ background: 'var(--brand)' }} /> {tr('Right first time (1)', 'Эхний оролдлогоор зөв (1)')}</span>
            <span><i style={{ background: 'var(--brand-l)' }} /> {tr('Right after fixing (0.5) · number = tries', 'Засаж байж зөв (0.5) · тоо = оролдлого')}</span>
            <span><i style={{ background: 'var(--bad-l)' }} /> {tr('Time ran out (0)', 'Хугацаа дууссан (0)')}</span>
            <span><i style={{ background: 'var(--gold-l)', boxShadow: 'inset 0 0 0 1px var(--gold)' }} /> {tr('Working', 'Хийж байна')}</span>
          </div>

          <h2 style={{ marginTop: 34 }}>{tr('By exercise', 'Дасгал тус бүрээр')}</h2>
          <p className="small muted">{tr('Where students go wrong most, and which wrong answers repeat.', 'Хаана хамгийн их алдаж байгааг, ямар буруу хариулт давтагдаж байгааг харуулна.')}</p>
          <div className="ex-stats">
            {exs.map((e, i) => {
              const n = students.length || 1;
              return (
                <div key={e.id} className="ex-stat">
                  <p className="eyebrow">{e.bonus ? tr('Bonus', 'Нэмэлт') : `Exercise ${i + 1}`} · {e.label}</p>
                  <h3>{e.title}</h3>
                  <div className="stackbar" title="{tr('First try / fixed / time ran out / working', 'Эхний оролдлогоор / засаж / хугацаа дууссан / хийж байна')}">
                    <i style={{ width: `${(e.first / n) * 100}%`, background: 'var(--brand)' }} />
                    <i style={{ width: `${(e.later / n) * 100}%`, background: '#9fb3e3' }} />
                    <i style={{ width: `${(e.timeout / n) * 100}%`, background: 'var(--bad)' }} />
                    <i style={{ width: `${(e.open / n) * 100}%`, background: 'var(--gold)' }} />
                  </div>
                  <p className="tiny muted" style={{ marginTop: 6 }}>
                    {e.first} {tr('first try', 'эхний удаад')} · {e.later} {tr('fixed', 'засаж')} · {e.timeout} {tr('timed out', 'хугацаа дууссан')} · {tr('average', 'дундаж')} {fmt(e.avgTime)} / {fmt(e.seconds)}
                  </p>
                  {e.commonWrong.length > 0 ? (
                    <ul>
                      {e.commonWrong.map((w, j) => (
                        <li key={j} title={w.answer}>
                          <span>{w.answer || tr('(empty)', '(хоосон)')}</span>
                          <span className="muted">{w.n}×</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="tiny muted" style={{ marginTop: 10 }}>{tr('No wrong answers.', 'Буруу хариулт алга.')}</p>
                  )}
                  {e.solution && (
                    <details style={{ marginTop: 8 }}>
                      <summary className="tiny muted" style={{ cursor: 'pointer' }}>{tr('Right answer', 'Зөв хариулт')}</summary>
                      <pre className="sol">{e.solution}</pre>
                    </details>
                  )}
                </div>
              );
            })}
          </div>
          </>
          )}
          {data.check && <CheckResults check={data.check} />}
        </>
      )}

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="drawer-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(null)} />
            <motion.aside
              className="drawer"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="row">
                <p className="eyebrow">{drawer.ex.label}</p>
                <span className="spacer" />
                <button className="btn ghost sm" onClick={() => setDrawer(null)}>
                  {tr('Close', 'Хаах')}
                </button>
              </div>
              <h2 style={{ marginTop: 6 }}>{drawer.student.name}</h2>
              <p className="muted">{drawer.ex.title}</p>
              <p className="small" style={{ marginTop: 10 }}>
                {tr('Tries', 'Оролдлого')}: <b className="mono">{drawer.row.attempts}</b> · {tr('Time', 'Хугацаа')}: <b className="mono">{fmt(drawer.row.used)}</b> / {fmt(drawer.ex.seconds)}
              </p>
              <h3 style={{ marginTop: 18 }}>{tr('Submitted answers', 'Илгээсэн хариултууд')}</h3>
              <ol style={{ paddingLeft: 18 }}>
                {(data?.attempts || [])
                  .filter((a) => a.s === drawer.student.id && a.e === drawer.ex.id)
                  .map((a, i) => (
                    <li key={i} style={{ marginTop: 8 }}>
                      <span className={`tag ${a.ok ? 'ok' : 'late'}`}>{a.ok ? tr('right', 'зөв') : tr('wrong', 'буруу')}</span>{' '}
                      <span className="tiny muted">{new Date(a.t).toLocaleTimeString('mn-MN')}</span>
                      <pre className="sol">{a.a || tr('(empty)', '(хоосон)')}</pre>
                    </li>
                  ))}
              </ol>
              {drawer.ex.solution && (
                <>
                  <h3 style={{ marginTop: 18 }}>{tr('Right answer', 'Зөв хариулт')}</h3>
                  <pre className="sol">{drawer.ex.solution}</pre>
                </>
              )}
              <form
                action={resetStudentLesson}
                style={{ marginTop: 26 }}
                onSubmit={(e) => {
                  if (!confirm(tr('Reset all of this student\'s exercises for this lesson?', 'Энэ сурагчийн энэ хичээлийн бүх дасгалыг тэглэх үү?'))) e.preventDefault();
                  else setTimeout(() => { setDrawer(null); load(); }, 300);
                }}
              >
                <input type="hidden" name="studentId" value={drawer.student.id} />
                <input type="hidden" name="lessonId" value={lessonId} />
                <button className="btn warn sm">{tr('Restart this lesson', 'Энэ хичээлийг дахин эхлүүлэх')}</button>
                <p className="tiny muted" style={{ marginTop: 6 }}>{tr('Use it if the computer froze or the student opened it by mistake.', 'Компьютер гацсан, андуурч орсон үед ашиглана.')}</p>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
