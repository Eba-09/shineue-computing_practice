'use client';

import { useT } from './Lang';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import CodeBlock from './CodeBlock';
import { wsLoad, wsSave, wsClear, wsScore } from './wsStore';

const COMPILER = '/compiler';
const LETTERS = 'ABCDEFGH';

export default function WorksheetView({ sheet, who, topic: topic0, back }) {
  const tr = useT();
  const [st, setSt] = useState({ answers: {}, results: {} });
  const [loaded, setLoaded] = useState(false);
  const all = sheet.sections.flatMap((s) => s.questions);
  const topics = [...new Set(all.map((q) => q.t).filter(Boolean))];
  const [topic, setTopic] = useState(topics.includes(topic0) ? topic0 : null);

  useEffect(() => {
    setSt(wsLoad(who, sheet.id));
    setLoaded(true);
  }, [who, sheet.id]);
  useEffect(() => {
    if (loaded) wsSave(who, sheet.id, st);
  }, [st, loaded, who, sheet.id]);

  const num = Object.fromEntries(all.map((q, i) => [q.id, i + 1]));
  const { got, done } = wsScore(st.results);
  const python = all.some((q) => q.lang === 'python');

  const setAnswer = (id, v) => setSt((s) => ({ ...s, answers: { ...s.answers, [id]: v } }));
  const setResult = (id, r) => setSt((s) => ({ ...s, results: { ...s.results, [id]: r } }));
  const reset = () => {
    if (!window.confirm(tr('Clear all your answers and start again?', 'Бүх хариултаа арилгаад дахин эхлэх үү?'))) return;
    wsClear(who, sheet.id);
    setSt({ answers: {}, results: {} });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Link href={back} className="back noprint">
        ← {tr('All worksheets', 'Бүх worksheet')}
      </Link>
      <div className="ws-head">
        <div>
          <h1>
            Worksheet {sheet.variant}: {sheet.title}
          </h1>
          <p className="muted">
            {tr(`Grade ${sheet.grade} · Term ${sheet.term} · ${all.length} questions · ${sheet.total} marks · ${sheet.minutes} min`, `${sheet.grade}-р анги · ${sheet.term}-р улирал · ${all.length} асуулт · ${sheet.total} оноо · ${sheet.minutes} минут`)}
          </p>
          <p className="printonly ws-name">{tr('Name', 'Нэр')}: ______________________ {tr('Class', 'Анги')}: ________ {tr('Date', 'Огноо')}: ____________</p>
        </div>
        <div className="ws-tools noprint">
          <div className="ws-total" aria-live="polite">
            <b>{got}</b>
            <span>/ {sheet.total} {tr('marks', 'оноо')}</span>
            <small>{done ? tr(`${done} checked`, `${done} асуулт шалгасан`) : tr('No questions checked yet', 'Шалгасан асуулт алга')}</small>
          </div>
          <div className="ws-btns">
            <button type="button" className="btn ghost sm" onClick={() => window.print()}>
              {tr('Print', 'Хэвлэх')}
            </button>
            {python && (
              <a className="btn ghost sm" href={COMPILER} target="_blank" rel="noreferrer">
                Compiler
              </a>
            )}
            <button type="button" className="btn ghost sm" onClick={reset} disabled={!done && !Object.keys(st.answers).length}>
              {tr('Start again', 'Дахин эхлэх')}
            </button>
          </div>
        </div>
      </div>

      {topics.length > 1 && (
        <div className="chips noprint" role="group" aria-label="Topic">
          <button type="button" className={!topic ? 'on' : ''} onClick={() => setTopic(null)}>
            {tr('All', 'Бүгд')}
          </button>
          {topics.map((t) => (
            <button type="button" key={t} className={topic === t ? 'on' : ''} onClick={() => setTopic(t)}>
              {t}
            </button>
          ))}
        </div>
      )}

      {sheet.sections.map((sec) => {
        const qs = sec.questions.filter((q) => !topic || q.t === topic);
        if (!qs.length) return null;
        return (
          <section key={sec.title} className="ws-sec">
            <h2>{sec.title}</h2>
            {qs.map((q) => (
              <WsQuestion
                key={q.id}
                sheetId={sheet.id}
                q={q}
                n={num[q.id]}
                answer={st.answers[q.id]}
                result={st.results[q.id]}
                onAnswer={(v) => setAnswer(q.id, v)}
                onResult={(r) => setResult(q.id, r)}
              />
            ))}
          </section>
        );
      })}
    </>
  );
}

