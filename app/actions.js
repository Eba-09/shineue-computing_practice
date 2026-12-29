'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import * as db from '@/lib/db';
import { getT } from '@/lib/lang';
import {
  setStudentSession,
  clearStudentSession,
  setTeacherSession,
  clearTeacherSession,
  isTeacher,
  checkTeacherPassword,
  getStudentSession,
  DEFAULT_PIN,
} from '@/lib/session';

/* ---------------- students ---------------- */

const tries = new Map(); // simple brute-force brake per student, per server instance

export async function studentLogin(prev, form) {
  const studentId = form.get('studentId');
  const pin = String(form.get('pin') || '').trim();
  const st = await db.getStudent(studentId);
  if (!st) return { error: getT()('Student not found.', 'Сурагч олдсонгүй.') };
  const t = tries.get(studentId) || { n: 0, until: 0 };
  if (Date.now() < t.until) return { error: getT()('Too many wrong tries. Wait 1 minute and try again.', 'Олон удаа буруу орууллаа. 1 минут хүлээгээд дахин оролд.') };
  if (st.pin !== pin) {
    t.n += 1;
    if (t.n >= 5) Object.assign(t, { n: 0, until: Date.now() + 60_000 });
    tries.set(studentId, t);
    return { error: getT()('Wrong PIN.', 'PIN буруу байна.') };
  }
  tries.delete(studentId);
  clearTeacherSession();
  setStudentSession(st);
  redirect(st.pin === DEFAULT_PIN ? '/pin' : '/learn');
}

export async function changePin(prev, form) {
  const s = getStudentSession();
  if (!s) redirect('/');
  const pin = String(form.get('pin') || '').trim();
  const again = String(form.get('again') || '').trim();
  if (!/^\d{4}$/.test(pin)) return { error: getT()('The PIN must be 4 digits.', 'PIN нь 4 оронтой тоо байна.') };
  if (pin === DEFAULT_PIN) return { error: getT()('Choose a PIN other than 0000.', '0000-аас өөр PIN сонго.') };
  if (pin !== again) return { error: getT()('The two PINs do not match. Try again.', 'Хоёр PIN таарахгүй байна. Дахин оруул.') };
  const st = await db.getStudent(s.id);
  if (!st) redirect('/');
  await db.updateStudent(st.id, { pin });
  setStudentSession({ ...st, pin });
  redirect('/learn');
}

export async function studentLogout() {
  clearStudentSession();
  redirect('/');
}

/* ---------------- teacher ---------------- */

export async function teacherLogin(prev, form) {
  if (!checkTeacherPassword(form.get('password'))) return { error: getT()('Wrong password.', 'Нууц үг буруу.') };
  clearStudentSession();
  setTeacherSession();
  redirect('/teacher');
}

export async function teacherLogout() {
  clearTeacherSession();
  redirect('/teacher');
}

// Teacher changes show up on student pages too (home, class list, lessons), so drop
// every cached page, including the copy the browser's router keeps, after each change.
const refreshAll = () => revalidatePath('/', 'layout');

function guard() {
  if (!isTeacher()) throw new Error('Not allowed');
}


export async function createClass(form) {
  guard();
  const name = String(form.get('name') || '').trim();
  const grade = Number(form.get('grade'));
  if (!name || ![4, 5, 6, 7, 8].includes(grade)) return;
  await db.createClass({ name, grade });
  refreshAll();
}

export async function deleteClass(form) {
  guard();
  await db.deleteClass(form.get('classId'));
  refreshAll();
}

// One student per line. "Name" or "Name, 1234" / "Name<TAB>1234".
export async function addStudents(form) {
  guard();
  const classId = form.get('classId');
  const text = String(form.get('names') || '');
  const existing = new Set((await db.listStudents(classId)).map((s) => s.name.toLowerCase()));
  const rows = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const m = l.match(/^(.*?)[,;\t]\s*(\d{4})$/);
      return m ? { name: m[1].trim(), pin: m[2] } : { name: l, pin: DEFAULT_PIN };
    })
    .filter((r) => r.name && !existing.has(r.name.toLowerCase()))
    .map((r) => ({ ...r, class_id: classId }));
  await db.addStudents(rows);
  refreshAll();
}

export async function deleteStudent(form) {
  guard();
  await db.deleteStudent(form.get('studentId'));
  refreshAll();
}

// The student forgot the PIN: back to 0000, and the student sets a new one at the next login.
export async function renewPin(form) {
  guard();
  await db.updateStudent(form.get('studentId'), { pin: DEFAULT_PIN });
  refreshAll();
}

export async function setLessonLink(form) {
  guard();
  await db.setLessonLink(form.get('lessonId'), form.get('url'));
  refreshAll();
}

export async function setClassMode(form) {
  guard();
  const classId = form.get('classId');
  const mode = form.get('mode') === 'manual' ? 'manual' : 'auto';
  const lessonIds = form.getAll('lessonIds').map(String).filter(Boolean);
  await db.updateClass(classId, { mode, lesson_ids: lessonIds });
  refreshAll();
}

export async function toggleShowAnswers(form) {
  guard();
  await db.updateClass(form.get('classId'), { show_answers: form.get('value') === '1' });
  refreshAll();
}

export async function resetStudentLesson(form) {
  guard();
  await db.resetProgress(form.get('studentId'), form.get('lessonId'));
  refreshAll();
}
