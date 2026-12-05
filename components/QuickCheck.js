'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CodeBlock from './CodeBlock';

const TYPE = { mcq: 'Choose one', tf: 'True or false', text: 'Type your answer', match: 'Match the pairs' };
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function QuickCheck({ lessonId, questions, initial, minutes }) {
  const [results, setResults] = useState(initial); // { [questionId]: { correct, given, answer, explain } }
  const firstOpen = () => {
    const i = questions.findIndex((q) => !initial[q.id]);
    return i < 0 ? 'summary' : i;
  };
  const [cur, setCur] = useState(firstOpen);
  const [started, setStarted] = useState(() => Object.keys(initial).length > 0);

  const done = questions.filter((q) => results[q.id]).length;
  const right = questions.filter((q) => results[q.id]?.correct).length;
  const wrong = done - right;
  const allDone = done === questions.length;

  const nextOpen = (from) => {
    for (let k = 1; k <= questions.length; k++) {
      const i = (from + k) % questions.length;
      if (!results[questions[i].id]) return i;
    }
    return 'summary';
  };

  if (!started) {
    return (
      <div className="qc-start">
        <div>
          <p className="eyebrow">Quick check</p>
          <h2>{questions.length} questions · about {minutes} minutes</h2>
          <p className="muted">
            One try per question. After each answer you see if it was right, the correct answer and a short explanation.
          </p>
        </div>
        <button className="btn accent" onClick={() => setStarted(true)}>
          Start →
        </button>
      </div>
    );
  }

  return (
    <div className="qc-grid">
      <div className="qc-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={cur}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            {cur === 'summary' ? (
              <Summary questions={questions} results={results} right={right} onOpen={setCur} allDone={allDone} />
            ) : (
              <Question
                key={questions[cur].id}
                lessonId={lessonId}
                q={questions[cur]}
                n={cur + 1}
                total={questions.length}
                result={results[questions[cur].id]}
                onResult={(r) => setResults((x) => ({ ...x, [questions[cur].id]: r }))}
                onNext={() => setCur(nextOpen(cur))}
                isLast={done >= questions.length - (results[questions[cur].id] ? 0 : 1)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <aside className="qc-side">
        <Progress
          lessonId={lessonId}
          minutes={minutes}
          questions={questions}
          results={results}
          cur={cur}
          right={right}
          wrong={wrong}
          done={done}
          onOpen={setCur}
        />
      </aside>
    </div>
  );
}

function Progress({ lessonId, minutes, questions, results, cur, right, wrong, done, onOpen }) {
  const left = questions.length - done;
  const pct = (n) => `${(n / questions.length) * 100}%`;
  return (
    <div className="qc-progress">
      <div className="row" style={{ alignItems: 'baseline' }}>
        <p className="eyebrow">Your progress</p>
        <span className="spacer" />
        <Timer lessonId={lessonId} minutes={minutes} stop={left === 0} />
      </div>
      <div className="qc-score">
        <b>{right}</b>
        <span>/ {questions.length}</span>
      </div>
      <div className="qc-bar" aria-hidden>
        <i className="ok" style={{ width: pct(right) }} />
        <i className="no" style={{ width: pct(wrong) }} />
      </div>
      <ul className="qc-counts">
        <li>
          <i className="ok" /> Correct <b>{right}</b>
        </li>
        <li>
          <i className="no" /> Wrong <b>{wrong}</b>
        </li>
        <li>
          <i /> Left <b>{left}</b>
        </li>
      </ul>
      <div className="qc-dots">
        {questions.map((q, i) => {
          const r = results[q.id];
          const cls = r ? (r.correct ? 'ok' : 'no') : '';
          return (
            <button
              key={q.id}
              className={`qc-dot ${cls} ${cur === i ? 'cur' : ''}`}
              onClick={() => onOpen(i)}
              title={r ? (r.correct ? 'Correct' : 'Wrong') : 'Not answered yet'}
            >
              {r ? (r.correct ? '✓' : '✗') : i + 1}
            </button>
          );
        })}
      </div>
      {done > 0 && (
        <button className="linkbtn small" style={{ marginTop: 14 }} onClick={() => onOpen('summary')}>
          {left === 0 ? 'See all answers →' : 'Review my answers →'}
        </button>
      )}
    </div>
  );
}

// A soft countdown: it shows the time left but never locks anything.
function Timer({ lessonId, minutes, stop }) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const key = `qc-start:${lessonId}`;
    let start = Number(sessionStorage.getItem(key));
    if (!start) {
      start = Date.now();
      sessionStorage.setItem(key, String(start));
    }
    const tick = () => setLeft(Math.max(0, minutes * 60 - Math.floor((Date.now() - start) / 1000)));
    tick();
    if (stop) return;
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [lessonId, minutes, stop]);
  if (left === null || stop) return null;
  return <span className={`qc-timer ${left === 0 ? 'over' : left <= 60 ? 'low' : ''}`}>{left === 0 ? 'Time!' : fmt(left)}</span>;
}

