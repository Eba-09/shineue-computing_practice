// Quick checks: short knowledge questions for the last ~7 minutes of a lesson.
// One file per lesson. To add a lesson: copy any file here, change lessonId and the questions,
// then add one line below. Students see the correct answer and the explanation after each question.
import g6_29 from './g6-29';
import g6_30 from './g6-30';
import g6_31 from './g6-31';
import g7_27 from './g7-27';
import g7_28 from './g7-28';
import g7_29 from './g7-29';
import g7_30 from './g7-30';
import g8_27 from './g8-27';
import g8_28 from './g8-28';
import g8_29 from './g8-29';
import g8_30 from './g8-30';

const checks = [g6_29, g6_30, g6_31, g7_27, g7_28, g7_29, g7_30, g8_27, g8_28, g8_29, g8_30];

export default Object.fromEntries(checks.map((c) => [c.lessonId, c]));
