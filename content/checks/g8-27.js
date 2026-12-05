// Grade 8 · Lesson 27 · Data types: integer, real, Boolean, character (Learner's Book 9, p. 89–91)
// Question types: mcq (answer = option index), tf (answer = true/false),
// text (accept = list; kind: 'output' exact output, 'word' any case, 'code' one line of code), match (pairs).
const check = {
  lessonId: 'g8-27',
  questions: [
    {
      id: 'q1',
      type: 'match',
      q: 'Match each value to its data type.',
      pairs: [
        ['42', 'Integer'],
        ['3.75', 'Real'],
        ['True', 'Boolean'],
        ["'A'", 'Character'],
      ],
      explain: 'Integer = whole number. Real = number with a decimal part. Boolean = True or False. Character = one letter, digit or symbol.',
    },
    {
      id: 'q2',
      type: 'mcq',
      q: 'Which data type is best for a person’s height in metres, e.g. 1.65?',
      options: ['Integer', 'Real', 'Boolean', 'Character'],
      answer: 1,
      explain: '1.65 has a decimal part, so it needs a real number (float in Python).',
    },
    {
      id: 'q3',
      type: 'mcq',
      q: 'Which data type is best for storing whether a light is on or off?',
      options: ['Integer', 'Real', 'Boolean', 'String'],
      answer: 2,
      explain: 'Only two possible values (on / off) → Boolean (True / False).',
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'Which data type is best for the number of students in a class?',
      options: ['Integer', 'Real', 'Boolean', 'Character'],
      answer: 0,
      explain: 'You cannot have 24.5 students. A count is always a whole number → integer.',
    },
    {
      id: 'q5',
      type: 'tf',
      q: 'A character is a single letter, digit or symbol.',
      answer: true,
      explain: "Yes. 'A', '7' and '?' are all characters. Several characters together make a string.",
    },
    {
      id: 'q6',
      type: 'mcq',
      q: 'What does Python print?',
      code: 'print(type(7.0))',
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
      answer: 1,
      explain: '7.0 has a decimal point, so Python stores it as a float (a real number), even though it equals 7.',
    },
    {
      id: 'q7',
      type: 'text',
      kind: 'output',
      q: 'What is the output?',
      code: 'print(int(7.9))',
      accept: ['7'],
      explain: 'int() cuts off the decimal part. It does not round, so 7.9 becomes 7.',
    },
    {
      id: 'q8',
      type: 'text',
      kind: 'output',
      q: 'What is the output?',
      code: 'print(10 / 4)',
      accept: ['2.5'],
      explain: 'In Python, / always gives a real number (float): 10 / 4 = 2.5.',
    },
  ],
};
export default check;
