'use client';

import { useT } from './Lang';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Exercise from './Exercise';
import ResultView from './ResultView';
import QuickCheck from './QuickCheck';

const done = (st) => st === 'solved' || st === 'timeout';

export default function LessonView({ lessonId, slide, intro, exercises, bonus, initialProgress, check }) {
  const tr = useT();
  const [tab, setTab] = useState(
    slide.embed ? 'slide' : exercises.length ? 'practice' : check ? 'check' : 'slide'
  );
  const [progress, setProgress] = useState(initialProgress);
  const [view, setView] = useState(null); // exercise id being shown, or 'result'
  const [doingBonus, setDoingBonus] = useState(false);

  const mainDone = exercises.length > 0 && exercises.every((e) => done(progress[e.id]?.status));
  const nothingStarted = exercises.every((e) => !progress[e.id]);
  const nextMain = exercises.find((e) => !done(progress[e.id]?.status));
  const nextBonus = bonus.find((e) => !done(progress[e.id]?.status));

  // what would come next; the exercise on screen stays pinned until the student presses "next"
  const auto = useMemo(() => {
    if (!mainDone) return nothingStarted ? 'intro' : nextMain.id;
    if (doingBonus && nextBonus) return nextBonus.id;
    return 'result';
  }, [mainDone, nothingStarted, nextMain, doingBonus, nextBonus]);
  const current = view ?? auto;

  useEffect(() => {
    if (view === null && auto !== 'intro' && auto !== 'result') setView(auto);
  }, [view, auto]);

  useEffect(() => {
    if (current === 'result') setDoingBonus(false);
  }, [current]);

  const update = (id, patch) => setProgress((p) => ({ ...p, [id]: { ...(p[id] || {}), ...patch } }));

  const goNext = () => setView(null);

  const all = [...exercises, ...bonus];
  const ex = all.find((e) => e.id === current);
  const index = exercises.findIndex((e) => e.id === current);
  const totalMin = Math.round(exercises.reduce((s, e) => s + e.seconds, 0) / 60);

  return (
    <>
      <div className="tabs" role="tablist">
        <button className={`tab ${tab === 'slide' ? 'on' : ''}`} onClick={() => setTab('slide')}>
          {tr('Slides', 'Слайд')}
        </button>
        {exercises.length > 0 && (
          <button className={`tab ${tab === 'practice' ? 'on' : ''}`} onClick={() => setTab('practice')}>
            {tr('Practice', 'Дасгал')} · {exercises.length}
          </button>
        )}
        {check && (
          <button className={`tab ${tab === 'check' ? 'on' : ''}`} onClick={() => setTab('check')}>
            Quick check · {check.questions.length}
          </button>
        )}
      </div>

      <div style={{ display: tab === 'slide' ? 'block' : 'none' }}>
        {slide.embed ? (
          <>
            <iframe className={`slide-frame ${slide.embed.includes('drive.google.com/file') ? 'doc' : ''}`} src={slide.embed} allowFullScreen title="Lesson slides" />
            <p className="small muted" style={{ marginTop: 8 }}>
              {tr('Slides not showing? ', 'Слайд харагдахгүй бол ')}
              <a href={slide.url} target="_blank" rel="noreferrer">
                {tr('Open in a new tab', 'шинэ цонхонд нээ')}
              </a>
              .
            </p>
          </>
        ) : (
          <div className="empty">{tr('Your teacher has not added slides for this lesson yet.', 'Багш энэ хичээлийн слайдыг хараахан оруулаагүй байна.')}</div>
        )}
        {(exercises.length > 0 || check) && (
          <div className="row" style={{ marginTop: 18 }}>
            {exercises.length > 0 && (
              <button className="btn" onClick={() => setTab('practice')}>
                {tr('Go to practice', 'Дасгал руу шилжих')}
              </button>
            )}
            {check && (
              <button className={`btn ${exercises.length ? 'ghost' : ''}`} onClick={() => setTab('check')}>
                Quick check
              </button>
            )}
          </div>
        )}
      </div>

      {check && (
        <div style={{ display: tab === 'check' ? 'block' : 'none' }}>
          <QuickCheck lessonId={lessonId} questions={check.questions} initial={check.initial} minutes={check.minutes} />
        </div>
      )}

      <div style={{ display: tab === 'practice' ? 'block' : 'none' }}>
        {exercises.length === 0 ? (
          <div className="empty">{tr('This lesson has no exercises.', 'Энэ хичээлд дасгал байхгүй.')}</div>
        ) : (
          <>
            <div className="ex-bar">
              <div className="steps">
                {exercises.map((e, i) => (
                  <StepBox key={e.id} p={progress[e.id]} cur={current === e.id} onClick={done(progress[e.id]?.status) ? () => setView('result') : null}>
                    {i + 1}
                  </StepBox>
                ))}
                {bonus.map((e) => (
                  <StepBox key={e.id} p={progress[e.id]} cur={current === e.id} bonus>
                    +
                  </StepBox>
                ))}
              </div>
              <span id="timer-slot" className="timer-slot" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {current === 'intro' && (
                  <div className="ex-grid">
                    <div className="stack">
                      <p className="eyebrow">Practice · {exercises.length} exercises</p>
                      <h2>{tr('Ready?', 'Бэлэн үү?')}</h2>
                      {intro && <p className="prompt">{intro}</p>}
                      <p className="muted">
                        {tr('Each exercise has its own time limit. Press ', 'Дасгал бүр өөрийн хугацаатай. Хариултаа ')}<b>{tr('Check', 'Шалгах')}</b>{tr(` to check your answer. If it is wrong, fix it and check again until the time runs out. About ${totalMin} minutes in all.`, ` дарж шалгана. Буруу бол засаад, хугацаа дуусах хүртэл дахин шалгаж болно. Нийт ${totalMin} орчим минут.`)}
                      </p>
                      <div>
                        <button className="btn" onClick={() => setView(exercises[0].id)}>
                          {tr('Start exercise 1', '1-р дасгалыг эхлэх')}
                        </button>
                      </div>
                    </div>
                    <div className="side">
                      <div className="panel small">
                        <p className="eyebrow" style={{ marginBottom: 6 }}>{tr('How it works', 'Хэрхэн ажиллах вэ')}</p>
                        <p>{tr('Right first time: 1 mark.', 'Эхний оролдлогоор зөв: 1 оноо.')}</p>
                        <p>{tr('Right after fixing: 0.5 marks.', 'Засаж байж зөв: 0.5 оноо.')}</p>
                        <p>{tr('Time ran out: 0 marks.', 'Хугацаа дууссан: 0 оноо.')}</p>
                      </div>
                    </div>
                  </div>
                )}

                {ex && (
                  <Exercise
                    key={ex.id}
                    lessonId={lessonId}
                    ex={ex}
                    number={index >= 0 ? index + 1 : null}
                    isBonus={index < 0}
                    progress={progress[ex.id]}
                    onUpdate={(patch) => update(ex.id, patch)}
                    onNext={goNext}
                    isLast={index === exercises.length - 1 || index < 0}
                  />
                )}

                {current === 'result' && (
                  <ResultView
                    lessonId={lessonId}
                    hasBonus={!!nextBonus}
                    onBonus={() => {
                      setDoingBonus(true);
                      setView(null);
                    }}
                    onBack={() => setView(null)}
                    showBack={!mainDone}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </>
  );
}

function StepBox({ p, cur, bonus, children, onClick }) {
  const tr = useT();
  let cls = '';
  if (p?.status === 'solved') cls = p.attempts <= 1 ? 'ok' : 'half';
  else if (p?.status === 'timeout') cls = 'late';
  return (
    <span
      className={`step ${cls} ${cur ? 'cur' : ''} ${bonus ? 'bonus' : ''}`}
      title={bonus ? tr('Bonus exercise', 'Нэмэлт дасгал') : undefined}
      onClick={onClick || undefined}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      {children}
    </span>
  );
}
