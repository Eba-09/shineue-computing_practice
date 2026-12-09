import { NextResponse } from 'next/server';
import { getStudentSession } from '@/lib/session';
import { getClass, getProgress, upsertProgress, addAttempt, getAttemptsFor } from '@/lib/db';
import { currentLessons } from '@/lib/lessons';
import { getCheck, gradeQuestion, answerLabel, reveal, studentChecks, QC } from '@/lib/quickcheck';

export const dynamic = 'force-dynamic';

const bad = (msg, status = 400) => NextResponse.json({ error: msg }, { status });

// POST { lessonId, questionId, answer } → { correct, given, answer, explain }
// One try per question: a second answer to the same question returns the first result.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const s = getStudentSession();
  if (!s) return bad('Not signed in', 401);
  if (s.mc) return bad('Change your PIN first', 403);
  const cls = await getClass(s.classId);
  if (!cls) return bad('Class not found', 404);
  if (!currentLessons(cls).some((l) => l.id === body.lessonId)) return bad('This lesson is not open now', 403);
  const check = getCheck(body.lessonId);
  const q = check?.questions.find((x) => x.id === body.questionId);
  if (!q) return bad('Question not found', 404);

  const prog = await getProgress(s.id, body.lessonId);
  if (prog.some((p) => p.exercise_id === QC + q.id)) {
    const att = await getAttemptsFor(body.lessonId, [s.id]);
    return NextResponse.json(studentChecks(check, prog, att)[q.id]);
  }

  const correct = gradeQuestion(q, body.answer);
  const given = answerLabel(q, body.answer).slice(0, 1000);
  const now = new Date().toISOString();
  await upsertProgress({
    student_id: s.id,
    lesson_id: body.lessonId,
    exercise_id: QC + q.id,
    started_at: now,
    finished_at: now,
    status: correct ? 'solved' : 'wrong',
    attempts: 1,
  });
  await addAttempt({ student_id: s.id, lesson_id: body.lessonId, exercise_id: QC + q.id, answer: given, correct });
  return NextResponse.json(reveal(q, given, correct));
}
