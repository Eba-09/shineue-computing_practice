'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import CodeEditor from './CodeEditor';

const LIMIT_MS = 10000; // stop programs that run longer than this (endless loops)
const START = 'name = input("What is your name? ")\nprint("Hello, " + name)\n';

export default function PyRunner({ initialCode }) {
  const [code, setCode] = useState(initialCode || START);
  const [stdin, setStdin] = useState('');
  const [out, setOut] = useState([]); // [{t, s}]
  const [state, setState] = useState('loading'); // loading | ready | running | fail
  const worker = useRef(null);
  const timer = useRef(null);
  const queued = useRef(null);

  const boot = useCallback(() => {
    worker.current?.terminate();
    setState('loading');
    const w = new Worker('/py-worker.js');
    w.onmessage = (e) => {
      const m = e.data;
      if (m.t === 'ready') {
        setState('ready');
        if (queued.current) {
          const job = queued.current;
          queued.current = null;
          start(w, job);
        }
      } else if (m.t === 'fail') setState('fail');
      else if (m.t === 'done') {
        clearTimeout(timer.current);
        setState('ready');
      } else setOut((o) => [...o, m]);
    };
    worker.current = w;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    boot();
    return () => {
      clearTimeout(timer.current);
      worker.current?.terminate();
    };
  }, [boot]);

  function start(w, job) {
    setState('running');
    w.postMessage(job);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setOut((o) => [...o, { t: 'error', s: `Програм ${LIMIT_MS / 1000} секундээс удаан ажилласан тул зогсоолоо. Төгсгөлгүй давталт байгаа эсэхийг шалгаарай.` }]);
      boot();
    }, LIMIT_MS);
  }

  const run = () => {
    setOut([]);
    const job = { code, stdin: stdin.split('\n').filter((l, i, a) => i < a.length - 1 || l !== '') };
    if (state === 'ready') start(worker.current, job);
    else queued.current = job;
  };
  const stop = () => {
    clearTimeout(timer.current);
    setOut((o) => [...o, { t: 'error', s: 'Зогсоолоо.' }]);
    boot();
  };

  const usesInput = /\binput\s*\(/.test(code);
  const eof = out.some((m) => m.t === 'error' && m.s.includes('EOFError'));

  return (
    <div className="py">
      <div className="py-main">
        <div className="py-bar">
          <span className="py-file">main.py</span>
          <span className={`py-state ${state}`}>
            {state === 'loading' ? 'Python ачаалж байна…' : state === 'running' ? 'Ажиллаж байна…' : state === 'fail' ? 'Python ачаалж чадсангүй' : 'Бэлэн'}
          </span>
          {state === 'running' ? (
            <button type="button" className="btn warn sm" onClick={stop}>
              Зогсоох
            </button>
          ) : (
            <button type="button" className="btn sm" onClick={run} disabled={state === 'fail'}>
              Ажиллуулах
            </button>
          )}
        </div>
        <div className="editor py-editor" onKeyDown={(e) => (e.ctrlKey || e.metaKey) && e.key === 'Enter' && (e.preventDefault(), run())}>
          <CodeEditor value={code} onChange={setCode} />
        </div>
        <p className="tiny muted" style={{ marginTop: 6 }}>
          Ctrl + Enter дарж ажиллуулна. Анх нээхэд Python-ыг ачаалахад хэдэн секунд болно, дараа нь хурдан.
        </p>
      </div>
      <div className="py-side">
        <label className="f" htmlFor="py-in">
          Оролт (input)
        </label>
        <textarea
          id="py-in"
          className="py-in"
          rows={4}
          value={stdin}
          onChange={(e) => setStdin(e.target.value)}
          placeholder={'input() бүрт нэг мөр.\nЖишээ:\nBat\n12'}
        />
        {usesInput && !stdin.trim() && <p className="tiny muted">Таны код input() ашиглаж байна. Утгыг дээр мөр мөрөөр бичнэ үү.</p>}
        <label className="f" style={{ marginTop: 14 }}>
          Үр дүн (output)
        </label>
        <pre className="py-out" aria-live="polite">
          {out.length === 0 ? (
            <span className="muted">Ажиллуулах товчийг дар.</span>
          ) : (
            out.map((m, i) => (
              <span key={i} className={m.t}>
                {m.s}
              </span>
            ))
          )}
        </pre>
        {eof && <p className="tiny err">input()-д өгөх утга дутуу байна. "Оролт" хэсэгт мөр нэмнэ үү.</p>}
      </div>
    </div>
  );
}
