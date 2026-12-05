import { NextResponse } from 'next/server';
import { isTeacher } from '@/lib/session';
import { listStudents, getProgressFor, getAttemptsFor } from '@/lib/db';
import { getExerciseSet } from '@/lib/lessons';
import { classResults } from '@/lib/results';
import { getCheck, correctLabel, QC } from '@/lib/quickcheck';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  if (!isTeacher()) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const { searchParams } = new URL(req.url);
  const classId = searchParams.get('classId');
  const lessonId = searchParams.get('lessonId');
  const set = getExerciseSet(lessonId);
  const qc = getCheck(lessonId);
  if (!set && !qc) return NextResponse.json({ error: 'no exercises' }, { status: 404 });
  const students = await listStudents(classId);
  const ids = students.map((s) => s.id);
  const [prog, att] = await Promise.all([getProgressFor(lessonId, ids), getAttemptsFor(lessonId, ids)]);

  const res = set ? classResults(set, students, prog, att) : { perStudent: [], perExercise: [] };
  // attach full attempt history for the drawer
  res.attempts = att
    .filter((a) => !a.exercise_id.startsWith(QC))
    .map((a) => ({ s: a.student_id, e: a.exercise_id, a: a.answer, ok: a.correct, t: a.created_at }));

  if (qc) {
    const rows = prog.filter((p) => p.exercise_id.startsWith(QC));
    const given = (sid, qid) => att.find((a) => a.student_id === sid && a.exercise_id === QC + qid)?.answer ?? '';
    res.check = {
      questions: qc.questions.map((q) => {
        const answered = rows.filter((r) => r.exercise_id === QC + q.id);
        const wrongAnswers = {};
        answered
          .filter((r) => r.status !== 'solved')
          .forEach((r) => {
            const g = given(r.student_id, q.id);
            wrongAnswers[g] = (wrongAnswers[g] || 0) + 1;
          });
        return {
          id: q.id,
          q: q.q,
          answer: correctLabel(q),
          right: answered.filter((r) => r.status === 'solved').length,
          wrong: answered.length - answered.filter((r) => r.status === 'solved').length,
          commonWrong: Object.entries(wrongAnswers)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([answer, n]) => ({ answer, n })),
        };
      }),
      students: students.map((st) => {
        const mine = rows.filter((r) => r.student_id === st.id);
        const results = {};
        mine.forEach((r) => {
          const qid = r.exercise_id.slice(QC.length);
          results[qid] = { ok: r.status === 'solved', given: given(st.id, qid) };
        });
        return { id: st.id, name: st.name, results, right: mine.filter((r) => r.status === 'solved').length, done: mine.length };
      }),
    };
  }
  return NextResponse.json(res);
}
