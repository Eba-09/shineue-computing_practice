import { NextResponse } from 'next/server';
import { getT } from '@/lib/lang';
import { getStudentSession } from '@/lib/session';
import { getClassCached, getProgress, insertProgressOnce, addAttempt, getAttemptsFor } from '@/lib/db';
import { currentLessons } from '@/lib/lessons';
import { getCheck, gradeQuestion, answerLabel, reveal, studentChecks, QC } from '@/lib/quickcheck';

export const dynamic = 'force-dynamic';

const bad = (msg, status = 400) => NextResponse.json({ error: msg }, { status });

// POST { lessonId, questionId, answer } → { correct, given, answer, explain }
// One try per question: a second answer to the same question returns the first result.
// Kept to as few database round trips as possible: the class comes from a short cache,
// and the progress row and the attempt are written at the same time.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const s = getStudentSession();
  if (!s) return bad(getT()('Please log in', 'Нэвтэрнэ үү'), 401);
  if (s.mc) return bad(getT()('Change your PIN first', 'Эхлээд PIN-ээ солино уу'), 403);
  const check = getCheck(body.lessonId);
  const q = check?.questions.find((x) => x.id === body.questionId);
  if (!q) return bad(getT()('Question not found', 'Асуулт олдсонгүй'), 404);
  const cls = await getClassCached(s.classId);
  if (!cls) return bad(getT()('Class not found', 'Анги олдсонгүй'), 404);
  if (!currentLessons(cls).some((l) => l.id === body.lessonId)) return bad(getT()('This lesson is not open now', 'Энэ хичээл одоо нээлттэй биш'), 403);

  const correct = gradeQuestion(q, body.answer);
  const given = answerLabel(q, body.answer).slice(0, 1000);
  const now = new Date().toISOString();
  const key = { student_id: s.id, lesson_id: body.lessonId, exercise_id: QC + q.id };
  const [fresh] = await Promise.all([
    insertProgressOnce({ ...key, started_at: now, finished_at: now, status: correct ? 'solved' : 'wrong', attempts: 1 }),
    addAttempt({ ...key, answer: given, correct }),
  ]);
  if (fresh) return NextResponse.json(reveal(q, given, correct));

  // Answered before (double click, second tab): return the first stored result.
  const [prog, att] = await Promise.all([getProgress(s.id, body.lessonId), getAttemptsFor(body.lessonId, [s.id])]);
  return NextResponse.json(studentChecks(check, prog, att)[q.id]);
}

// GET: called when the Quick check opens, so the server function is already warm and the
// class is cached by the time the first answer arrives.
export async function GET() {
  const s = getStudentSession();
  if (s && !s.mc) await getClassCached(s.classId).catch(() => null);
  return NextResponse.json({ ok: true });
}
