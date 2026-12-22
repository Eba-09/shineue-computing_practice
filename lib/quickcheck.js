// Quick check: one try per question, then the correct answer and explanation are shown.
// Answers are checked here on the server; the browser only gets them after answering.
// Each answer is stored as a progress row with exercise_id "qc:<question id>".
import crypto from 'crypto';
import checks from '@/content/checks';
import { normLine } from './check';

export const QC = 'qc:';
export const CHECK_MINUTES = 7;

export function getCheck(lessonId) {
  return checks[lessonId] || null;
}

export function checkCount(lessonId) {
  return checks[lessonId]?.questions.length || 0;
}

function seededShuffle(arr, seed) {
  const a = arr.map((v, i) => ({ v, k: crypto.createHash('md5').update(seed + ':' + i).digest('hex') }));
  a.sort((x, y) => (x.k < y.k ? -1 : 1));
  return a.map((x) => x.v);
}

// What the browser sees before answering: no answers.
export function publicQuestion(q, seed) {
  const pub = { id: q.id, type: q.type, q: q.q, code: q.code || null };
  if (q.type === 'mcq') pub.options = q.options;
  if (q.type === 'text') pub.kind = q.kind || 'word';
  if (q.type === 'match') {
    pub.left = q.pairs.map((p) => p[0]);
    pub.right = seededShuffle(
      q.pairs.map((p, i) => ({ id: i, text: p[1] })),
      seed + q.id
    );
  }
  return pub;
}

const squash = (s) => String(s ?? '').replace(/\r/g, '').replace(/\s+/g, ' ').trim();
const unquote = (s) => (/^".*"$/s.test(s) || /^'.*'$/s.test(s) ? s.slice(1, -1) : s);

export function textMatches(q, value) {
  const kind = q.kind || 'word';
  const norm =
    kind === 'code' ? normLine : kind === 'output' ? (s) => unquote(squash(s)) : (s) => squash(s).toLowerCase();
  const v = norm(value);
  if (!v) return false;
  return q.accept.some((a) => (a.startsWith('re:') ? new RegExp(a.slice(3)).test(v) : norm(a) === v));
}

export function gradeQuestion(q, answer) {
  switch (q.type) {
    case 'mcq':
      return Number(answer) === q.answer;
    case 'tf':
      return String(answer) === String(q.answer);
    case 'text':
      return textMatches(q, answer);
    case 'match': {
      const a = Array.isArray(answer) ? answer.map(Number) : [];
      return q.pairs.every((_, i) => a[i] === i);
    }
    default:
      return false;
  }
}

// Human-readable form of an answer, for the review list and the teacher.
export function answerLabel(q, answer) {
  switch (q.type) {
    case 'mcq':
      return q.options[Number(answer)] ?? '—';
    case 'tf':
      return answer === true || answer === 'true' ? 'True' : 'False';
    case 'text':
      return squash(answer) || '—';
    case 'match': {
      const a = Array.isArray(answer) ? answer.map(Number) : [];
      return q.pairs.map((p, i) => `${p[0]} → ${q.pairs[a[i]]?.[1] ?? '?'}`).join('\n');
    }
    default:
      return String(answer ?? '');
  }
}

export function correctLabel(q) {
  switch (q.type) {
    case 'mcq':
      return q.options[q.answer];
    case 'tf':
      return q.answer ? 'True' : 'False';
    case 'text':
      return q.show || q.accept[0];
    case 'match':
      return q.pairs.map((p) => `${p[0]} → ${p[1]}`).join('\n');
    default:
      return '';
  }
}

// What a student gets back for a question they have answered.
export function reveal(q, given, correct) {
  return { correct, given, answer: correctLabel(q), explain: q.explain || null };
}

// Rebuild a student's results from stored rows: { [questionId]: reveal(...) }.
export function studentChecks(check, progressRows, attemptRows) {
  const out = {};
  for (const q of check.questions) {
    const p = progressRows.find((r) => r.exercise_id === QC + q.id);
    if (!p) continue;
    const a = attemptRows.find((r) => r.exercise_id === QC + q.id);
    out[q.id] = reveal(q, a?.answer ?? '', p.status === 'solved');
  }
  return out;
}