function Question({ lessonId, q, n, total, result, onResult, onNext, isLast }) {
  const [choice, setChoice] = useState(null);
  const [text, setText] = useState('');
  const [pairs, setPairs] = useState(() => (q.left ? q.left.map(() => '') : []));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const nextRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (result) nextRef.current?.focus();
    else inputRef.current?.focus();
  }, [result]);

  const answer = q.type === 'text' ? text : q.type === 'match' ? pairs.map(Number) : choice;
  const ready =
    (q.type === 'mcq' && choice !== null) ||
    (q.type === 'tf' && choice !== null) ||
    (q.type === 'text' && text.trim()) ||
    (q.type === 'match' && pairs.every((p) => p !== ''));

  const submit = async () => {
    if (!ready || busy || result) return;
    setBusy(true);
    setError(null);
    try {
      const r = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId, questionId: q.id, answer }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Network error — try again.');
      onResult(d);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && q.type === 'text') {
      e.preventDefault();
      submit();
    }
  };

  const locked = !!result;
  const optState = (label, i) => {
    if (!result) return choice === i ? 'on' : '';
    if (label === result.answer) return 'right';
    if (label === result.given) return 'wrongpick';
    return 'dim';
  };

  return (
    <div className="qc-card">
      <div className="qc-head">
        <span className="qc-num">
          Question {n} <span>/ {total}</span>
        </span>
        <span className="pill">{TYPE[q.type]}</span>
      </div>
      <h2 className="qc-q">{q.q}</h2>
      {q.code && <CodeBlock code={q.code} />}

      {q.type === 'mcq' && (
        <div className="opts">
          {q.options.map((o, i) => (
            <button key={i} className={`opt ${optState(o, i)}`} disabled={locked} onClick={() => setChoice(i)}>
              <span className="k">{'ABCD'[i]}</span>
              <span className="mono-if">{o}</span>
            </button>
          ))}
        </div>
      )}

      {q.type === 'tf' && (
        <div className="tf">
          {[true, false].map((v) => {
            const label = v ? 'True' : 'False';
            return (
              <button key={label} className={`opt ${optState(label, v)}`} disabled={locked} onClick={() => setChoice(v)}>
                <span className="k">{v ? 'T' : 'F'}</span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {q.type === 'text' && (
        <div className="qc-input">
          <label className="f">{q.kind === 'output' ? 'Output' : 'Your answer'}</label>
          <input
            ref={inputRef}
            type="text"
            className={q.kind !== 'word' ? 'mono' : ''}
            value={locked ? result.given : text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKey}
            disabled={locked}
            spellCheck={false}
            autoComplete="off"
            placeholder={q.kind === 'output' ? 'What does the program print?' : 'Type here'}
          />
        </div>
      )}

      {q.type === 'match' && (
        <div className="match">
          {q.left.map((l, i) => (
            <div key={i} className="match-row">
              <span className="match-l">{l}</span>
              <span className="match-arrow">→</span>
              <select
                value={pairs[i]}
                disabled={locked}
                onChange={(e) => setPairs((p) => p.map((x, j) => (j === i ? e.target.value : x)))}
              >
                <option value="">Choose…</option>
                {q.right.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.text}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {error && <p className="err" style={{ marginTop: 12 }}>{error}</p>}

      {result && (
        <motion.div
          className={`qc-feedback ${result.correct ? 'yes' : 'no'}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          <b className="qc-verdict">{result.correct ? '✓ Correct!' : '✗ Not quite'}</b>
          {!result.correct && (
            <div className="qc-answer">
              <span>Correct answer</span>
              <pre>{result.answer}</pre>
            </div>
          )}
          {result.explain && <p>{result.explain}</p>}
        </motion.div>
      )}

      <div className="actions">
        {!result ? (
          <button className="btn" onClick={submit} disabled={!ready || busy}>
            {busy ? 'Checking…' : 'Check answer'}
          </button>
        ) : (
          <button ref={nextRef} className="btn" onClick={onNext}>
            {isLast ? 'See my result →' : 'Next question →'}
          </button>
        )}
        {q.type === 'text' && !result && <span className="tiny muted">Press Enter to check</span>}
      </div>
    </div>
  );
}

function Summary({ questions, results, right, onOpen, allDone }) {
  const pct = Math.round((right / questions.length) * 100);
  const msg = useMemo(() => {
    if (!allDone) return 'Some questions are still open. Finish them to complete the quick check.';
    if (pct === 100) return 'Perfect score. Great work!';
    if (pct >= 75) return 'Well done. Read the explanations for the ones you missed.';
    if (pct >= 50) return 'Good start. Look at each mistake below and write the correct answer in your notebook.';
    return 'Read every explanation below carefully, then ask your teacher about anything unclear.';
  }, [allDone, pct]);

  return (
    <div className="qc-card">
      <div className="qc-result">
        <div>
          <p className="eyebrow">{allDone ? 'Quick check complete' : 'Quick check'}</p>
          <div className="big">
            {right}
            <span> / {questions.length}</span>
          </div>
        </div>
        <p>{msg}</p>
      </div>
      <ol className="qc-review">
        {questions.map((q, i) => {
          const r = results[q.id];
          return (
            <li key={q.id} className={r ? (r.correct ? 'ok' : 'no') : 'open'}>
              <span className="qc-review-mark">{r ? (r.correct ? '✓' : '✗') : i + 1}</span>
              <div>
                <p className="qc-review-q">{q.q}</p>
                {q.code && <pre className="sol">{q.code}</pre>}
                {!r ? (
                  <button className="linkbtn small" onClick={() => onOpen(i)}>
                    Answer this question →
                  </button>
                ) : (
                  <>
                    {!r.correct && (
                      <p className="small">
                        <span className="muted">You: </span>
                        <span className="strike">{r.given}</span>
                      </p>
                    )}
                    <p className="small">
                      <span className="muted">Answer: </span>
                      <b className="pre">{r.answer}</b>
                    </p>
                    {r.explain && <p className="small muted">{r.explain}</p>}
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
