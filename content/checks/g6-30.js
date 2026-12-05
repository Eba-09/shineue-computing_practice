// Grade 6 · Lesson 30 · Test plans (1.6 Software development and testing)
const check = {
  lessonId: 'g6-30',
  questions: [
    {
      id: 'q1',
      type: 'mcq',
      q: 'What is a test plan?',
      options: [
        'A list of tests, the data to use and the expected results',
        'The code of the program',
        'A drawing of the screen',
        'A list of users',
      ],
      answer: 0,
      explain: 'A test plan says what you will test, which data you will type in and what should happen.',
    },
    {
      id: 'q2',
      type: 'mcq',
      q: 'In a test plan, what does "expected result" mean?',
      options: [
        'What the program actually did',
        'What the program should do if it works correctly',
        'How long the test took',
        'The name of the tester',
      ],
      answer: 1,
      explain: 'You write the expected result BEFORE testing. Then you compare it with the actual result.',
    },
    {
      id: 'q3',
      type: 'match',
      q: 'A program accepts ages from 1 to 100. Match each kind of test data to an example.',
      pairs: [
        ['Normal data', '45'],
        ['Extreme data', '100'],
        ['Invalid data', '"abc"'],
      ],
      explain: 'Normal = a usual valid value. Extreme = valid, but at the very edge of the range. Invalid = should be rejected.',
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'A program accepts marks from 0 to 100. Which is extreme data?',
      options: ['50', '100', '150', '-5'],
      answer: 1,
      explain: '100 is still allowed, but it is the largest allowed value — the edge of the range.',
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'The same program (marks 0 to 100). Which is invalid data?',
      options: ['0', '75', '100', '150'],
      answer: 3,
      explain: '150 is outside 0–100, so the program should reject it.',
    },
    {
      id: 'q6',
      type: 'text',
      kind: 'word',
      q: 'A program accepts ages from 11 to 16. Type ONE value that is extreme data.',
      accept: ['11', '16'],
      show: '11 or 16',
      explain: 'Extreme data is the smallest or largest valid value: 11 or 16.',
    },
    {
      id: 'q7',
      type: 'tf',
      q: 'If the actual result is the same as the expected result, the test has passed.',
      answer: true,
      explain: 'Same result = pass. Different result = the program needs fixing.',
    },
    {
      id: 'q8',
      type: 'tf',
      q: 'You only need to test a program with normal data.',
      answer: false,
      explain: 'Most bugs hide at the edges and with wrong input. Test normal, extreme AND invalid data.',
    },
  ],
};
export default check;
