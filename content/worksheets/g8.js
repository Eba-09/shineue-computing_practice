// Grade 8 (Stage 9) worksheets. Two per term: A and B cover the same topics with different questions.
// Question types: mcq, tf, text, match (as in the Quick check), blanks, table (trace table), open (notebook).
// t = topic name, shown as a filter on the worksheet page.
const P = 'Pseudocode';
const SEL = 'Selection';
const LOOP = 'Loops';
const SUB = 'Sub-routines';

export default [
  /* ---------------- Term 1 ---------------- */
  {
    id: 'g8-t1-a',
    grade: 8,
    term: 1,
    variant: 'A',
    title: 'Pseudocode, selection and loops',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: P, type: 'mcq', q: 'Which pseudocode keyword reads a value typed by the user?', options: ['OUTPUT', 'INPUT', 'STORE', 'PRINT'], answer: 1, explain: 'INPUT takes data from the user. OUTPUT shows data on the screen.' },
          { id: 'q2', t: P, type: 'mcq', q: 'What does Total ← Total + Number do?', options: ['Checks if Total equals Number', 'Outputs Total and Number', 'Adds Number to Total and stores the result in Total', 'Sets Total to Number'], answer: 2, explain: '← assigns. The right side is worked out first (Total + Number), then stored in Total.' },
          { id: 'q3', t: P, type: 'match', q: 'Match each keyword or symbol to its meaning.', pairs: [['←', 'Assigns a value to a variable'], ['ELSEIF', 'Tests another condition if the first is false'], ['AND', 'True only when both conditions are true'], ['NEXT', 'Ends the body of a FOR loop']], explain: 'These four appear in almost every Stage 9 algorithm.' },
          { id: 'q4', t: LOOP, type: 'tf', q: 'A count-controlled loop repeats a fixed number of times.', answer: true, explain: 'FOR Count ← 1 TO 5 always runs exactly 5 times.' },
          { id: 'q5', t: SEL, type: 'tf', q: 'IF Age > 12 AND Age < 16 is TRUE when Age is 16.', answer: false, explain: '16 < 16 is FALSE, so the whole AND condition is FALSE.' },
        ],
      },
      {
        title: 'Section 2 · Tracing',
        questions: [
          {
            id: 'q6', t: LOOP, type: 'blanks',
            q: 'Complete the algorithm. It adds up 5 numbers typed by the user and outputs the total.',
            code: 'Total ← 0\nFOR Count ← 1 TO ____ (a)\n    INPUT Number\n    Total ← ____ (b)\n____ Count (c)\nOUTPUT ____ (d)',
            blanks: [{ label: '(a)', a: '5' }, { label: '(b)', a: ['Total + Number', 'Number + Total'], kind: 'pseudo', wide: true }, { label: '(c)', a: 'NEXT', kind: 'pseudo' }, { label: '(d)', a: 'Total' }],
            explain: 'The loop runs 5 times. Each time the new number is added to Total. NEXT Count closes the loop.',
          },
          {
            id: 'q7', t: LOOP, type: 'table',
            q: 'Complete the trace table.',
            code: 'Total ← 0\nFOR Count ← 1 TO 3\n    Total ← Total + Count * 10\nNEXT Count\nOUTPUT Total',
            cols: ['Count', 'Total', 'OUTPUT'],
            rows: [['', '0', ''], ['1', { a: '10' }, ''], ['2', { a: '30' }, ''], ['3', { a: '60' }, ''], ['', '', { a: '60' }]],
            explain: '0 + 10 = 10, 10 + 20 = 30, 30 + 30 = 60. The output happens once, after the loop.',
          },
          {
            id: 'q8', t: SEL, type: 'text', kind: 'output',
            q: 'What is output?',
            code: 'Mark ← 64\nIF Mark >= 70 THEN\n    OUTPUT "Merit"\nELSEIF Mark >= 50 THEN\n    OUTPUT "Pass"\nELSE\n    OUTPUT "Fail"\nENDIF',
            accept: ['Pass'],
            explain: '64 >= 70 is FALSE, so ELSEIF is tested: 64 >= 50 is TRUE. Output: Pass.',
          },
        ],
      },
      {
        title: 'Section 3 · Write and debug',
        questions: [
          {
            id: 'q9', t: LOOP, type: 'open', marks: 3, lang: 'pseudocode',
            q: 'Write pseudocode with a FOR loop that outputs 2, 4, 6, 8 and 10.',
            model: 'FOR Count ← 1 TO 5\n    OUTPUT Count * 2\nNEXT Count',
            points: ['A FOR loop that runs 5 times (FOR Count ← 2 TO 10 STEP 2 is also correct)', 'OUTPUT inside the loop gives the even number', 'The loop is closed with NEXT Count'],
          },
          {
            id: 'q10', t: LOOP, type: 'blanks',
            q: 'This algorithm should output the average of 4 numbers. It has two logic errors. Write the line number of each error and the corrected line.',
            code: '1  Total ← 1\n2  FOR i ← 1 TO 4\n3      INPUT Num\n4      Total ← Total + Num\n5  NEXT i\n6  Average ← Total / 3\n7  OUTPUT Average',
            blanks: [{ label: 'Error 1 · line', a: '1' }, { label: 'Corrected', a: 'Total ← 0', kind: 'pseudo', wide: true }, { label: 'Error 2 · line', a: '6' }, { label: 'Corrected', a: 'Average ← Total / 4', kind: 'pseudo', wide: true }],
            explain: 'A total must start at 0. There are 4 numbers, so divide by 4. Test: 10, 20, 30, 40 should give 25.',
          },
        ],
      },
    ],
  },
  {
    id: 'g8-t1-b',
    grade: 8,
    term: 1,
    variant: 'B',
    title: 'Pseudocode, selection and loops',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: P, type: 'mcq', q: 'In a flowchart, which shape is used for a decision such as IS Count > 10?', options: ['Rectangle', 'Parallelogram', 'Diamond', 'Oval'], answer: 2, explain: 'A diamond has two exits: True and False.' },
          { id: 'q2', t: LOOP, type: 'mcq', q: 'FOR Counter ← 5 TO 15 STEP 5. How many times does the loop run?', options: ['2', '3', '10', '11'], answer: 1, explain: 'Counter takes the values 5, 10 and 15: three times.' },
          { id: 'q3', t: SEL, type: 'blanks', q: 'X = 8. Write TRUE or FALSE for each condition.', blanks: [{ label: 'X > 5 AND X < 10', a: 'TRUE' }, { label: 'X < 5 OR X > 10', a: 'FALSE' }, { label: 'NOT (X = 8)', a: 'FALSE' }, { label: 'X >= 8', a: 'TRUE' }], explain: 'AND needs both parts true. OR needs at least one. NOT flips the result. >= includes the value itself.' },
          { id: 'q4', t: SUB, type: 'tf', q: 'A sub-routine can be called more than once in the same algorithm.', answer: true, explain: 'That is the point of a sub-routine: write it once, call it many times.' },
          { id: 'q5', t: P, type: 'tf', q: 'A logic error stops the program from running at all.', answer: false, explain: 'A program with a logic error runs but gives the wrong result. A syntax error stops it running.' },
        ],
      },
      {
        title: 'Section 2 · Tracing',
        questions: [
          {
            id: 'q6', t: LOOP, type: 'blanks',
            q: 'Look at the loop header FOR Counter ← 3 TO 11 STEP 2 and answer.',
            blanks: [{ label: 'Counter variable', a: 'Counter' }, { label: 'Start value', a: '3' }, { label: 'End value', a: '11' }, { label: 'Step', a: '2' }, { label: 'Times it runs', a: '5' }],
            explain: 'Counter takes 3, 5, 7, 9, 11: five times.',
          },
          {
            id: 'q7', t: LOOP, type: 'table',
            q: 'Complete the trace table.',
            code: 'Product ← 1\nFOR n ← 1 TO 4\n    Product ← Product * 2\nNEXT n\nOUTPUT Product',
            cols: ['n', 'Product', 'OUTPUT'],
            rows: [['', '1', ''], ['1', { a: '2' }, ''], ['2', { a: '4' }, ''], ['3', { a: '8' }, ''], ['4', { a: '16' }, ''], ['', '', { a: '16' }]],
            explain: 'Product doubles each time: 2, 4, 8, 16. Starting at 1 (not 0) matters for multiplying.',
          },
          {
            id: 'q8', t: SEL, type: 'text', kind: 'output',
            q: 'What is output when Temp is 30?',
            code: 'INPUT Temp\nIF Temp > 30 THEN\n    OUTPUT "Hot"\nELSEIF Temp > 20 THEN\n    OUTPUT "Warm"\nELSE\n    OUTPUT "Cold"\nENDIF',
            accept: ['Warm'],
            explain: '30 > 30 is FALSE. 30 > 20 is TRUE, so the output is Warm.',
          },
        ],
      },
      {
        title: 'Section 3 · Write and debug',
        questions: [
          {
            id: 'q9', t: SEL, type: 'open', marks: 3, lang: 'pseudocode',
            q: 'Write pseudocode that inputs a score. If the score is 50 or more, output "Pass", otherwise output "Fail".',
            model: 'INPUT Score\nIF Score >= 50 THEN\n    OUTPUT "Pass"\nELSE\n    OUTPUT "Fail"\nENDIF',
            points: ['INPUT Score', 'Condition Score >= 50 (Score > 50 is wrong: 50 would fail)', 'Both outputs and ENDIF'],
          },
          {
            id: 'q10', t: SUB, type: 'open', marks: 3, lang: 'pseudocode',
            q: 'Write a procedure called Stars that outputs "*" 6 times. Then show how to call it.',
            model: 'PROCEDURE Stars()\n    FOR i ← 1 TO 6\n        OUTPUT "*"\n    NEXT i\nENDPROCEDURE\n\nCALL Stars()',
            points: ['PROCEDURE … ENDPROCEDURE with the name Stars', 'A FOR loop that outputs "*" 6 times', 'CALL Stars() outside the procedure'],
          },
        ],
      },
    ],
  },

  /* ---------------- Term 2 ---------------- */
  {
    id: 'g8-t2-a',
    grade: 8,
    term: 2,
    variant: 'A',
    title: 'Python loops, data types and strings',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: 'range()', type: 'mcq', q: 'Which numbers does range(4) give?', options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '4'], answer: 1, explain: 'range(n) starts at 0 and stops before n.' },
          { id: 'q2', t: 'Data types', type: 'match', q: 'Match each value to its data type.', pairs: [['17', 'int'], ['3.5', 'float'], ['"17"', 'str'], ['True', 'bool']], explain: 'Quotes make a string, even if it looks like a number.' },
          { id: 'q3', t: 'Strings', type: 'tf', q: 'In Python the first character of a string has index 1.', answer: false, explain: 'Indexes start at 0.' },
          { id: 'q4', t: 'Pseudocode to Python', type: 'mcq', q: 'Which Python line matches the pseudocode  OUTPUT "Hi " & Name ?', options: ['print("Hi " & Name)', 'print("Hi " + Name)', 'output("Hi " + Name)', 'print("Hi ", & Name)'], answer: 1, explain: '& joins strings in pseudocode. In Python it is +.' },
        ],
      },
      {
        title: 'Section 2 · Tracing',
        questions: [
          { id: 'q5', t: 'range()', type: 'text', kind: 'output', q: 'What is output? Write each value on the same line, separated by spaces.', code: 'for i in range(2, 6):\n    print(i, end=" ")', accept: ['2 3 4 5'], explain: 'range(2, 6) gives 2, 3, 4, 5. It stops before 6.' },
          { id: 'q6', t: 'Strings', type: 'blanks', q: 'word = "Laptop". Write the value of each expression.', code: 'word = "Laptop"', blanks: [{ label: 'word[0]', a: 'L', kind: 'output' }, { label: 'word[2]', a: 'p', kind: 'output' }, { label: 'word[-1]', a: 'p', kind: 'output' }, { label: 'len(word)', a: '6' }, { label: 'word.upper()', a: 'LAPTOP', kind: 'output' }], explain: 'L=0, a=1, p=2, t=3, o=4, p=5. -1 is the last character. upper() gives capitals.' },
          {
            id: 'q7', t: 'Loops in Python', type: 'table',
            q: 'Complete the trace table.',
            code: 'total = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)',
            cols: ['n', 'total', 'output'],
            rows: [['', '0', ''], ['1', { a: '1' }, ''], ['2', { a: '3' }, ''], ['3', { a: '6' }, ''], ['4', { a: '10' }, ''], ['', '', { a: '10' }]],
            explain: 'range(1, 5) gives 1, 2, 3, 4. Total: 1, 3, 6, 10.',
          },
        ],
      },
      {
        title: 'Section 3 · Write and debug',
        questions: [
          { id: 'q8', t: 'Data types', type: 'blanks', q: 'This program crashes when the user types 15. Complete the fixed line.', code: 'age = input("Age: ")\nprint(age + 1)', blanks: [{ label: 'age = ', a: ['int(input("Age: "))', 'age = int(input("Age: "))', 'int(input())', 'age = int(input())'], kind: 'code', wide: true }], explain: 'input() always gives a string. "15" + 1 is a TypeError. int() turns it into a number first.' },
          { id: 'q9', t: 'Loops in Python', type: 'open', marks: 3, lang: 'python', q: 'Write a Python program that asks for a name and prints it 3 times in capital letters.', model: 'name = input("Name: ")\nfor i in range(3):\n    print(name.upper())', points: ['input() stored in a variable', 'for i in range(3)', 'print(name.upper()) inside the loop'] },
        ],
      },
    ],
  },
  {
    id: 'g8-t2-b',
    grade: 8,
    term: 2,
    variant: 'B',
    title: 'Python loops, data types and strings',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: 'range()', type: 'mcq', q: 'Which loop prints 1, 2, 3, 4, 5?', options: ['for i in range(5):', 'for i in range(1, 5):', 'for i in range(1, 6):', 'for i in range(0, 5):'], answer: 2, explain: 'The end value is not included, so it has to be 6.' },
          { id: 'q2', t: 'Strings', type: 'match', q: 'Match each function to what it gives for "Hello".', pairs: [['len("Hello")', '5'], ['"Hello".upper()', 'HELLO'], ['"Hello".lower()', 'hello'], ['"Hello"[1]', 'e']], explain: 'len counts characters. Index 1 is the second character.' },
          { id: 'q3', t: 'Data types', type: 'tf', q: 'int("7") + 3 gives 10.', answer: true, explain: 'int("7") turns the string into the number 7.' },
          { id: 'q4', t: 'Pseudocode to Python', type: 'mcq', q: 'Which Python line matches  FOR Count ← 1 TO 10 ?', options: ['for Count in range(10):', 'for Count in range(1, 10):', 'for Count in range(1, 11):', 'for Count = 1 to 10:'], answer: 2, explain: 'Pseudocode includes 10. Python stops before the end, so use 11.' },
        ],
      },
      {
        title: 'Section 2 · Tracing',
        questions: [
          { id: 'q5', t: 'Loops in Python', type: 'text', kind: 'output', q: 'What is output? Write the values on one line, separated by spaces.', code: 'for i in range(3):\n    print(i * 5, end=" ")', accept: ['0 5 10'], explain: 'i is 0, 1, 2, so i * 5 is 0, 5, 10.' },
          { id: 'q6', t: 'Strings', type: 'blanks', q: 'city = "Darkhan". Write the value of each expression.', code: 'city = "Darkhan"', blanks: [{ label: 'city[0]', a: 'D', kind: 'output' }, { label: 'city[4]', a: 'h', kind: 'output' }, { label: 'city[-2]', a: 'a', kind: 'output' }, { label: 'len(city)', a: '7' }, { label: 'city.lower()', a: 'darkhan', kind: 'output' }], explain: 'D=0, a=1, r=2, k=3, h=4, a=5, n=6. -2 is the second from the end.' },
          {
            id: 'q7', t: 'Loops in Python', type: 'table',
            q: 'Complete the trace table.',
            code: 'word = "cat"\ncount = 0\nfor i in range(len(word)):\n    count = count + 2\nprint(count)',
            cols: ['i', 'count', 'output'],
            rows: [['', '0', ''], ['0', { a: '2' }, ''], ['1', { a: '4' }, ''], ['2', { a: '6' }, ''], ['', '', { a: '6' }]],
            explain: 'len("cat") is 3, so i is 0, 1, 2. count goes up by 2 each time.',
          },
        ],
      },
      {
        title: 'Section 3 · Write and debug',
        questions: [
          { id: 'q8', t: 'Selection in Python', type: 'blanks', q: 'This program has two errors. Write the corrected line 2, and how many spaces line 3 must start with.', code: '1  n = int(input("Number: "))\n2  if n > 10\n3  print("Big")', blanks: [{ label: 'Line 2', a: 'if n > 10:', kind: 'code', wide: true }, { label: 'Spaces before print', a: '4' }], explain: 'An if line ends with a colon. The line inside it must be indented, normally by 4 spaces.' },
          { id: 'q9', t: 'Strings', type: 'open', marks: 3, lang: 'python', q: 'Write a Python program that asks for a word and prints its first letter and its length.', model: 'word = input("Word: ")\nprint(word[0])\nprint(len(word))', points: ['input() stored in a variable', 'word[0] for the first letter', 'len(word) for the length'] },
        ],
      },
    ],
  },

  /* ---------------- Term 3 ---------------- */
  {
    id: 'g8-t3-a',
    grade: 8,
    term: 3,
    variant: 'A',
    title: 'Arrays, testing, spreadsheets and databases',
    sections: [
      {
        title: 'Section 1 · Programming',
        questions: [
          { id: 'q1', t: 'Arrays', type: 'text', kind: 'output', q: 'What is output?', code: 'marks = [12, 7, 19, 4]\nprint(marks[2])', accept: ['19'], explain: 'Index 0 is 12, index 1 is 7, index 2 is 19.' },
          { id: 'q2', t: 'Arrays', type: 'mcq', q: 'Which line adds 25 to the end of the list scores?', options: ['scores.add(25)', 'scores.append(25)', 'scores[4] = 25', 'append(scores, 25)'], answer: 1, explain: '.append() adds a new item at the end of a list.' },
          { id: 'q3', t: 'Searching', type: 'mcq', q: 'Binary search only works if the data is…', options: ['in a list', 'sorted', 'numbers', 'less than 100 items'], answer: 1, explain: 'Binary search halves the data each time, so the data must be in order.' },
          { id: 'q4', t: 'Testing', type: 'match', q: 'A program accepts ages from 11 to 16. Match each test value to its type of test data.', pairs: [['13', 'Normal'], ['16', 'Extreme'], ['20', 'Invalid'], ['"ten"', 'Invalid, wrong type']], explain: 'Extreme data is on the edge of the valid range. Invalid data should be rejected.' },
          {
            id: 'q5', t: 'Trace tables', type: 'table',
            q: 'Complete the trace table.',
            code: 'nums = [3, 8, 5]\nbiggest = 0\nfor n in nums:\n    if n > biggest:\n        biggest = n\nprint(biggest)',
            cols: ['n', 'biggest', 'output'],
            rows: [['', '0', ''], ['3', { a: '3' }, ''], ['8', { a: '8' }, ''], ['5', { a: '8' }, ''], ['', '', { a: '8' }]],
            explain: '5 > 8 is false, so biggest stays 8.',
          },
          { id: 'q6', t: 'Errors', type: 'mcq', q: 'print(marks[10]) when marks has 4 items. What kind of error is this?', options: ['Syntax error', 'Logic error', 'Runtime error', 'No error'], answer: 2, explain: 'The code is written correctly but crashes while running (IndexError). That is a runtime error.' },
        ],
      },
      {
        title: 'Section 2 · Managing data',
        questions: [
          { id: 'q7', t: 'Spreadsheets', type: 'blanks', q: 'B2 holds a mark. Complete the formula so C2 shows "Pass" for 50 or more and "Fail" otherwise.', code: '=IF(____ (a), ____ (b), ____ (c))', blanks: [{ label: '(a)', a: 'B2>=50', kind: 'pseudo' }, { label: '(b)', a: '"Pass"', kind: 'pseudo' }, { label: '(c)', a: '"Fail"', kind: 'pseudo' }], explain: '=IF(test, value if true, value if false). Text in a formula needs quotation marks.' },
          { id: 'q8', t: 'Spreadsheets', type: 'match', q: 'Match each function to what it does for the range A1:A10.', pairs: [['=MIN(A1:A10)', 'Smallest value'], ['=MAX(A1:A10)', 'Largest value'], ['=COUNT(A1:A10)', 'How many cells hold numbers'], ['=AVERAGE(A1:A10)', 'Mean of the values']], explain: 'COUNT counts cells with numbers, not their total.' },
          { id: 'q9', t: 'Databases', type: 'mcq', q: 'In a relational database, a field in one table that links to the primary key of another table is a…', options: ['primary key', 'foreign key', 'record', 'query'], answer: 1, explain: 'The foreign key makes the link between the two tables.' },
          { id: 'q10', t: 'Databases', type: 'open', marks: 2, q: 'Write a search with two criteria that finds students in class 8C who scored more than 80.', model: 'Class = "8C" AND Score > 80', points: ['Both criteria: Class = "8C" and Score > 80', 'Joined with AND (OR would find too many)'] },
        ],
      },
    ],
  },
  {
    id: 'g8-t3-b',
    grade: 8,
    term: 3,
    variant: 'B',
    title: 'Arrays, testing, spreadsheets and databases',
    sections: [
      {
        title: 'Section 1 · Programming',
        questions: [
          { id: 'q1', t: 'Arrays', type: 'text', kind: 'output', q: 'What is output?', code: 'colours = ["red", "blue", "green"]\nprint(len(colours))', accept: ['3'], explain: 'len() of a list is the number of items.' },
          { id: 'q2', t: 'Arrays', type: 'text', kind: 'output', q: 'What is output?', code: 'pets = ["cat", "dog"]\npets.append("fish")\nprint(pets[-1])', accept: ['fish'], explain: 'append adds "fish" at the end. Index -1 is the last item.' },
          { id: 'q3', t: 'Searching', type: 'mcq', q: 'A sorted list has 64 items. What is the most comparisons a binary search needs?', options: ['6 or 7', '32', '64', '1'], answer: 0, explain: '64 → 32 → 16 → 8 → 4 → 2 → 1: about 6 halvings, plus the last check. A linear search could need 64.' },
          { id: 'q4', t: 'Testing', type: 'tf', q: 'A test plan lists the test data, the expected result and the actual result.', answer: true, explain: 'Comparing expected and actual results shows whether the program works.' },
          {
            id: 'q5', t: 'Trace tables', type: 'table',
            q: 'Complete the trace table.',
            code: 'scores = [4, 9, 2, 6]\ncount = 0\nfor s in scores:\n    if s > 5:\n        count = count + 1\nprint(count)',
            cols: ['s', 'count', 'output'],
            rows: [['', '0', ''], ['4', { a: '0' }, ''], ['9', { a: '1' }, ''], ['2', { a: '1' }, ''], ['6', { a: '2' }, ''], ['', '', { a: '2' }]],
            explain: 'Only 9 and 6 are greater than 5.',
          },
          { id: 'q6', t: 'Iterative development', type: 'mcq', q: 'What is iterative development?', options: ['Writing the whole program at once, then testing', 'Building, testing and improving a program in small cycles', 'Copying a program from the internet', 'Writing a program with many loops'], answer: 1, explain: 'Each cycle adds or fixes something, then it is tested again.' },
        ],
      },
      {
        title: 'Section 2 · Managing data',
        questions: [
          { id: 'q7', t: 'Spreadsheets', type: 'blanks', q: 'Prices are in B2:B20. Write the formula for each.', blanks: [{ label: 'Cheapest price', a: ['=MIN(B2:B20)', 'MIN(B2:B20)'], kind: 'pseudo', wide: true }, { label: 'How many prices', a: ['=COUNT(B2:B20)', 'COUNT(B2:B20)'], kind: 'pseudo', wide: true }, { label: '"Expensive" if B2 > 100, else "OK"', a: ['=IF(B2>100,"Expensive","OK")', 'IF(B2>100,"Expensive","OK")'], kind: 'pseudo', wide: true }], explain: 'Ranges are written first cell:last cell.' },
          { id: 'q8', t: 'Spreadsheets', type: 'tf', q: 'A spreadsheet model can be used to ask "what if" questions by changing input values.', answer: true, explain: 'Change an input and the formulas show the new result.' },
          { id: 'q9', t: 'Databases', type: 'match', q: 'Match each word to its meaning.', pairs: [['Primary key', 'Field that is unique for every record'], ['Foreign key', 'Field that links to another table'], ['Record', 'All the data about one item'], ['Big Data', 'Data too large for normal tools to process']], explain: 'Relational databases use keys to link tables.' },
          { id: 'q10', t: 'Databases', type: 'open', marks: 2, q: 'Write a search that finds books that are by "Rowling" OR cost less than 10000.', model: 'Author = "Rowling" OR Price < 10000', points: ['Both criteria', 'Joined with OR'] },
        ],
      },
    ],
  },

  /* ---------------- Term 4 ---------------- */
  {
    id: 'g8-t4-a',
    grade: 8,
    term: 4,
    variant: 'A',
    title: 'Networks and computer systems',
    sections: [
      {
        title: 'Section 1 · Networks',
        questions: [
          { id: 'q1', t: 'Topologies', type: 'match', q: 'Match each topology to its description.', pairs: [['Star', 'Every device connects to a central switch'], ['Bus', 'Every device connects to one main cable'], ['Ring', 'Each device connects to two others in a loop']], explain: 'In a star, one broken cable only affects one device.' },
          { id: 'q2', t: 'Topologies', type: 'mcq', q: 'Which topology is easiest to scale up by adding more devices?', options: ['Bus', 'Ring', 'Star', 'None of them'], answer: 2, explain: 'Plug a new device into the switch. The others do not change.' },
          { id: 'q3', t: 'Protocols', type: 'mcq', q: 'Which protocol sends web pages securely?', options: ['HTTP', 'HTTPS', 'FTP', 'TCP'], answer: 1, explain: 'HTTPS encrypts the data between the browser and the web server.' },
          { id: 'q4', t: 'Parity', type: 'blanks', q: 'Even parity is used. Write the parity bit that makes each byte correct (the parity bit is added to the 7 data bits).', blanks: [{ label: '1011001', a: '0' }, { label: '1110000', a: '1' }, { label: '0000000', a: '0' }], explain: 'Count the 1s. Even parity: the total number of 1s, parity bit included, must be even. 1011001 has 4 ones → 0. 1110000 has 3 ones → 1.' },
        ],
      },
      {
        title: 'Section 2 · Computer systems',
        questions: [
          { id: 'q5', t: 'Translators', type: 'match', q: 'Match each word to its description.', pairs: [['Compiler', 'Translates the whole program before it runs'], ['Interpreter', 'Translates and runs one line at a time'], ['Utility program', 'Helps maintain the computer, e.g. defragmenter'], ['Operating system', 'Manages memory, files and devices']], explain: 'Python normally uses an interpreter: it stops at the first line with an error.' },
          { id: 'q6', t: 'Storage units', type: 'blanks', q: 'Complete the conversions.', blanks: [{ label: '1 byte = … bits', a: '8' }, { label: '1 KB = … bytes', a: '1024' }, { label: '2 MB = … KB', a: '2048' }], explain: 'Bytes: × 8 for bits. Each step up (KB, MB, GB) is × 1024.' },
          { id: 'q7', t: 'Sound', type: 'mcq', q: 'Increasing the sample rate of a sound recording…', options: ['makes the file smaller', 'gives better quality and a larger file', 'changes the volume', 'removes background noise'], answer: 1, explain: 'More samples per second → closer to the real sound, but more data.' },
          {
            id: 'q8', t: 'Logic circuits', type: 'table',
            q: 'Complete the truth table for Q = (A AND B) OR NOT C.',
            cols: ['A', 'B', 'C', 'Q'],
            rows: [['0', '0', '0', { a: '1' }], ['0', '0', '1', { a: '0' }], ['1', '1', '0', { a: '1' }], ['1', '1', '1', { a: '1' }], ['1', '0', '1', { a: '0' }]],
            explain: 'NOT C is 1 when C is 0. A AND B is 1 only when both are 1. OR gives 1 if either side is 1.',
          },
          { id: 'q9', t: 'Fetch-decode-execute', type: 'open', marks: 3, q: 'Describe the three stages of the fetch-decode-execute cycle.', model: 'Fetch: the next instruction is copied from memory (RAM) to the processor.\nDecode: the processor works out what the instruction means.\nExecute: the processor carries out the instruction.', points: ['Fetch: instruction taken from memory', 'Decode: CPU works out what it means', 'Execute: CPU carries it out'] },
          { id: 'q10', t: 'AI and Industry 4.0', type: 'open', marks: 2, q: 'Give one benefit and one risk of Industry 4.0 (smart factories).', model: 'Benefit: machines can work 24 hours a day with fewer mistakes.\nRisk: some workers lose their jobs, or the factory stops if the system is hacked.', points: ['One clear benefit', 'One clear risk'] },
        ],
      },
    ],
  },
  {
    id: 'g8-t4-b',
    grade: 8,
    term: 4,
    variant: 'B',
    title: 'Networks and computer systems',
    sections: [
      {
        title: 'Section 1 · Networks',
        questions: [
          { id: 'q1', t: 'Topologies', type: 'mcq', q: 'In a bus topology, what happens if the main cable breaks?', options: ['Only one device stops', 'The whole network stops', 'Nothing happens', 'The network becomes faster'], answer: 1, explain: 'All devices share the one cable.' },
          { id: 'q2', t: 'Protocols', type: 'match', q: 'Match each protocol to its job.', pairs: [['TCP/IP', 'Splits data into packets and sends them to the right address'], ['HTTP', 'Sends web pages'], ['HTTPS', 'Sends web pages with encryption']], explain: 'Protocols are rules that devices agree on.' },
          { id: 'q3', t: 'Network security', type: 'tf', q: 'A firewall checks data coming in and going out and can block it.', answer: true, explain: 'It follows rules to allow or block traffic.' },
          { id: 'q4', t: 'Parity', type: 'blanks', q: 'Odd parity is used. Is each byte received correctly? Write "yes" or "no".', blanks: [{ label: '10110000', a: 'yes' }, { label: '11000011', a: 'no' }, { label: '00000001', a: 'yes' }], explain: 'Odd parity: the number of 1s must be odd. 10110000 has 3 → yes. 11000011 has 4 → no, the byte changed on the way. 00000001 has 1 → yes.' },
        ],
      },
      {
        title: 'Section 2 · Computer systems',
        questions: [
          { id: 'q5', t: 'Operating systems', type: 'mcq', q: 'Which of these is a job of the operating system?', options: ['Editing photos', 'Managing memory and files', 'Writing documents', 'Browsing the web'], answer: 1, explain: 'The others are application software.' },
          { id: 'q6', t: 'Translators', type: 'tf', q: 'A compiler produces a file that can run without the compiler.', answer: true, explain: 'The compiled program (e.g. an .exe) runs on its own.' },
          { id: 'q7', t: 'Storage units', type: 'blanks', q: 'Complete the conversions.', blanks: [{ label: '4 bytes = … bits', a: '32' }, { label: '1 GB = … MB', a: '1024' }, { label: '3072 KB = … MB', a: '3' }], explain: '× 8 for bits; × 1024 or ÷ 1024 between units.' },
          {
            id: 'q8', t: 'Logic circuits', type: 'table',
            q: 'Complete the truth table for Q = A AND (B OR C).',
            cols: ['A', 'B', 'C', 'Q'],
            rows: [['0', '1', '1', { a: '0' }], ['1', '0', '0', { a: '0' }], ['1', '0', '1', { a: '1' }], ['1', '1', '0', { a: '1' }], ['1', '1', '1', { a: '1' }]],
            explain: 'A must be 1, and at least one of B or C must be 1.',
          },
          { id: 'q9', t: 'Sound', type: 'open', marks: 2, q: 'Explain what a sample is when sound is digitised.', model: 'A sample is a measurement of the sound wave taken at a moment in time. The value is stored as a binary number. Many samples are taken every second (the sample rate).', points: ['A measurement of the sound wave at one moment', 'Stored as a binary number / taken many times per second'] },
          { id: 'q10', t: 'AI and Industry 4.0', type: 'open', marks: 2, q: 'Give two examples of machine learning that people use every day.', model: 'Video or music recommendations; spam filters; face unlock on a phone; voice assistants.', points: ['First correct example', 'Second correct example'] },
        ],
      },
    ],
  },
];
