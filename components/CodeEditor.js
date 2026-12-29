'use client';

import { useEffect, useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { EditorView } from '@codemirror/view';
import { vscodeDark, vscodeLight } from '@uiw/codemirror-theme-vscode';

const font = EditorView.theme({
  '.cm-content': { fontFamily: "var(--font-mono), 'JetBrains Mono', Consolas, monospace", padding: '10px 0', fontVariantLigatures: 'none' },
  '.cm-gutters': { fontFamily: "var(--font-mono), 'JetBrains Mono', Consolas, monospace", border: 'none' },
});

// Follows the site theme (data-theme on <html>) with VS Code's own colours.
function useSiteTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const read = () => setDark(el.dataset.theme === 'dark');
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

export default function CodeEditor({ value, onChange, readOnly, minHeight = '120px', height }) {
  const dark = useSiteTheme();
  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      editable={!readOnly}
      theme={dark ? vscodeDark : vscodeLight}
      extensions={[python(), font]}
      basicSetup={{ foldGutter: false, autocompletion: false, highlightActiveLine: true, indentOnInput: true }}
      minHeight={minHeight}
      height={height}
    />
  );
}
