// Worksheet answers live in the student's browser (localStorage), one entry per worksheet.
const key = (who, id) => `ws:${who}:${id}`;

export function wsLoad(who, id) {
  try {
    const v = JSON.parse(localStorage.getItem(key(who, id)) || 'null');
    if (v && typeof v === 'object') return { answers: v.answers || {}, results: v.results || {} };
  } catch {}
  return { answers: {}, results: {} };
}

export function wsSave(who, id, state) {
  try {
    localStorage.setItem(key(who, id), JSON.stringify(state));
  } catch {}
}

export function wsClear(who, id) {
  try {
    localStorage.removeItem(key(who, id));
  } catch {}
}

// Marks so far. An open question counts once the student has marked it.
export function wsScore(results) {
  let got = 0;
  let max = 0;
  let done = 0;
  for (const r of Object.values(results || {})) {
    if (r.score === null || r.score === undefined) continue;
    got += r.score;
    max += r.max;
    done++;
  }
  return { got, max, done };
}
