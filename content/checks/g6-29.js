// Grade 6 · Lesson 29 · Prototypes and project plans (1.6 Software development and testing)
const check = {
  lessonId: 'g6-29',
  questions: [
    {
      id: 'q1',
      type: 'mcq',
      q: 'What is a prototype?',
      options: [
        'The final, finished program',
        'An early, simple version used to test ideas',
        'A list of all the errors in a program',
        'A type of loop',
      ],
      answer: 1,
      explain: 'A prototype is a first model. You use it to try ideas and get feedback before building the real thing.',
    },
    {
      id: 'q2',
      type: 'tf',
      q: 'A prototype must have every feature of the final program.',
      answer: false,
      explain: 'A prototype is simple on purpose. It only needs enough to test the main idea.',
    },
    {
      id: 'q3',
      type: 'mcq',
      q: 'Why do developers show a prototype to users?',
      options: [
        'To sell it straight away',
        'To get feedback and improve it',
        'To find out how fast the computer is',
        'To avoid writing a plan',
      ],
      answer: 1,
      explain: 'Users try the prototype and say what they like or do not like. The next version is made better.',
    },
    {
      id: 'q4',
      type: 'match',
      q: 'Match each word to its meaning.',
      pairs: [
        ['Requirement', 'Something the program must do'],
        ['Prototype', 'An early model to test ideas'],
        ['Feedback', 'Comments from users to improve the product'],
        ['Deadline', 'The date a task must be finished'],
      ],
      explain: 'These four words are used in every software project plan.',
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'Which of these belongs in a project plan?',
      options: [
        'A list of tasks with who does them and when',
        'The finished program code',
        'The user’s password',
        'A screenshot of the desktop',
      ],
      answer: 0,
      explain: 'A project plan lists the tasks, the order, who does each task and the deadlines.',
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'What should you do FIRST when making a new program?',
      options: ['Test it', 'Write down what it must do (requirements)', 'Share it with users', 'Fix the errors'],
      answer: 1,
      explain: 'You need to know what the program must do before you can design, build or test it.',
    },
    {
      id: 'q7',
      type: 'tf',
      q: 'A project plan helps you see which tasks to do first and how long each will take.',
      answer: true,
      explain: 'That is the main job of a plan: order and time.',
    },
    {
      id: 'q8',
      type: 'tf',
      q: 'Feedback from users can be used to improve the next version of a prototype.',
      answer: true,
      explain: 'Prototype → feedback → improve → new prototype. This cycle repeats.',
    },
  ],
};
export default check;
