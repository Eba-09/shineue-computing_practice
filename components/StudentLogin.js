'use client';

import { useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { studentLogin } from '@/app/actions';
import { useT } from './Lang';

function Submit({ ready }) {
  const { pending } = useFormStatus();
  const t = useT();
  return (
    <button className="btn" disabled={!ready || pending}>
      {pending ? t('Checking…', 'Шалгаж байна…') : t('Log in', 'Нэвтрэх')}
    </button>
  );
}

// Names are stored as "Surname Given" (e.g. "Batbayar Anand"): show and sort by the given name.
function splitName(full) {
  const parts = String(full).trim().split(/\s+/);
  return parts.length > 1 ? { given: parts.at(-1), surname: parts.slice(0, -1).join(' ') } : { given: full, surname: '' };
}

export default function StudentLogin({ students: list }) {
  const t = useT();
  const students = [...list].sort((a, b) => {
    const x = splitName(a.name);
    const y = splitName(b.name);
    return x.given.localeCompare(y.given) || x.surname.localeCompare(y.surname);
  });
  const [picked, setPicked] = useState(null);
  const [pin, setPin] = useState(['', '', '', '']);
  const [state, action] = useFormState(studentLogin, null);
  const refs = [useRef(), useRef(), useRef(), useRef()];

  const pick = (s) => {
    setPicked(s);
    setPin(['', '', '', '']);
    setTimeout(() => refs[0].current?.focus(), 50);
  };

  const type = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...pin];
    next[i] = d;
    setPin(next);
    if (d && i < 3) refs[i + 1].current?.focus();
  };

  const key = (i, e) => {
    if (e.key === 'Backspace' && !pin[i] && i > 0) refs[i - 1].current?.focus();
  };

  if (!students.length)
    return <div className="empty" style={{ marginTop: 24 }}>{t('No students in this class yet.', 'Энэ ангид сурагч нэмэгдээгүй байна.')}</div>;

  return (
    <div className={`login ${picked ? '' : 'solo'}`}>
      <div className="box">
        <div className="names">
          {students.map((s) => (
            <button key={s.id} type="button" className={`name ${picked?.id === s.id ? 'on' : ''}`} onClick={() => pick(s)}>
              <b>{splitName(s.name).given}</b>
              {splitName(s.name).surname && <small>{splitName(s.name).surname}</small>}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {picked && (
          <motion.form
            key="pin"
            action={action}
            className="pin-card"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <input type="hidden" name="studentId" value={picked.id} />
            <input type="hidden" name="pin" value={pin.join('')} />
            <p className="small muted">{t('Student', 'Сурагч')}</p>
            <h3 style={{ marginBottom: 14 }}>{picked.name}</h3>
            <label className="f">PIN</label>
            <div className="pin">
              {pin.map((d, i) => (
                <input
                  key={i}
                  ref={refs[i]}
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  value={d}
                  onChange={(e) => type(i, e.target.value)}
                  onKeyDown={(e) => key(i, e)}
                  aria-label={`PIN ${i + 1}`}
                />
              ))}
            </div>
            {state?.error && <p className="err" style={{ marginTop: 10 }}>{state.error}</p>}
            <div style={{ marginTop: 16 }}>
              <Submit ready={pin.every(Boolean)} />
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
