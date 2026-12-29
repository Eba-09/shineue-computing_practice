import Link from 'next/link';
import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import { getStudentSession } from '@/lib/session';
import { getClass, getProgress, getAttemptsFor } from '@/lib/db';
import { currentLessons, getExerciseSet, fmtDate, lessonLabel, weekRange } from '@/lib/lessons';
import { studentResult } from '@/lib/results';
import { getCheck, QC } from '@/lib/quickcheck';
import { getT, getLang } from '@/lib/lang';

export const dynamic = 'force-dynamic';

export default async function Learn() {
  const t = getT();
  const lang = getLang();
  const s = getStudentSession();
  if (!s) redirect('/');
  if (s.mc) redirect('/pin');
  const cls = await getClass(s.classId);
  if (!cls) redirect('/');
  const lessons = currentLessons(cls);
  const wk = weekRange();

  const cards = await Promise.all(
    lessons.map(async (l) => {
      const set = getExerciseSet(l.id);
      const qc = getCheck(l.id);
      if (!set && !qc) return { l };
      const prog = await getProgress(s.id, l.id);
      const r = set ? studentResult(set, prog, await getAttemptsFor(l.id, [s.id])) : null;
      const qcRows = prog.filter((p) => p.exercise_id.startsWith(QC));
      const q = qc ? { n: qc.questions.length, done: qcRows.length, right: qcRows.filter((p) => p.status === 'solved').length } : null;
      const started = (r && r.rows.some((x) => x.status !== 'none')) || (q && q.done > 0);
      return { l, set, r, q, started };
    })
  );

  return (
    <>
      <StudentBar name={s.name} cls={cls.name} active="/learn" />
      <main className="wrap">
        <p className="eyebrow">{cls.mode === 'manual' ? t('Chosen by your teacher', 'Багшийн сонгосон хичээл') : `${t('This week', 'Энэ долоо хоног')} · ${wk.from.slice(5).replace('-', '.')} – ${wk.to.slice(5).replace('-', '.')}`}</p>
        <h1 style={{ marginTop: 6 }}>{t('Lessons this week', 'Энэ 7 хоногийн хичээл')}</h1>
        {cards.length === 0 && (
          <div className="empty" style={{ marginTop: 24 }}>
            {t('No lessons are open this week. Wait for your teacher to open one.', 'Энэ 7 хоногт нээлттэй хичээл алга. Багш хичээлээ нээхийг хүлээгээрэй.')}
          </div>
        )}
        <div className="lessons">
          {cards.map(({ l, set, r, q, started }) => (
            <Link key={l.id} href={`/learn/${l.id}`} className="lesson-card">
              <div className="no">
                {l.no ? (lang === 'mn' ? <><b>{l.no}</b>-р хичээл</> : <>Lesson <b>{l.no}</b></>) : lessonLabel(l, lang)}
              </div>
              <div>
                <h3>{l.title}</h3>
                <p className="meta">
                  {[
                    l.unit,
                    l.date && fmtDate(l.date, lang),
                    set && t(`${set.exercises.length} exercises`, `${set.exercises.length} дасгал`),
                    q && t(`Quick check · ${q.n} questions`, `Quick check · ${q.n} асуулт`),
                    !set && !q && t('Slides only', 'Зөвхөн слайд'),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
              <div className="score">
                {r?.finished
                  ? `${r.score} / ${r.max}`
                  : !r && q?.done === q?.n && q
                    ? `${q.right} / ${q.n}`
                    : started
                      ? t('Continue', 'Үргэлжлүүлэх')
                      : r || q
                        ? t('Start', 'Эхлэх')
                        : t('Slides', 'Слайд')}
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
