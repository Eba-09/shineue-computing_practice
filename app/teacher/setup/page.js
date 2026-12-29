import Link from 'next/link';
import { redirect } from 'next/navigation';
import TeacherBar from '@/components/TeacherBar';
import PrintButton from '@/components/PrintButton';
import { isTeacher } from '@/lib/session';
import { listClasses, listStudents } from '@/lib/db';
import { getT, getLang } from '@/lib/lang';
import { createClass, deleteClass, addStudents, deleteStudent, renewPin } from '@/app/actions';

export const dynamic = 'force-dynamic';

export default async function SetupPage({ searchParams }) {
  if (!isTeacher()) redirect('/teacher');
  const tr = getT();
  const classes = await listClasses();
  const cls = classes.find((c) => c.id === searchParams.class) || classes[0];
  const students = cls ? await listStudents(cls.id) : [];

  return (
    <>
      <TeacherBar active="/teacher/setup" />
      <main className="wrap">
        <h1 className="noprint">{tr('Classes & students', 'Анги ба сурагч')}</h1>

        <div className="row noprint toolbar" style={{ marginTop: 20 }}>
          {classes.map((c) => (
            <Link key={c.id} href={`/teacher/setup?class=${c.id}`} className={`btn sm ${c.id === cls?.id ? '' : 'ghost'}`}>
              {c.name}
            </Link>
          ))}
          <span className="spacer" />
          <form action={createClass} className="row" style={{ gap: 6 }}>
            <input type="text" name="name" placeholder={tr('Class name, e.g. 6A', 'Ангийн нэр, ж: 6А')} required style={{ width: 150 }} />
            <select name="grade" defaultValue="6">
              <option value="4">{tr('Grade 4', '4-р анги')}</option>
              <option value="5">{tr('Grade 5', '5-р анги')}</option>
              <option value="6">{tr('Grade 6', '6-р анги')}</option>
              <option value="7">{tr('Grade 7', '7-р анги')}</option>
              <option value="8">{tr('Grade 8', '8-р анги')}</option>
            </select>
            <button className="btn sm">{tr('Add class', 'Анги нэмэх')}</button>
          </form>
        </div>

        {!cls ? (
          <div className="empty" style={{ marginTop: 24 }}>{tr('Add a class to start. Add only the classes you teach.', 'Анги нэмээд эхэл. Зөвхөн таны хичээл ордог ангиудыг нэмнэ.')}</div>
        ) : (
          <div className="grid2 wide" style={{ marginTop: 24 }}>
            <section className="box">
              <div className="row">
                <h2>{cls.name}</h2>
                <span className="pill">{tr(`${students.length} students`, `${students.length} сурагч`)}</span>
                <span className="spacer" />
                <PrintButton>{tr('Print PIN list', 'PIN жагсаалт хэвлэх')}</PrintButton>
              </div>
              <table className="plain" style={{ marginTop: 12 }}>
                <thead>
                  <tr>
                    <th style={{ width: 36 }}>#</th>
                    <th>{tr('Name', 'Нэр')}</th>
                    <th style={{ width: 70 }}>PIN</th>
                    <th className="noprint" style={{ width: 170 }} />
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={s.id}>
                      <td className="muted">{i + 1}</td>
                      <td>{s.name}</td>
                      <td className="mono">
                        <b>{s.pin}</b>
                      </td>
                      <td className="noprint">
                        <div className="row" style={{ gap: 6, justifyContent: 'flex-end' }}>
                          <form action={renewPin}>
                            <input type="hidden" name="studentId" value={s.id} />
                            <button className="btn ghost sm" title={tr('If a student forgot their PIN. They choose a new one at the next login.', 'Сурагч PIN-ээ мартсан бол. Дараагийн нэвтрэлтэд шинэ PIN сонгоно.')}>{tr('Reset PIN to 0000', 'PIN 0000 болгох')}</button>
                          </form>
                          <form action={deleteStudent}>
                            <input type="hidden" name="studentId" value={s.id} />
                            <button className="btn warn sm">{tr('Delete', 'Устгах')}</button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {students.length === 0 && <p className="muted small" style={{ marginTop: 10 }}>{tr('No students yet. Add them on the right.', 'Сурагч алга. Баруун талаас нэмнэ.')}</p>}
            </section>

            <section className="noprint">
              <form action={addStudents} className="box">
                <input type="hidden" name="classId" value={cls.id} />
                <h3>{tr('Add students', 'Сурагч нэмэх')}</h3>
                <p className="small muted" style={{ margin: '4px 0 10px' }}>
                  {tr('One student per line. You can paste names from Excel. To set a PIN, add it after a comma: ', 'Нэг мөрөнд нэг сурагч. Excel-ээс нэрсээ хуулж буулгаж болно. PIN-ийг өөрөө өгөх бол нэрийн ард таслалтай бич: ')}<span className="mono">Бат-Эрдэнэ, 4821</span>{tr('. Without one the PIN is ', '. Бичээгүй бол PIN нь ')}<b className="mono">0000</b>{tr(' and the student picks a new PIN at first login.', ' болно. Сурагч анх нэвтрэхдээ өөрөө шинэ PIN сонгоно.')}
                </p>
                <textarea name="names" rows={10} placeholder={'Анужин\nБат-Эрдэнэ, 4821\nТэмүүлэн'} />
                <button className="btn" style={{ marginTop: 10 }}>{tr('Add', 'Нэмэх')}</button>
              </form>
              <form action={deleteClass} className="box" style={{ marginTop: 14 }}>
                <input type="hidden" name="classId" value={cls.id} />
                <h3>{tr('Delete class', 'Анги устгах')}</h3>
                <p className="small muted" style={{ margin: '4px 0 10px' }}>{tr(`All students and scores of ${cls.name} are deleted too. This cannot be undone.`, `${cls.name} ангийн бүх сурагч, дүн хамт устна. Буцаах боломжгүй.`)}</p>
                <button className="btn warn sm">{tr(`Delete ${cls.name}`, `${cls.name} ангийг устгах`)}</button>
              </form>
            </section>
          </div>
        )}
      </main>
    </>
  );
}
