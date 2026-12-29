// Runs Python in the browser with Pyodide, in a worker so the page never freezes.
// Loaded only when the Compiler page is opened.
/* global importScripts, loadPyodide */
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let py = null;
let inputs = [];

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
        if (!inputs.length) return null; // EOF → Python raises EOFError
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
  try {
    py.globals.clear();
    await py.runPythonAsync(e.data.code);
  } catch (err) {
    postMessage({ t: 'error', s: clean(err.message) });
  }
  postMessage({ t: 'done' });
};
