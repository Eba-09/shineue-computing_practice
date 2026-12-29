'use client';

import { useT } from './Lang';
import { useEffect, useState } from 'react';

const TAG = {
  solved1: ['ok', 'Right first time', 'Эхний оролдлогоор зөв'],
  solved: ['half', 'Right after fixing', 'Засаж байж зөв'],
  timeout: ['late', 'Time ran out', 'Хугацаа дууссан'],
  open: ['none', 'Working', 'Хийж байна'],
  none: ['none', 'Not started', 'Эхлээгүй'],
};

const fmt = (s) => (s == null ? '—' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);

export default function ResultView({ lessonId, hasBonus, onBonus, onBack, showBack }) {
  const tr = useT();
  const [r, setR] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    fetch('/api/ex', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'result', lessonId }),
    })
      .then((x) => x.json())
      .then(setR)
      .catch(() => setErr(tr('Could not load your results.', 'Дүнг ачаалж чадсангүй.')));
  }, [lessonId]);

  if (err) return <p className="err">{err}</p>;
  if (!r) return <p className="muted">{tr('Loading…', 'Ачаалж байна…')}</p>;

  const mistakes = r.rows.filter((x) => x.wrong.length || x.status === 'timeout');

  return (
    <div>
      <div className="result-top">
        <div>
          <p className="eyebrow">{tr('Your result', 'Таны дүн')}</p>
          <div className="big">
            {r.score}
            <span className="muted" style={{ fontSize: 24 }}> / {r.max}</span>
          </div>
        </div>
        <div className="spacer" />
        {showBack && (
          <button className="btn ghost" onClick={onBack}>
            ← {tr('Back to the exercises', 'Дасгал руу буцах')}
          </button>
        )}
        {r.finished && hasBonus && (
          <button className="btn" onClick={onBonus}>
            {tr('Do the bonus exercise', 'Нэмэлт дасгал хийх')}
          </button>
        )}
      </div>

      <div className="table-scroll">
      <table className="res">
        <thead>
          <tr>
            <th style={{ width: 40 }}>#</th>
            <th>{tr('Exercise', 'Дасгал')}</th>
            <th>{tr('Result', 'Үр дүн')}</th>
            <th>{tr('Tries', 'Оролдлого')}</th>
            <th>{tr('Time', 'Хугацаа')}</th>
            <th>{tr('Score', 'Оноо')}</th>
          </tr>
        </thead>
        <tbody>
          {r.rows.map((x, i) => {
            const key = x.status === 'solved' ? (x.attempts <= 1 ? 'solved1' : 'solved') : x.status;
            const [cls, en, mn] = TAG[key];
            const label = tr(en, mn);
            if (x.bonus && x.status === 'none') return null;
            return (
              <tr key={x.id}>
                <td className="muted">{x.bonus ? '+' : i + 1}</td>
                <td>
                  <b>{x.title}</b>
                  <div className="tiny muted">{x.label}</div>
                  {x.wrong.length > 0 && (
                    <ul className="wrongs">
                      {x.wrong.map((w, j) => (
                        <li key={j}>{w.length > 160 ? w.slice(0, 160) + '…' : w}</li>
                      ))}
                    </ul>
                  )}
                  {x.solution && x.status !== 'solved' && <pre className="sol">{x.solution}</pre>}
                </td>
                <td>
                  <span className={`tag ${cls}`}>{label}</span>
                </td>
                <td className="mono">{x.attempts || '—'}</td>
                <td className="mono">
                  {fmt(x.used)} <span className="muted tiny">/ {fmt(x.seconds)}</span>
                </td>
                <td className="mono">{x.bonus ? '—' : x.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>

      {mistakes.length > 0 && (
        <div className="result-note">
          <p className="eyebrow" style={{ marginBottom: 4 }}>{tr('In your notebook', 'Дэвтэртээ')}</p>
          <p>
            {tr(`Write the ${mistakes.length} exercises you missed or ran out of time on correctly in your notebook. Your wrong answers are shown in red.`, `Алдсан эсвэл хугацаа дууссан ${mistakes.length} дасгалаа дэвтэртээ зөв болгож засаж бич. Улаанаар харагдаж буй нь чиний буруу хариултууд.`)}
          </p>
        </div>
      )}
    </div>
  );
}
