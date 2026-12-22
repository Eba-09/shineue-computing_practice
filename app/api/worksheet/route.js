import { NextResponse } from 'next/server';
import { getStudentSession, isTeacher } from '@/lib/session';
import { getClassCached } from '@/lib/db';
import { getSheet, allQuestions, isOpen, checkQuestion } from '@/lib/worksheet';

export const dynamic = 'force-dynamic';

const bad = (msg, status = 400) => NextResponse.json({ error: msg }, { status });

// POST { id, qid, answer } → the check result for one worksheet question. Nothing is stored:
// worksheets are practice, the student's own answers are kept in their browser.
export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const sheet = getSheet(body.id);
  if (!sheet) return bad('Worksheet олдсонгүй', 404);
  if (!isTeacher()) {
    const s = getStudentSession();
    if (!s) return bad('Нэвтэрнэ үү', 401);
    if (s.mc) return bad('Эхлээд PIN-ээ солино уу', 403);
    const cls = await getClassCached(s.classId);
    if (!cls || cls.grade !== sheet.grade) return bad('Энэ worksheet таны ангийнх биш', 403);
    if (!isOpen(sheet)) return bad('Энэ улирлын worksheet хараахан нээгдээгүй', 403);
  }
  const q = allQuestions(sheet).find((x) => x.id === body.qid);
  if (!q) return bad('Асуулт олдсонгүй', 404);
  return NextResponse.json(checkQuestion(q, body.answer));
}