function filled(q, a) {
  switch (q.type) {
    case 'mcq':
    case 'tf':
      return a !== undefined && a !== null;
    case 'text':
      return !!String(a || '').trim();
    case 'match':
      return Array.isArray(a) && a.length === q.left.length && a.every((x) => x !== '' && x !== undefined && x !== null);
    case 'blanks':
    case 'table':
      return Array.isArray(a) && a.some((x) => String(x || '').trim());
    default:
      return true;
  }
}

function WsQuestion({ sheetId, q, n, answer, result, onAnswer, onResult }) {
  const tr = useT();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const [marks, setMarks] = useState([]);
  const checked = !!result && result.score !== null && result.score !== undefined;
  const revealed = !!result; // open questions: model shown, not yet marked

  const check = async (ans) => {
    setBusy(true);
    setErr(null);
    try {
      const r = await fetch('/api/worksheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: sheetId, qid: q.id, answer: ans }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || tr('Network error. Try again.', 'Сүлжээний алдаа. Дахин оролдоно уу.'));
      onResult(d);
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const arr = (len) => (Array.isArray(answer) ? answer : Array(len).fill(''));
  const setAt = (len, i, v) => {
    const a = [...arr(len)];
    a[i] = v;
    onAnswer(a);
  };
  const part = (i) => (checked && result.parts ? (result.parts[i] ? 'ok' : 'no') : '');
  const enter = (e) => {
    if (e.key === 'Enter' && !checked && filled(q, answer)) {
      e.preventDefault();
      check(answer);
    }
  };

  let body = null;
  if (q.type === 'mcq' || q.type === 'tf') {
    const opts = q.type === 'tf' ? ['True', 'False'] : q.options;
    const val = (i) => (q.type === 'tf' ? i === 0 : i);
    body = (
      <div className="opts">
        {opts.map((o, i) => {
          const picked = answer === val(i);
          let cls = picked ? 'on' : '';
          if (checked) cls = o === result.answer ? 'right' : picked ? 'wrongpick' : 'dim';
          return (
            <button type="button" key={i} className={`opt ${cls}`} disabled={checked} onClick={() => onAnswer(val(i))}>
              <span className="k">{q.type === 'tf' ? (i ? 'F' : 'T') : LETTERS[i]}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
    );
  } else if (q.type === 'text') {
    body = (
      <input
        type="text"
        className={`ws-in wide ${q.kind !== 'word' ? 'mono' : ''} ${checked ? (result.score ? 'ok' : 'no') : ''}`}
        value={answer || ''}
        disabled={checked}
        onChange={(e) => onAnswer(e.target.value)}
        onKeyDown={enter}
        placeholder={tr('Answer', 'Хариулт')}
        aria-label={tr(`Answer to question ${n}`, `Асуулт ${n}-ийн хариулт`)}
      />
    );
  } else if (q.type === 'match') {
    body = (
      <div className="ws-rows">
        {q.left.map((l, i) => (
          <label key={i} className={`ws-row ${part(i)}`}>
            <span className="lbl">{l}</span>
            <select value={arr(q.left.length)[i] ?? ''} disabled={checked} onChange={(e) => setAt(q.left.length, i, e.target.value === '' ? '' : Number(e.target.value))}>
              <option value="">{tr('Choose…', 'Сонгох…')}</option>
              {q.right.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.text}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    );
  } else if (q.type === 'blanks') {
    body = (
      <div className="ws-rows">
        {q.blanks.map((b, i) => (
          <label key={i} className={`ws-row ${part(i)}`}>
            <span className="lbl mono">{b.label}</span>
            <span className="ws-cell">
              <input
                type="text"
                className={`ws-in mono ${b.wide ? 'wide' : ''}`}
                value={arr(q.blanks.length)[i] || ''}
                disabled={checked}
                onChange={(e) => setAt(q.blanks.length, i, e.target.value)}
                onKeyDown={enter}
              />
              {checked && !result.parts[i] && <span className="fix mono">{result.answer[i]}</span>}
            </span>
          </label>
        ))}
      </div>
    );
  } else if (q.type === 'table') {
    let k = -1;
    const nBlank = q.rows.flat().filter((c) => c && typeof c === 'object').length;
    body = (
      <div className="table-scroll">
        <table className="trace">
          <thead>
            <tr>
              {q.cols.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {q.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((c, ci) => {
                  if (!c || typeof c !== 'object') return <td key={ci}>{c}</td>;
                  k += 1;
                  const i = k;
                  return (
                    <td key={ci} className={part(i)}>
                      <input
                        type="text"
                        className="ws-in cellin mono"
                        value={arr(nBlank)[i] || ''}
                        disabled={checked}
                        onChange={(e) => setAt(nBlank, i, e.target.value)}
                        onKeyDown={enter}
                        aria-label={`${q.cols[ci]}, ${tr('row', 'мөр')} ${ri + 1}`}
                      />
                      {checked && !result.parts[i] && <span className="fix mono">{result.answer[i]}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  } else if (q.type === 'open') {
    body = (
      <textarea
        className="ws-in mono"
        rows={q.lang ? 6 : 3}
        value={answer || ''}
        disabled={checked}
        onChange={(e) => onAnswer(e.target.value)}
        placeholder="{tr('Write here, or in your notebook, then compare with the model answer', 'Энд бичих эсвэл дэвтэртээ бичээд дараа нь загвар хариулттай харьцуул')}"
      />
    );
  }

  const tone = checked ? (result.score === result.max ? 'yes' : result.score === 0 ? 'no' : 'part') : '';

  return (
    <article className={`ws-q ${tone}`} id={`q-${q.id}`}>
      <div className="ws-qh">
        <span className="ws-n">{n}</span>
        <p className="ws-text">{q.q}</p>
        <span className="ws-m">
          {checked ? `${result.score}/${result.max}` : `[${q.marks}]`}
        </span>
      </div>
      {q.code && <CodeBlock code={q.code} numbers={!/^1 /.test(q.code)} />}
      {body}

      {q.type === 'open' && revealed && (
        <div className="ws-model">
          <p className="small">
            <b>{tr('Model answer', 'Загвар хариулт')}</b>
          </p>
          <pre className="code">{result.model}</pre>
          {result.points?.length > 0 && (
            <>
              <p className="small" style={{ marginTop: 12 }}>
                <b>{tr('Marking points.', 'Оноо өгөх заавар.')}</b> {tr('Tick what your answer includes.', 'Өөрийн хариултад байгаа зүйлийг сонго.')}
              </p>
              <ul className="ws-points">
                {result.points.map((p, i) => (
                  <li key={i}>
                    <label>
                      <input
                        type="checkbox"
                        disabled={checked}
                        checked={checked ? !!result.marked?.[i] : !!marks[i]}
                        onChange={(e) => setMarks((m) => {
                          const c = [...m];
                          c[i] = e.target.checked;
                          return c;
                        })}
                      />
                      {p}
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {checked && q.type !== 'open' && (
        <div className={`feedback ${tone === 'yes' ? 'yes' : 'no'}`}>
          <b>{tone === 'yes' ? tr('Right', 'Зөв') : tone === 'part' ? tr('Partly right', 'Хэсэгчлэн зөв') : tr('Wrong', 'Буруу')}</b>
          {(q.type === 'mcq' || q.type === 'tf' || q.type === 'text') && tone !== 'yes' && (
            <p>
              {tr('Right answer', 'Зөв хариулт')}: <span className="mono">{result.answer}</span>
            </p>
          )}
          {q.type === 'match' && tone !== 'yes' && <pre className="plain">{result.answer}</pre>}
          {result.explain && <p>{result.explain}</p>}
        </div>
      )}

      {err && <p className="err">{err}</p>}

      {!checked && (
        <div className="ws-act noprint">
          {q.type === 'open' ? (
            revealed ? (
              <button
                type="button"
                className="btn sm"
                disabled={busy}
                onClick={async () => {
                  const marked = result.points.map((_, i) => !!marks[i]);
                  setBusy(true);
                  setErr(null);
                  try {
                    const r = await fetch('/api/worksheet', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ id: sheetId, qid: q.id, marks: marked }),
                    });
                    const d = await r.json().catch(() => ({}));
                    if (!r.ok) throw new Error(d.error || tr('Network error. Try again.', 'Сүлжээний алдаа. Дахин оролдоно уу.'));
                    onResult({ ...result, score: d.score, marked });
                  } catch (e) {
                    setErr(e.message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {tr('Save my marks', 'Оноогоо хадгалах')}
              </button>
            ) : (
              <button type="button" className="btn sm" disabled={busy} onClick={() => check(null)}>
                {busy ? tr('Loading…', 'Ачаалж байна…') : tr('Show model answer', 'Загвар хариулт харах')}
              </button>
            )
          ) : (
            <button type="button" className="btn sm" disabled={busy || !filled(q, answer)} onClick={() => check(answer)}>
              {busy ? tr('Checking…', 'Шалгаж байна…') : tr('Check', 'Шалгах')}
            </button>
          )}
          {q.lang === 'python' && (
            <a
              className="linkbtn small"
              href={answer ? `${COMPILER}?code=${encodeURIComponent(answer)}` : COMPILER}
              target="_blank"
              rel="noreferrer"
            >
              {tr('Run it in the Compiler', 'Compiler дээр ажиллуулж үзэх')}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
