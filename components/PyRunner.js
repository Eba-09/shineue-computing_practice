'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import CodeEditor from './CodeEditor';
import { useT } from './Lang';

const LIMIT_MS = 10000; // stop programs that run longer than this (endless loops)
const START = 'name = input("What is your name? ")\nprint("Hello, " + name)\n';

// Thonny-style: editor on top, shell underneath. input() is answered inside the shell.
export default function PyRunner({ initialCode }) {
  const t = useT();
  const [code, setCode] = useState(initialCode || START);
  const [out, setOut] = useState([]); // [{t, s}]
  const [state, setState] = useState('loading'); // loading | ready | running | waiting | fail
  const [answer, setAnswer] = useState('');
  const worker = useRef(null);
  const timer = useRef(null);
  const job = useRef(null); // { code, stdin, seed }
  const queued = useRef(false);
  const inputRef = useRef(null);
  const shellRef = useRef(null);

  const send = useCallback((w) => {
    setOut([]);
    setState('running');
    w.postMessage(job.current);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setOut((o) => [...o, { t: 'error', s: t(`Stopped: the program ran for more than ${LIMIT_MS / 1000} seconds. Check for an endless loop.`, `Зогсоолоо: програм ${LIMIT_MS / 1000} секундээс удаан ажиллалаа. Төгсгөлгүй давталт байгаа эсэхийг шалгаарай.`) }]);
      boot(); // eslint-disable-line no-use-before-define
    }, LIMIT_MS);
  }, [t]); // eslint-disable-line react-hooks/exhaustive-deps

  const boot = useCallback(() => {
    worker.current?.terminate();
    setState('loading');
    const w = new Worker('/py-worker.js');
    w.onmessage = (e) => {
      const m = e.data;
      if (m.t === 'ready') {
        setState('ready');
        if (queued.current) {
          queued.current = false;
          send(w);
        }
      } else if (m.t === 'fail') setState('fail');
      else if (m.t === 'need') {
        clearTimeout(timer.current);
        setState('waiting');
      } else if (m.t === 'done') {
        clearTimeout(timer.current);
        setState('ready');
      } else setOut((o) => [...o, m]);
    };
    worker.current = w;
  }, [send]);

  useEffect(() => {
    boot();
    return () => {
      clearTimeout(timer.current);
      worker.current?.terminate();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state === 'waiting') inputRef.current?.focus();
    const el = shellRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [state, out]);

  const run = () => {
    job.current = { code, stdin: [], seed: Math.floor(Math.random() * 1e9) };
    setAnswer('');
    if (state === 'loading') {
      queued.current = true;
      setOut([]);
    } else if (state === 'running' || state === 'waiting') {
      queued.current = true;
      boot();
    } else send(worker.current);
  };
  const stop = () => {
    clearTimeout(timer.current);
    queued.current = false;
    setOut((o) => [...o, { t: 'error', s: t('Stopped.', 'Зогсоолоо.') }]);
    boot();
  };
  const submitInput = (e) => {
    e.preventDefault();
    job.current = { ...job.current, stdin: [...job.current.stdin, answer] };
    setAnswer('');
    send(worker.current);
  };

  const busy = state === 'running' || state === 'waiting';
  const status = {
    loading: t('Loading Python…', 'Python ачаалж байна…'),
    ready: t('Ready', 'Бэлэн'),
    running: t('Running…', 'Ажиллаж байна…'),
    waiting: t('Waiting for input', 'Оролт хүлээж байна'),
    fail: t('Python could not load. Check the internet connection.', 'Python ачаалсангүй. Интернэтээ шалгана уу.'),
  }[state];

  return (
    <div className="ide">
      <div className="ide-bar">
        <button type="button" className="ide-btn run" onClick={run} disabled={state === 'fail'} title={t('Run (Ctrl + Enter)', 'Ажиллуулах (Ctrl + Enter)')}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
          {t('Run', 'Ажиллуулах')}
        </button>
        <button type="button" className="ide-btn stop" onClick={stop} disabled={!busy} title={t('Stop', 'Зогсоох')}>
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" /></svg>
          {t('Stop', 'Зогсоох')}
        </button>
        <span className="ide-file">main.py</span>
        <span className={`ide-status ${state}`}>{status}</span>
      </div>
      <div className="ide-editor" onKeyDown={(e) => (e.ctrlKey || e.metaKey) && e.key === 'Enter' && (e.preventDefault(), run())}>
        <CodeEditor value={code} onChange={setCode} minHeight="300px" />
      </div>
      <div className="ide-shell-h">
        <span>Shell</span>
        <button type="button" className="linkbtn small" onClick={() => setOut([])} disabled={busy}>
          {t('Clear', 'Цэвэрлэх')}
        </button>
      </div>
      <pre className="ide-shell" ref={shellRef} aria-live="polite" onClick={() => inputRef.current?.focus()}>
        {job.current && (out.length > 0 || busy) && <span className="cmd">{'>>> %Run main.py\n'}</span>}
        {out.map((m, i) => (
          <span key={i} className={m.t}>
            {m.s}
          </span>
        ))}
        {state === 'waiting' && (
          <form className="shell-in" onSubmit={submitInput}>
            <input ref={inputRef} value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label={t('Input for the program', 'Програмд өгөх утга')} autoComplete="off" spellCheck={false} />
          </form>
        )}
        {!job.current && <span className="muted">{t('Press Run to start your program.', 'Програмаа эхлүүлэхийн тулд Run дарна уу.')}</span>}
        {state !== 'waiting' && !busy && job.current && <span className="cmd">{'\n>>> '}</span>}
      </pre>
    </div>
  );
}
