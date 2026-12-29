import Link from 'next/link';
import { redirect } from 'next/navigation';
import StudentBar from '@/components/StudentBar';
import LessonView from '@/components/LessonView';
import { getStudentSession } from '@/lib/session';
import { getClass, getProgress, getLessonLinks, getAttemptsFor } from '@/lib/db';
import { currentLessons, getExerciseSet, getLesson, fmtDate, lessonLabel } from '@/lib/lessons';
import { publicExercise } from '@/lib/exercises';
import { effectiveStatus } from '@/lib/results';
import { embedUrl } from '@/lib/slides';
import { getT, getLang } from '@/lib/lang';
import { getCheck, publicQuestion, studentChecks, CHECK_MINUTES } from '@/lib/quickcheck';

export const dynamic = 'force-dynamic';

export default async function LessonPage({ params }) {
  const t = getT();
  const lang = getLang();
  const s = getStudentSession();
  if (!s) redirect('/');
  if (s.mc) redirect('/pin');
  const cls = await getClass(s.classId);
  if (!cls) redirect('/');
  const lesson = getLesson(params.lessonId);
  const open = lesson && currentLessons(cls).some((l) => l.id === lesson.id);

  if (!open) {
    return (
      <>
        <StudentBar name={s.name} cls={cls.name} active="/learn" />
        <main className="wrap">
          <div className="empty">{t('This lesson is not open now.', 'Энэ хичээл одоо нээлттэй биш байна.')} <Link href="/learn">{t('Back', 'Буцах')}</Link></div>
        </main>
      </>
    );
  }

  const links = await getLessonLinks();
  const set = getExerciseSet(lesson.id);
  const qc = getCheck(lesson.id);
  const prog = set || qc ? await getProgress(s.id, lesson.id) : [];
  const att = qc ? await getAttemptsFor(lesson.id, [s.id]) : [];
  const now = Date.now();
  const progress = {};
  if (set) {
    [...set.exercises, ...(set.bonus || [])].forEach((ex) => {
      const p = prog.find((r) => r.exercise_id === ex.id);
      if (p) progress[ex.id] = { status: effectiveStatus(p, ex, now), attempts: p.attempts };
    });
  }

  return (
    <>
      <StudentBar name={s.name} cls={cls.name} active="/learn" />
      <main className="wrap">
        <Link href="/learn" className="back">← {t('Lessons', 'Хичээлүүд')}</Link>
        <div className="lesson-head" style={{ marginTop: 14 }}>
          <div>
            <p className="eyebrow">
              {[lessonLabel(lesson, lang), lesson.unit, lesson.date && fmtDate(lesson.date, lang)].filter(Boolean).join(' · ')}
            </p>
            <h1 style={{ marginTop: 6 }}>{lesson.title}</h1>
          </div>
        </div>
        <LessonView
          lessonId={lesson.id}
          slide={{ embed: embedUrl(links[lesson.id]), url: links[lesson.id] || null }}
          intro={set?.intro || null}
          exercises={set ? set.exercises.map((e) => publicExercise(e, s.id)) : []}
          bonus={set ? (set.bonus || []).map((e) => publicExercise(e, s.id)) : []}
          initialProgress={progress}
          check={
            qc
              ? {
                  questions: qc.questions.map((q) => publicQuestion(q, s.id)),
                  initial: studentChecks(qc, prog, att),
                  minutes: CHECK_MINUTES,
                }
              : null
          }
        />
      </main>
    </>
  );
}
