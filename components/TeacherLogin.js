'use client';

import { useFormState } from 'react-dom';
import { teacherLogin } from '@/app/actions';
import { useT } from './Lang';

export default function TeacherLogin() {
  const [state, action] = useFormState(teacherLogin, null);
  const t = useT();
  return (
    <form action={action} className="box narrow" style={{ margin: '24px auto 0', padding: 32 }}>
      <img src="/logo.png" alt="" width="64" height="64" style={{ display: 'block', marginBottom: 16, borderRadius: '50%' }} />
      <p className="eyebrow">{t('Teacher', 'Багш')}</p>
      <h2 style={{ margin: '4px 0 16px' }}>{t('Teacher login', 'Багшийн нэвтрэх хэсэг')}</h2>
      <label className="f">{t('Password', 'Нууц үг')}</label>
      <input type="password" name="password" autoFocus style={{ width: '100%' }} />
      {state?.error && <p className="err" style={{ marginTop: 8 }}>{state.error}</p>}
      <div style={{ marginTop: 16 }}>
        <button className="btn" style={{ width: '100%' }}>{t('Log in', 'Нэвтрэх')}</button>
      </div>
    </form>
  );
}
