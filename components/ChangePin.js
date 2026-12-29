'use client';

import { useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import Link from 'next/link';
import { changePin } from '@/app/actions';
import { useT } from './Lang';

function Submit({ ready }) {
  const { pending } = useFormStatus();
  const t = useT();
  return (
    <button className="btn" disabled={!ready || pending} style={{ width: '100%' }}>
      {pending ? t('Saving…', 'Хадгалж байна…') : t('Save PIN', 'PIN хадгалах')}
    </button>
  );
}

// Four one-digit boxes; typing moves to the next box, Backspace moves back.
function PinBoxes({ value, onChange, label, autoFocus }) {
  const refs = [useRef(), useRef(), useRef(), useRef()];
  const type = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...value];
    next[i] = d;
    onChange(next);
    if (d && i < 3) refs[i + 1].current?.focus();
  };
  return (
    <>
      <label className="f">{label}</label>
      <div className="pin">
        {value.map((d, i) => (
          <input
            key={i}
            ref={refs[i]}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus={autoFocus && i === 0}
            value={d}
            onChange={(e) => type(i, e.target.value)}
            onKeyDown={(e) => e.key === 'Backspace' && !value[i] && i > 0 && refs[i - 1].current?.focus()}
            aria-label={`${label} ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
}

export default function ChangePin({ first }) {
  const t = useT();
  const [pin, setPin] = useState(['', '', '', '']);
  const [again, setAgain] = useState(['', '', '', '']);
  const [state, action] = useFormState(changePin, null);
  const ready = pin.every(Boolean) && again.every(Boolean);

  return (
    <form action={action} className="box narrow" style={{ margin: '24px auto 0', padding: 32 }}>
      <input type="hidden" name="pin" value={pin.join('')} />
      <input type="hidden" name="again" value={again.join('')} />
      <p className="eyebrow">{first ? t('First login', 'Анхны нэвтрэлт') : t('Change PIN', 'PIN солих')}</p>
      <h2 style={{ margin: '6px 0 8px' }}>{t('Choose a new PIN', 'Шинэ PIN код сонго')}</h2>
      <p className="small muted" style={{ marginBottom: 20 }}>
        {first
          ? t('Your PIN is 0000, the same for everyone. Choose a new 4-digit PIN that only you know.', 'Одоогийн PIN чинь 0000, хүн бүрт ижил. Зөвхөн өөрөө мэдэх 4 оронтой шинэ PIN сонго.')
          : t('Choose a new 4-digit PIN that only you know.', 'Зөвхөн өөрөө мэдэх 4 оронтой шинэ PIN сонго.')}{' '}
        {t('If you forget it, tell your teacher.', 'Мартвал багшдаа хэлээрэй.')}
      </p>
      <PinBoxes value={pin} onChange={setPin} label={t('New PIN', 'Шинэ PIN')} autoFocus />
      <div style={{ height: 16 }} />
      <PinBoxes value={again} onChange={setAgain} label={t('Type it again', 'Дахин оруул')} />
      {state?.error && (
        <p className="err" style={{ marginTop: 12 }}>
          {state.error}
        </p>
      )}
      <div style={{ marginTop: 20 }}>
        <Submit ready={ready} />
      </div>
      {!first && (
        <p className="small" style={{ marginTop: 14, textAlign: 'center' }}>
          <Link href="/learn">{t('Cancel', 'Болих')}</Link>
        </p>
      )}
    </form>
  );
}
