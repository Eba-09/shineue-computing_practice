// Site language and theme, kept in cookies so the server renders the right one straight away.
// Text is written in place as t('English', 'Монгол'); English is the default.
import { cookies } from 'next/headers';

export function getLang() {
  return cookies().get('lang')?.value === 'mn' ? 'mn' : 'en';
}

export const tFor = (lang) => (en, mn) => (lang === 'mn' ? mn : en);

// Server components and routes: const t = getT();
export function getT() {
  return tFor(getLang());
}

export function getTheme() {
  return cookies().get('theme')?.value === 'dark' ? 'dark' : 'light';
}
