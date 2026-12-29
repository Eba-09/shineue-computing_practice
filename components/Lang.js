'use client';

import { createContext, useContext } from 'react';

const Ctx = createContext('en');

export function LangProvider({ lang, children }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

// Client components: const t = useT(); t('English', 'Монгол')
export function useT() {
  const lang = useContext(Ctx);
  return (en, mn) => (lang === 'mn' ? mn : en);
}
