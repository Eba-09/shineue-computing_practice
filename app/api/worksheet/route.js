import { NextResponse } from 'next/server';
import { getT } from '@/lib/lang';
import { getStudentSession, isTeacher } from '@/lib/session';
import { getClassCached, saveWsResult } from '@/lib/db';
import { getSheet, allQuestions, isOpen, checkQuestion, marksOf } from '@/lib/worksheet';

export const dynamic = 'force-dynamic';

const bad = (msg, status = 400) => NextResponse.json({ error: msg }, { status });

// POST { id, qid, answer } → the check result for one worksheet question.
// POST { id, qid, marks: [true, false, …] } → an open question the student marked against the marking points.
// A student's latest score per question is saved for the teacher's statistics; the answers
// themselves stay in the student's browser.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const sheet = getSheet(body.id);
  if (!sheet) return bad(getT()('Worksheet not found', 'Worksheet олдсонгүй'), 404);
  let student = null;
  const s = getStudentSession();
  if (s || !isTeacher()) {
    if (!s) return bad(getT()('Please log in', 'Нэвтэрнэ үү'), 401);
    if (s.mc) return bad(getT()('Change your PIN first', 'Эхлээд PIN-ээ солино уу'), 403);
    const cls = await getClassCached(s.classId);
    if (!cls || cls.grade !== sheet.grade) return bad(getT()('This worksheet is for another grade', 'Энэ worksheet таны ангийнх биш'), 403);
    if (!isOpen(sheet)) return bad(getT()('Worksheets for this term are not open yet', 'Энэ улирлын worksheet хараахан нээгдээгүй'), 403);
    student = s;
  }
  const q = allQuestions(sheet).find((x) => x.id === body.qid);
  if (!q) return bad(getT()('Question not found', 'Асуулт олдсонгүй'), 404);

  let result;
  if (Array.isArray(body.marks)) {
    if (q.type !== 'open') return bad(getT()('This question is not self-marked', 'Энэ асуулт өөрөө дүгнэх төрлийнх биш'));
    const max = marksOf(q);
    result = { score: Math.min(max, body.marks.filter(Boolean).length), max };
  } else {
    result = checkQuestion(q, body.answer);
  }

  if (student && result.score !== null && result.score !== undefined) {
    await saveWsResult({ student_id: student.id, sheet_id: sheet.id, question_id: q.id, score: result.score, max: result.max }).catch((e) =>
      console.warn('worksheet result not saved:', e.message)
    );
  }
  return NextResponse.json(result);
}
