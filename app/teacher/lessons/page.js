import Link from 'next/link';
import { redirect } from 'next/navigation';
import TeacherBar from '@/components/TeacherBar';
import { isTeacher } from '@/lib/session';
import { listClasses, getLessonLinks } from '@/lib/db';
import { lessonsForGrade, currentLessons, exerciseCount, weekRange, todayStr, fmtShort, lessonLabel } from '@/lib/lessons';
import { setLessonLink, setClassMode } from '@/app/actions';
import { checkCount } from '@/lib/quickcheck';
import { getT, getLang } from '@/lib/lang';

export const dynamic = 'force-dynamic';
const GRADES = [4, 5, 6, 7, 8];

export default async function LessonsPage({ searchParams }) {
  if (!isTeacher()) redirect('/teacher');
  const tr = getT();
  const lang = getLang();
  const grade = GRADES.includes(Number(searchParams.grade)) ? Number(searchParams.grade) : 6;
  const all = lessonsForGrade(grade);
  const wk = weekRange(todayStr());
  const curTerm = all.find((l) => l.date && l.date >= wk.from)?.term || 1;
  const term = Number(searchParams.term) || curTerm;
  const lessons = all.filter((l) => l.term === term);
  const links = await getLessonLinks();
  const classes = (await listClasses()).filter((c) => c.grade === grade);

  return (
    <>
      <TeacherBar active="/teacher/lessons" />
      <main className="wrap">
        <h1>{tr('Lessons & slides', 'Хичээл ба слайд')}</h1>
        <p className="muted small" style={{ marginTop: 6 }}>
          {tr('Share the slides in Google Drive as ', 'Google Drive дээр слайдаа ')}<b>Anyone with the link · Viewer</b>{tr(', paste the link into the lesson row and press Save. Students see the lesson in its week.', ' болгож хуваалцаад, линкийг хичээлийн мөрөнд буулгаад Хадгалах дарна. Сурагчид тухайн 7 хоногт хичээлээ автоматаар харна.')}
        </p>
        <p className="muted small" style={{ marginTop: 6 }}>
          {tr('For one slide at a time, open the .pptx in Drive, choose ', 'Слайд нэг нэгээрээ харагдуулахын тулд Drive дээр .pptx файлаа нээгээд ')}<b>File → Save as Google Slides</b>{tr(' and paste the new Google Slides link. A .pptx link shows all slides on one long page.', ' дарж, үүссэн Google Slides-ийн линкийг оруулна. .pptx-ийн линк шууд оруулбал слайдууд нэг хуудсанд дараалан гарна.')}
        </p>

        <div className="row toolbar" style={{ marginTop: 20 }}>
          {GRADES.map((g) => (
            <Link key={g} href={`/teacher/lessons?grade=${g}`} className={`btn sm ${g === grade ? '' : 'ghost'}`}>
              {tr(`Grade ${g}`, `${g}-р анги`)}
            </Link>
          ))}
          <span className="spacer" />
          {[1, 2, 3, 4].map((t) => (
            <Link key={t} href={`/teacher/lessons?grade=${grade}&term=${t}`} className={`btn sm ${t === term ? '' : 'ghost'}`}>
              {tr(`Term ${t}`, `${t}-р улирал`)}
            </Link>
          ))}
        </div>

        <h2 style={{ marginTop: 28 }}>{tr('What classes see', 'Ангиудад юу харагдах вэ')}</h2>
        {classes.length === 0 && <p className="muted small" style={{ marginTop: 6 }}>{tr(`No grade ${grade} classes yet.`, `${grade}-р ангид бүртгэлтэй анги алга.`)}</p>}
        <div className="grid2" style={{ marginTop: 12 }}>
          {classes.map((c) => {
            const visible = currentLessons(c);
            return (
              <form key={c.id} action={setClassMode} className="box">
                <input type="hidden" name="classId" value={c.id} />
                <div className="row">
                  <h3>{c.name}</h3>
                  <span className={`pill ${c.mode === 'manual' ? '' : 'brand'}`}>{c.mode === 'manual' ? tr('manual', 'гараар') : tr('by date', 'огноогоор')}</span>
                </div>
                <p className="tiny muted" style={{ marginTop: 4 }}>
                  {tr('Showing now:', 'Одоо харагдаж буй:')} {visible.length ? visible.map((l) => lessonLabel(l, lang)).join(', ') : tr('none', 'алга')}
                </p>
                <div style={{ marginTop: 12 }} className="small">
                  <label style={{ display: 'block' }}>
                    <input type="radio" name="mode" value="auto" defaultChecked={c.mode !== 'manual'} /> {tr('By date: the lessons of the current week', 'Огноогоор: тухайн 7 хоногийн хичээл')}
                  </label>
                  <label style={{ display: 'block', marginTop: 4 }}>
                    <input type="radio" name="mode" value="manual" defaultChecked={c.mode === 'manual'} /> {tr('Manual: the lessons ticked below', 'Гараар: доороос сонгосон хичээл(үүд)')}
                  </label>
                </div>
                <div className="pick-list">
                  {[1, 2, 3, 4].map((t) => {
                    const ls = lessonsForGrade(grade).filter((l) => l.term === t);
                    if (!ls.length) return null;
                    return (
                      <div key={t}>
                        <p className="pick-term">{tr(`Term ${t}`, `${t}-р улирал`)}</p>
                        {ls.map((l) => (
                          <label key={l.id} className="pick">
                            <input type="checkbox" name="lessonIds" value={l.id} defaultChecked={(c.lesson_ids || []).includes(l.id)} />
                            <span className="pick-no">{l.no || '+'}</span>
                            <span className="pick-title">{l.title}</span>
                            {exerciseCount(l.id) > 0 && <span className="pill brand">{tr(`${exerciseCount(l.id)} exercises`, `${exerciseCount(l.id)} дасгал`)}</span>}
                            {checkCount(l.id) > 0 && <span className="pill gold">QC</span>}
                          </label>
                        ))}
                      </div>
                    );
                  })}
                </div>
                <p className="tiny muted" style={{ marginTop: 6 }}>{tr('In manual mode students see only the ticked lessons.', 'Гараар горимд тэмдэглэсэн хичээлүүд л сурагчдад харагдана.')}</p>
                <button className="btn sm" style={{ marginTop: 10 }}>{tr('Save', 'Хадгалах')}</button>
              </form>
            );
          })}
        </div>

        <h2 style={{ marginTop: 34 }}>{tr(`Grade ${grade} · Term ${term}`, `${grade}-р анги · ${term}-р улирал`)}</h2>
        <div className="matrix-wrap" style={{ marginTop: 12 }}>
          <table className="plain">
            <thead>
              <tr>
                <th style={{ width: 54 }}>№</th>
                <th style={{ width: 64 }}>{tr('Date', 'Огноо')}</th>
                <th>{tr('Topic', 'Сэдэв')}</th>
                <th style={{ width: 130 }}>{tr('Practice', 'Дасгал')}</th>
                <th style={{ width: '38%' }}>{tr('Slides link', 'Слайдын линк')}</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((l) => {
                const now = l.date && l.date >= wk.from && l.date <= wk.to;
                return (
                  <tr key={l.id} className={now ? 'now-row' : ''}>
                    <td className="mono">{l.no || (l.kind === 'exam' ? '—' : '+')}</td>
                    <td className="mono small">{fmtShort(l.date)}</td>
                    <td>
                      {l.title}
                      {l.kind === 'exam' && <span className="pill" style={{ marginLeft: 6 }}>{tr('test', 'шалгалт')}</span>}
                      {l.kind === 'self' && <span className="pill" style={{ marginLeft: 6 }}>{tr('self-study', 'бие даалт')}</span>}
                      {l.draft && <span className="pill gold" style={{ marginLeft: 6 }} title={tr('Suggested from the book order, not confirmed yet', 'Номын дарааллаар гаргасан санал, багш баталгаажуулаагүй')}>{tr('draft', 'санал')}</span>}
                      <div className="tiny muted">{[l.unit, l.pages, l.obj].filter(Boolean).join(' · ')}</div>
                    </td>
                    <td>
                      <div className="row" style={{ gap: 4 }}>
                        {exerciseCount(l.id) > 0 && <span className="pill brand">{tr(`${exerciseCount(l.id)} exercises`, `${exerciseCount(l.id)} дасгал`)}</span>}
                        {checkCount(l.id) > 0 && <span className="pill gold">QC · {checkCount(l.id)}</span>}
                        {!exerciseCount(l.id) && !checkCount(l.id) && <span className="tiny muted">—</span>}
                      </div>
                    </td>
                    <td>
                      <form action={setLessonLink} className="link-form">
                        <input type="hidden" name="lessonId" value={l.id} />
                        <input type="url" name="url" defaultValue={links[l.id] || ''} placeholder="https://docs.google.com/presentation/…" />
                        <button className="btn sm ghost">{tr('Save', 'Хадгалах')}</button>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
