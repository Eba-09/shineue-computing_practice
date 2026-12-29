// Statistics from stored results: per lesson (Quick check + exercises) and per worksheet topic.
import { getLesson, getExerciseSet } from './lessons';
import { getCheck, QC } from './quickcheck';
import { getSheet, allQuestions } from './worksheet';
import { effectiveStatus, points } from './results';

const pct = (got, max) => (max > 0 ? Math.round((100 * got) / max) : null);

// One student's rows for one lesson → { qc: {right, done, n}, ex: {score, max, done}, got, max, pct }
// Only answered questions and finished exercises count, so a half-done lesson is not shown as failed.
export function lessonScore(lessonId, rows, now = Date.now()) {
  const qc = getCheck(lessonId);
  const set = getExerciseSet(lessonId);
  const out = { qc: null, ex: null };
  if (qc) {
    const r = rows.filter((p) => p.exercise_id.startsWith(QC));
    out.qc = { right: r.filter((p) => p.status === 'solved').length, done: r.length, n: qc.questions.length };
  }
  if (set) {
    let score = 0;
    let done = 0;
    for (const ex of set.exercises) {
      const p = rows.find((x) => x.exercise_id === ex.id);
      const st = effectiveStatus(p, ex, now);
      if (st === 'solved' || st === 'timeout') {
        done++;
        score += points(st, p?.attempts || 0);
      }
    }
    out.ex = { score, done, max: set.exercises.length };
  }
  out.got = (out.qc?.right || 0) + (out.ex?.score || 0);
  out.max = (out.qc?.done || 0) + (out.ex?.done || 0);
  out.pct = pct(out.got, out.max);
  return out;
}

// All lessons a student has results for, oldest first.
export function studentLessons(rows, now = Date.now()) {
  const byLesson = new Map();
  for (const r of rows) {
    if (!byLesson.has(r.lesson_id)) byLesson.set(r.lesson_id, []);
    byLesson.get(r.lesson_id).push(r);
  }
  const list = [];
  for (const [id, rs] of byLesson) {
    const lesson = getLesson(id);
    if (!lesson) continue;
    const sc = lessonScore(id, rs, now);
    if (!sc.max) continue;
    const last = rs.map((r) => r.finished_at || r.started_at).filter(Boolean).sort().pop();
    list.push({ lesson, ...sc, day: lesson.date || (last ? last.slice(0, 10) : null) });
  }
  return list.sort((a, b) => String(a.day).localeCompare(String(b.day)) || (a.lesson.no || 0) - (b.lesson.no || 0));
}

// Topic of a lesson for grouping: its unit, or the title when there is no unit.
export const topicOf = (lesson) => lesson.unit || lesson.title;

// Group lesson scores by topic → [{ topic, got, max, pct }]
export function byTopic(lessonList) {
  const m = new Map();
  for (const l of lessonList) {
    const t = topicOf(l.lesson);
    const cur = m.get(t) || { topic: t, got: 0, max: 0, first: l.day };
    cur.got += l.got;
    cur.max += l.max;
    m.set(t, cur);
  }
  return [...m.values()].map((x) => ({ ...x, pct: pct(x.got, x.max) }));
}

// Worksheet rows → per topic { topic, got, max, pct } using each question's topic.
export function wsByTopic(wsRows) {
  const m = new Map();
  for (const r of wsRows) {
    const sheet = getSheet(r.sheet_id);
    const q = sheet && allQuestions(sheet).find((x) => x.id === r.question_id);
    if (!q) continue;
    const t = q.t || sheet.title;
    const cur = m.get(t) || { topic: t, got: 0, max: 0, term: sheet.term };
    cur.got += Number(r.score);
    cur.max += Number(r.max);
    m.set(t, cur);
  }
  return [...m.values()].map((x) => ({ ...x, pct: pct(x.got, x.max) })).sort((a, b) => a.term - b.term);
}

// Worksheet rows → per sheet { sheet, got, max, done }
export function wsBySheet(wsRows) {
  const m = new Map();
  for (const r of wsRows) {
    const cur = m.get(r.sheet_id) || { id: r.sheet_id, got: 0, max: 0, done: 0 };
    cur.got += Number(r.score);
    cur.max += Number(r.max);
    cur.done++;
    m.set(r.sheet_id, cur);
  }
  return [...m.values()].map((x) => ({ ...x, sheet: getSheet(x.id), pct: pct(x.got, x.max) })).filter((x) => x.sheet);
}

export { pct };
