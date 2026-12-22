// Worksheets: two per term (A and B) for each grade, for practice at home or in class.
// Students can write the answers in their notebook or check them here one question at a time.
// Answers stay on the server until a question is checked, like the Quick check.
import sheets from '@/content/worksheets';
import { lessonsForGrade, todayStr } from './lessons';
import { publicQuestion, gradeQuestion, textMatches, correctLabel } from './quickcheck';

export const TERMS = [1, 2, 3, 4];

export function getSheet(id) {
  return sheets.find((s) => s.id === id) || null;
}

export function sheetsForGrade(grade) {
  return sheets.filter((s) => s.grade === Number(grade));
}

// First lesson date of a term for a grade: a term's worksheets open on that day.
export function termStart(grade, term) {
  const d = lessonsForGrade(grade)
    .filter((l) => l.term === term && l.date)
    .map((l) => l.date)
    .sort();
  return d[0] || null;
}

export function isOpen(sheet, today = todayStr()) {
  const start = termStart(sheet.grade, sheet.term);
  return !start || start <= today;
}

export const allQuestions = (sheet) => sheet.sections.flatMap((s) => s.questions);

const blankCells = (q) => q.rows.flat().filter((c) => c && typeof c === 'object');

export function marksOf(q) {
  switch (q.type) {
    case 'match':
      return q.pairs.length;
    case 'blanks':
      return q.blanks.length;
    case 'table':
      return blankCells(q).length;
    case 'open':
      return q.marks || 2;
    default:
      return q.marks || 1;
  }
}

export const totalMarks = (sheet) => allQuestions(sheet).reduce((n, q) => n + marksOf(q), 0);

export function topicsOf(sheet) {
  return [...new Set(allQuestions(sheet).map((q) => q.t).filter(Boolean))];
}

// What the browser gets before checking: no answers.
export function publicSheet(sheet) {
  return {
    id: sheet.id,
    grade: sheet.grade,
    term: sheet.term,
    variant: sheet.variant,
    title: sheet.title,
    minutes: sheet.minutes || 40,
    total: totalMarks(sheet),
    sections: sheet.sections.map((sec) => ({
      title: sec.title,
      questions: sec.questions.map((q) => publicWQ(q, sheet.id)),
    })),
  };
}

function publicWQ(q, seed) {
  const base = { id: q.id, t: q.t || null, type: q.type, q: q.q, code: q.code || null, marks: marksOf(q), lang: q.lang || null };
  switch (q.type) {
    case 'mcq':
    case 'tf':
    case 'text':
    case 'match':
      return { ...publicQuestion(q, seed), ...base };
    case 'blanks':
      return { ...base, blanks: q.blanks.map((b) => ({ label: b.label, wide: !!b.wide })) };
    case 'table':
      return { ...base, cols: q.cols, rows: q.rows.map((r) => r.map((c) => (c && typeof c === 'object' ? { blank: true } : c))) };
    case 'open':
      return { ...base, hint: q.hint || null };
    default:
      return base;
  }
}

// Blank answers: 'word' (case and spaces ignored at the ends), 'pseudo' (← and <- the same,
// spaces and case ignored), 'code' (Python line, spaces outside strings ignored), 'output'.
const PSEUDO = (s) => String(s ?? '').replace(/←/g, '<-').replace(/\s+/g, '').toLowerCase();
function blankOk(spec, value) {
  const accept = Array.isArray(spec.a) ? spec.a : [spec.a];
  if (spec.kind === 'pseudo') {
    const v = PSEUDO(value);
    return !!v && accept.some((a) => PSEUDO(a) === v);
  }
  return textMatches({ kind: spec.kind || 'word', accept }, value);
}
const first = (spec) => (Array.isArray(spec.a) ? spec.a[0] : spec.a);

// Check one question. Returns what the student sees afterwards.
export function checkQuestion(q, answer) {
  const max = marksOf(q);
  const out = { max, explain: q.explain || null };
  switch (q.type) {
    case 'blanks': {
      const a = Array.isArray(answer) ? answer : [];
      const parts = q.blanks.map((b, i) => blankOk(b, a[i]));
      return { ...out, parts, score: parts.filter(Boolean).length, answer: q.blanks.map((b) => first(b)) };
    }
    case 'table': {
      const a = Array.isArray(answer) ? answer : [];
      const cells = blankCells(q);
      const parts = cells.map((c, i) => blankOk(c, a[i]));
      return { ...out, parts, score: parts.filter(Boolean).length, answer: cells.map(first) };
    }
    case 'match': {
      const a = Array.isArray(answer) ? answer.map(Number) : [];
      const parts = q.pairs.map((_, i) => a[i] === i);
      return { ...out, parts, score: parts.filter(Boolean).length, answer: correctLabel(q) };
    }
    case 'open':
      // Written in the notebook: the model answer and the marking points are shown, the student marks it.
      return { ...out, score: null, model: q.model, points: q.points || [] };
    default: {
      const ok = gradeQuestion(q, answer);
      return { ...out, score: ok ? max : 0, answer: correctLabel(q) };
    }
  }
}
