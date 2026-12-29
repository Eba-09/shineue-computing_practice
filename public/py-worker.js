// Runs Python in the browser with Pyodide, in a worker so the page never freezes.
// Loaded only when the Compiler page is opened.
//
// input(): a worker cannot wait for the user, so the page sends every answer typed so far.
// When the program asks for one more, the worker reports "need" and stops; the page shows an
// input box in the shell, then runs the program again from the start with the new answer.
// random is seeded with the same number for every re-run, so the output stays the same.
/* global importScripts, loadPyodide */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let py = null;
let inputs = [];
let starved = false;

importScripts(PYODIDE + 'pyodide.js');

const ready = loadPyodide({ indexURL: PYODIDE })
  .then((p) => {
    py = p;
    const dec = new TextDecoder();
    const write = (t) => (buf) => {
      postMessage({ t, s: dec.decode(buf, { stream: true }) });
      return buf.length;
    };
    py.setStdout({ write: write('out') });
    py.setStderr({ write: write('err') });
    py.setStdin({
      stdin: () => {
        if (!inputs.length) {
          starved = true;
          return null; // EOF → Python raises EOFError, reported as "need"
        }
        const v = inputs.shift();
        postMessage({ t: 'in', s: v + '\n' });
        return v;
      },
      autoEOF: true,
    });
    postMessage({ t: 'ready' });
  })
  .catch((e) => postMessage({ t: 'fail', s: String(e && e.message ? e.message : e) }));

// Keep only the student's own lines of a traceback.
function clean(msg) {
  const lines = String(msg).split('\n');
  const i = lines.findIndex((l) => l.includes('File "<exec>"'));
  return (i >= 0 ? ['Traceback (most recent call last):', ...lines.slice(i)] : lines).join('\n').trim();
}

onmessage = async (e) => {
  await ready;
  if (!py) return;
  inputs = (e.data.stdin || []).slice();
  starved = false;
  try {
    py.globals.clear();
    py.runPython(`import random as __r\n__r.seed(${Number(e.data.seed) || 1})\ndel __r`);
    await py.runPythonAsync(e.data.code);
  } catch (err) {
    if (starved && String(err.message).includes('EOFError')) {
      postMessage({ t: 'need' });
      return;
    }
    postMessage({ t: 'error', s: clean(err.message) });
  }
  postMessage({ t: 'done' });
};
