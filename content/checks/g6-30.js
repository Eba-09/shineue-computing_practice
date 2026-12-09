// Grade 6 · Lesson 30 · Test Plans and Debugging (1.6 Software development and testing · 7P.08 · 7P.10)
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
      id: 'q3',
      type: 'mcq',
      q: 'A program accepts marks from 0 to 100. Which is extreme data?',
      options: ['50', '100', '150', '-5'],
      answer: 1,
      explain: '100 is still allowed, but it is the largest allowed value — the edge of the range.',
    },
    {
      id: 'q4',
      type: 'tf',
      q: 'You only need to test a program with normal data.',
      answer: false,
      explain: 'Most bugs hide at the edges and with wrong input. Test normal, extreme AND invalid data.',
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'What is debugging?',
      options: ['Writing a new program', 'Finding and fixing errors in a program', 'Deleting a program', 'Making a program run faster'],
      answer: 1,
      explain: 'A "bug" is an error. Debugging means finding and fixing it.',
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'What kind of error is in this line?',
      code: 'print("Hello"',
      options: ['Syntax error', 'Logic error', 'No error'],
      answer: 0,
      explain: 'The closing bracket ) is missing. Python cannot run code that breaks its rules.',
    },
    {
      id: 'q7',
      type: 'mcq',
      q: 'This code should calculate the area of a rectangle. What kind of error does it have?',
      code: 'length = 5\nwidth = 3\narea = length + width\nprint(area)',
      options: ['Syntax error', 'Logic error', 'No error'],
      answer: 1,
      explain: 'It runs and prints 8, but area should be length * width = 15. Wrong result = logic error.',
    },
    {
      id: 'q8',
      type: 'tf',
      q: 'If the actual result is different from the expected result, the program needs debugging.',
      answer: true,
      explain: 'A test fails when actual ≠ expected. Then you find the bug, fix it and test again.',
    },
  ],
};
export default check;
