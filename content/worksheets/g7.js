// Grade 7 (Stage 8) worksheets. Two per term: A and B cover the same topics with different questions.
// Stage 8 Python here has no loops (not taught this year): selection, data types, sub-routines only.
export default [
  /* ---------------- Term 1 ---------------- */
  {
    id: 'g7-t1-a',
    grade: 7,
    term: 1,
    variant: 'A',
    title: 'Pseudocode, selection, searching and data types',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: 'Pseudocode', type: 'mcq', q: 'Which pseudocode line stores the number 10 in a variable called Score?', options: ['OUTPUT Score 10', 'Score ← 10', '10 → Score', 'INPUT 10'], answer: 1, explain: '← assigns: the value on the right goes into the variable on the left.' },
          { id: 'q2', t: 'Data types', type: 'match', q: 'Match each value to its data type.', pairs: [['42', 'Integer'], ['3.75', 'Real'], ['"Hello"', 'String'], ['TRUE', 'Boolean']], explain: 'Real numbers have a decimal point. Boolean is only TRUE or FALSE.' },
          { id: 'q3', t: 'AND, OR, NOT', type: 'blanks', q: 'A = TRUE and B = FALSE. Write TRUE or FALSE for each.', blanks: [{ label: 'A AND B', a: 'FALSE' }, { label: 'A OR B', a: 'TRUE' }, { label: 'NOT B', a: 'TRUE' }], explain: 'AND needs both true. OR needs one true. NOT flips the value.' },
          { id: 'q4', t: 'Linear search', type: 'mcq', q: 'A linear search looks for 7 in the list 3, 9, 7, 2. How many items does it check?', options: ['1', '2', '3', '4'], answer: 2, explain: 'It checks one item at a time from the start: 3, 9, then 7 is found.' },
        ],
      },
      {
        title: 'Section 2 · Reading code',
        questions: [
          { id: 'q5', t: 'Selection', type: 'text', kind: 'output', q: 'What is output when Age is 13?', code: 'INPUT Age\nIF Age >= 13 THEN\n    OUTPUT "Teen"\nELSE\n    OUTPUT "Child"\nENDIF', accept: ['Teen'], explain: '13 >= 13 is TRUE, so the first branch runs.' },
          { id: 'q6', t: 'if / elif / else', type: 'text', kind: 'output', q: 'What is output?', code: 'mark = 58\nif mark >= 80:\n    print("A")\nelif mark >= 60:\n    print("B")\nelif mark >= 40:\n    print("C")\nelse:\n    print("D")', accept: ['C'], explain: '58 is not >= 80 or >= 60, but it is >= 40.' },
          { id: 'q7', t: 'Converting data', type: 'blanks', q: 'Write the output of each line.', code: 'print(5 + 3)\nprint("5" + "3")\nprint(int("5") + 3)\nprint(str(5) + "3")', blanks: [{ label: 'Line 1', a: '8' }, { label: 'Line 2', a: '53', kind: 'output' }, { label: 'Line 3', a: '8' }, { label: 'Line 4', a: '53', kind: 'output' }], explain: '+ adds numbers but joins strings. int() makes a number, str() makes a string.' },
        ],
      },
      {
        title: 'Section 3 · Write',
        questions: [
          { id: 'q8', t: 'Selection', type: 'open', marks: 3, lang: 'pseudocode', q: 'Write pseudocode that inputs a password. If it is "cat123", output "Welcome", otherwise output "Wrong password".', model: 'INPUT Password\nIF Password = "cat123" THEN\n    OUTPUT "Welcome"\nELSE\n    OUTPUT "Wrong password"\nENDIF', points: ['INPUT Password', 'IF Password = "cat123" THEN', 'Both outputs, ELSE and ENDIF'] },
          { id: 'q9', t: 'if / elif / else', type: 'open', marks: 3, lang: 'python', q: 'Write a Python program that asks for a number and prints "Positive", "Negative" or "Zero".', model: 'n = int(input("Number: "))\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")', points: ['int(input()) so the number can be compared', 'if / elif / else with correct conditions', 'Colons and indentation correct'] },
        ],
      },
    ],
  },
  {
    id: 'g7-t1-b',
    grade: 7,
    term: 1,
    variant: 'B',
    title: 'Pseudocode, selection, searching and data types',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: 'Pseudocode', type: 'match', q: 'Match each keyword to its meaning.', pairs: [['INPUT', 'Reads data from the user'], ['OUTPUT', 'Shows data on the screen'], ['←', 'Stores a value in a variable'], ['ENDIF', 'Ends an IF statement']], explain: 'These keywords are used in every Stage 8 algorithm.' },
          { id: 'q2', t: 'Data types', type: 'mcq', q: 'Which data type is best for a phone number like 99112233?', options: ['Integer', 'Real', 'String', 'Boolean'], answer: 2, explain: 'You never do maths with a phone number, and it can start with 0. Store it as a string.' },
          { id: 'q3', t: 'AND, OR, NOT', type: 'mcq', q: 'Which condition is TRUE only for ages 13 to 19?', options: ['Age >= 13 OR Age <= 19', 'Age >= 13 AND Age <= 19', 'Age > 13 AND Age < 19', 'NOT (Age = 13)'], answer: 1, explain: 'Both parts must be true, and >= / <= include 13 and 19.' },
          { id: 'q4', t: 'Linear search', type: 'tf', q: 'A linear search only works if the list is sorted.', answer: false, explain: 'Linear search checks every item in turn, so the order does not matter.' },
        ],
      },
      {
        title: 'Section 2 · Reading code',
        questions: [
          { id: 'q5', t: 'Selection', type: 'text', kind: 'output', q: 'What is output when X is 4 and Y is 9?', code: 'INPUT X\nINPUT Y\nIF X > Y THEN\n    OUTPUT X\nELSE\n    OUTPUT Y\nENDIF', accept: ['9'], explain: '4 > 9 is FALSE, so Y is output.' },
          { id: 'q6', t: 'if / elif / else', type: 'text', kind: 'output', q: 'What is output?', code: 'temp = 25\nif temp > 30:\n    print("Hot")\nelif temp > 20:\n    print("Warm")\nelse:\n    print("Cold")', accept: ['Warm'], explain: '25 > 30 is False. 25 > 20 is True.' },
          { id: 'q7', t: 'Converting data', type: 'blanks', q: 'age = input("Age: ") and the user types 12. Write the data type of each.', code: 'age = input("Age: ")', blanks: [{ label: 'age', a: ['str', 'string'] }, { label: 'int(age)', a: ['int', 'integer'] }, { label: 'float(age)', a: ['float', 'real'] }], explain: 'input() always gives a string. int() and float() convert it.' },
        ],
      },
      {
        title: 'Section 3 · Write and debug',
        questions: [
          { id: 'q8', t: 'if / elif / else', type: 'blanks', q: 'This program crashes. Write the corrected lines.', code: '1  age = input("Age: ")\n2  if age > 12\n3      print("Secondary school")', blanks: [{ label: 'Line 1', a: ['age = int(input("Age: "))', 'age=int(input("Age: "))'], kind: 'code', wide: true }, { label: 'Line 2', a: 'if age > 12:', kind: 'code', wide: true }], explain: 'input() gives a string, which cannot be compared with 12. The if line needs a colon.' },
          { id: 'q9', t: 'Selection', type: 'open', marks: 3, lang: 'pseudocode', q: 'Write pseudocode that inputs two numbers and outputs the smaller one.', model: 'INPUT A\nINPUT B\nIF A < B THEN\n    OUTPUT A\nELSE\n    OUTPUT B\nENDIF', points: ['Two INPUTs', 'Compares A < B (or A > B)', 'Outputs the smaller number in each branch'] },
        ],
      },
    ],
  },

  /* ---------------- Term 2 ---------------- */
  {
    id: 'g7-t2-a',
    grade: 7,
    term: 2,
    variant: 'A',
    title: 'Sub-routines, testing and physical computing',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: 'Sub-routines', type: 'mcq', q: 'Why do programmers use sub-routines?', options: ['To make programs run without a computer', 'To write code once and use it many times', 'To stop errors happening', 'To make the program longer'], answer: 1, explain: 'A sub-routine is a named block of code you can call whenever you need it.' },
          { id: 'q2', t: 'Library programs', type: 'mcq', q: 'Which line gives a random whole number from 1 to 6?', options: ['random(1, 6)', 'random.randint(1, 6)', 'randint.random(6)', 'random.choice(6)'], answer: 1, explain: 'After import random, randint(a, b) gives a whole number from a to b, both included.' },
          { id: 'q3', t: 'Decomposition', type: 'tf', q: 'Decomposition means breaking a big problem into smaller parts.', answer: true, explain: 'Each smaller part is easier to solve and test.' },
          { id: 'q4', t: 'Testing', type: 'match', q: 'A program accepts a mark from 0 to 100. Match each value to the type of test data.', pairs: [['55', 'Normal'], ['100', 'Extreme'], ['150', 'Invalid']], explain: 'Extreme data is at the edge of the valid range.' },
        ],
      },
      {
        title: 'Section 2 · Reading code',
        questions: [
          { id: 'q5', t: 'Sub-routines', type: 'text', kind: 'output', q: 'What is output?', code: 'def greet(name):\n    print("Hello " + name)\n\ngreet("Anu")', accept: ['Hello Anu'], explain: 'The value "Anu" is passed into name.' },
          { id: 'q6', t: 'Sub-routines', type: 'text', kind: 'output', q: 'What is output?', code: 'def double(n):\n    return n * 2\n\nprint(double(7) + 1)', accept: ['15'], explain: 'double(7) returns 14. Then 14 + 1 = 15.' },
          { id: 'q7', t: 'Quiz project', type: 'blanks', q: 'Complete the quiz so score goes up by 1 for a correct answer.', code: 'score = 0\nanswer = input("Capital of Mongolia? ")\nif answer == "Ulaanbaatar":\n    print("Correct")\n    score = ____ (a)\nprint("Score:", ____ (b))', blanks: [{ label: '(a)', a: ['score + 1', '1 + score'], kind: 'code' }, { label: '(b)', a: 'score', kind: 'code' }], explain: 'score + 1 on its own does nothing. It must be stored back: score = score + 1.' },
        ],
      },
      {
        title: 'Section 3 · Physical computing',
        questions: [
          { id: 'q8', t: 'Physical computing', type: 'match', q: 'Match each micro:bit part to what it does.', pairs: [['Button A', 'Input: detects a press'], ['LED display', 'Output: shows images and text'], ['Speaker', 'Output: plays sound'], ['Accelerometer', 'Input: detects movement and shaking']], explain: 'Inputs collect data. Outputs show or do something.' },
          { id: 'q9', t: 'Radio', type: 'open', marks: 2, q: 'Two micro:bits send messages by radio. Give two things both programs must have.', model: 'Both must set the same radio group (e.g. radio group 1). Both must have the radio turned on: one sends (radio send) and the other has "on radio received".', points: ['The same radio group number', 'One sends and the other receives (on radio received)'] },
        ],
      },
    ],
  },
  {
    id: 'g7-t2-b',
    grade: 7,
    term: 2,
    variant: 'B',
    title: 'Sub-routines, testing and physical computing',
    sections: [
      {
        title: 'Section 1 · Concepts',
        questions: [
          { id: 'q1', t: 'Sub-routines', type: 'mcq', q: 'In Python, which keyword starts a sub-routine?', options: ['sub', 'def', 'function', 'call'], answer: 1, explain: 'def name(): starts a sub-routine. The code inside is indented.' },
          { id: 'q2', t: 'Library programs', type: 'tf', q: 'You must write import random before you can use random.randint().', answer: true, explain: 'The random library is not loaded until you import it.' },
          { id: 'q3', t: 'Decomposition', type: 'mcq', q: 'A quiz game is decomposed. Which part is NOT a sensible sub-problem?', options: ['Ask a question', 'Check the answer', 'Keep the score', 'Buy a new computer'], answer: 3, explain: 'Sub-problems are parts of the program itself.' },
          { id: 'q4', t: 'Testing', type: 'mcq', q: 'Which is extreme test data for a program that accepts ages 11 to 16?', options: ['13', '11', '20', '"eleven"'], answer: 1, explain: '11 is valid and at the edge of the range.' },
        ],
      },
      {
        title: 'Section 2 · Reading code',
        questions: [
          { id: 'q5', t: 'Sub-routines', type: 'text', kind: 'output', q: 'What is output?', code: 'def area(w, h):\n    return w * h\n\nprint(area(4, 5))', accept: ['20'], explain: 'w = 4 and h = 5, so it returns 20.' },
          { id: 'q6', t: 'Library programs', type: 'mcq', q: 'import math, then print(math.sqrt(49)). What is output?', options: ['49', '7.0', '24.5', '2401'], answer: 1, explain: 'sqrt is the square root. Python gives it as a real number: 7.0.' },
          { id: 'q7', t: 'Quiz project', type: 'blanks', q: 'This quiz never adds to the score. Find the line and fix it.', code: '1  score = 0\n2  answer = input("2 + 2 = ")\n3  if answer == "4":\n4      print("Correct")\n5      score + 1\n6  print(score)', blanks: [{ label: 'Line number', a: '5' }, { label: 'Fixed line', a: ['score = score + 1', 'score += 1', 'score = 1 + score'], kind: 'code', wide: true }], explain: 'score + 1 works out a value but does not store it.' },
        ],
      },
      {
        title: 'Section 3 · Physical computing',
        questions: [
          { id: 'q8', t: 'Physical computing', type: 'blanks', q: 'Write "input" or "output" for each.', blanks: [{ label: 'Light sensor', a: 'input' }, { label: 'LED display', a: 'output' }, { label: 'Button B', a: 'input' }, { label: 'Buzzer', a: 'output' }], explain: 'Sensors and buttons take data in. Displays and buzzers give data out.' },
          { id: 'q9', t: 'Radio', type: 'open', marks: 2, q: 'Describe a program for two micro:bits: pressing button A on one shows a heart on the other.', model: 'Sender: on button A pressed → radio send number 1 (same radio group as the receiver).\nReceiver: on radio received → show icon heart.', points: ['Sender uses button A and radio send', 'Receiver uses on radio received and shows the heart (same group)'] },
        ],
      },
    ],
  },

  /* ---------------- Term 3 ---------------- */
  {
    id: 'g7-t3-a',
    grade: 7,
    term: 3,
    variant: 'A',
    title: 'Models, simulators and data',
    sections: [
      {
        title: 'Section 1 · Models and spreadsheets',
        questions: [
          { id: 'q1', t: 'Simulators', type: 'mcq', q: 'Why do pilots train in a flight simulator first?', options: ['It is cheaper and safe to make mistakes', 'Real planes are too slow', 'Simulators fly faster', 'It needs no computer'], answer: 0, explain: 'A simulator uses a model of the real system, so mistakes cost nothing and nobody is hurt.' },
          { id: 'q2', t: 'Spreadsheet models', type: 'tf', q: 'What-if analysis means changing an input value to see how the results change.', answer: true, explain: 'For example: what if the ticket price goes up by 1000₮?' },
          { id: 'q3', t: 'Goal seek', type: 'mcq', q: 'You want a profit of exactly 500 000₮ and need to find the ticket price. Which tool do you use?', options: ['Sort', 'Goal seek', 'Chart', 'Filter'], answer: 1, explain: 'Goal seek works backwards: you set the result you want and it finds the input.' },
          { id: 'q4', t: 'Spreadsheet models', type: 'blanks', q: 'Tickets sold are in B2 and the price is in B3. Write the formula for each.', blanks: [{ label: 'Money in (B4)', a: ['=B2*B3', '=B3*B2', 'B2*B3', 'B3*B2'], kind: 'pseudo' }, { label: 'Profit (B6), costs are in B5', a: ['=B4-B5', 'B4-B5'], kind: 'pseudo' }], explain: 'Use cell references, not numbers, so the model updates when an input changes.' },
        ],
      },
      {
        title: 'Section 2 · Collecting data',
        questions: [
          { id: 'q5', t: 'Validation', type: 'match', q: 'Match each validation check to an example.', pairs: [['Presence check', 'Name must not be left empty'], ['Length check', 'Phone number must have 8 digits'], ['Range check', 'Age must be from 11 to 18']], explain: 'Validation checks the data is sensible. It cannot check that it is true.' },
          { id: 'q6', t: 'Validation', type: 'tf', q: 'Validation can make sure that the data a person types is true.', answer: false, explain: 'A range check accepts 14 even if the person is really 13. Validation only checks data is reasonable.' },
          { id: 'q7', t: 'Data collection', type: 'mcq', q: 'A shop wants to know which snacks students like. Which data is NOT needed?', options: ['Favourite snack', 'How often they buy snacks', 'Home address', 'How much they spend'], answer: 2, explain: 'Only collect data you need for the task. A home address is personal and not needed.' },
          { id: 'q8', t: 'Evaluating a database', type: 'open', marks: 2, q: 'A library database has one field "Name and class" holding "Bat 7C". Give one problem and one improvement.', model: 'Problem: you cannot sort or search by class on its own.\nImprovement: split it into two fields, Name and Class.', points: ['A clear problem (cannot search/sort by class)', 'Improvement: separate fields'] },
        ],
      },
    ],
  },
  {
    id: 'g7-t3-b',
    grade: 7,
    term: 3,
    variant: 'B',
    title: 'Models, simulators and data',
    sections: [
      {
        title: 'Section 1 · Models and spreadsheets',
        questions: [
          { id: 'q1', t: 'Simulators', type: 'match', q: 'Match each simulator to what it is used for.', pairs: [['Flight simulator', 'Training pilots'], ['Weather model', 'Predicting tomorrow\u2019s weather'], ['Traffic simulator', 'Planning road junctions']], explain: 'Each one uses a model of a real system.' },
          { id: 'q2', t: 'Simulators', type: 'tf', q: 'A model always gives exactly what will happen in real life.', answer: false, explain: 'A model is a simplified version of reality, so its results can be different.' },
          { id: 'q3', t: 'Goal seek', type: 'tf', q: 'Goal seek changes one input cell until a formula cell reaches a chosen value.', answer: true, explain: 'You set: the formula cell, the target value, and the cell it may change.' },
          { id: 'q4', t: 'Spreadsheet models', type: 'mcq', q: 'Why use =B2*B3 instead of =20*5000?', options: ['It looks nicer', 'The result updates when B2 or B3 changes', 'It is shorter', 'Numbers are not allowed in formulas'], answer: 1, explain: 'Cell references are what make a spreadsheet a model you can test.' },
        ],
      },
      {
        title: 'Section 2 · Collecting data',
        questions: [
          { id: 'q5', t: 'Validation', type: 'blanks', q: 'Write the name of the check: presence, length or range.', blanks: [{ label: 'Mark must be 0 to 100', a: ['range', 'range check'] }, { label: 'Email must be filled in', a: ['presence', 'presence check'] }, { label: 'PIN must be 4 digits', a: ['length', 'length check'] }], explain: 'Range = between two values. Presence = not empty. Length = number of characters.' },
          { id: 'q6', t: 'Data collection forms', type: 'mcq', q: 'Which form control stops spelling mistakes in "Class"?', options: ['A large text box', 'A drop-down list', 'A paragraph box', 'No control'], answer: 1, explain: 'With a drop-down list the user can only pick values that already exist.' },
          { id: 'q7', t: 'Data collection', type: 'tf', q: 'Missing data can make the results of a survey wrong.', answer: true, explain: 'If many people skip a question, the answers you have may not represent everyone.' },
          { id: 'q8', t: 'Evaluating a database', type: 'open', marks: 2, q: 'A form asks "Age" with a free text box. Give one problem and a better design.', model: 'Problem: people can type words ("twelve") or silly values (250).\nBetter: a number box with a range check, e.g. 5 to 18.', points: ['A clear problem with free text', 'Improvement: number field / drop-down with a range check'] },
        ],
      },
    ],
  },

  /* ---------------- Term 4 ---------------- */
  {
    id: 'g7-t4-a',
    grade: 7,
    term: 4,
    variant: 'A',
    title: 'Networks and computer systems',
    sections: [
      {
        title: 'Section 1 · Networks',
        questions: [
          { id: 'q1', t: 'Types of network', type: 'match', q: 'Match each network to an example.', pairs: [['PAN', 'Phone connected to wireless earbuds'], ['LAN', 'Computers in one school'], ['WAN', 'The internet']], explain: 'Personal, Local, Wide: the size grows.' },
          { id: 'q2', t: 'Cables', type: 'mcq', q: 'Which cable carries data as light?', options: ['Copper', 'Fibre optic', 'USB', 'Power cable'], answer: 1, explain: 'Fibre optic is faster over long distances and is not affected by electrical interference.' },
          { id: 'q3', t: 'Echo checks', type: 'tf', q: 'In an echo check, the receiver sends the data back so the sender can compare it.', answer: true, explain: 'If the returned data is different, it is sent again.' },
          { id: 'q4', t: 'Security software', type: 'match', q: 'Match each tool to what it does.', pairs: [['Firewall', 'Blocks unwanted network traffic'], ['Antivirus', 'Finds and removes viruses'], ['Antispyware', 'Stops programs that secretly collect your data']], explain: 'They protect against different threats, so a computer often uses all three.' },
        ],
      },
      {
        title: 'Section 2 · Computer systems',
        questions: [
          { id: 'q5', t: 'RAM and ROM', type: 'blanks', q: 'Write RAM or ROM.', blanks: [{ label: 'Loses its data when the power is off', a: 'RAM' }, { label: 'Holds the start-up instructions', a: 'ROM' }, { label: 'Holds the programs that are open now', a: 'RAM' }], explain: 'RAM is volatile working memory. ROM keeps the boot instructions.' },
          { id: 'q6', t: 'Binary', type: 'blanks', q: 'Convert. Use 8 bits for binary.', blanks: [{ label: '45 in binary', a: ['00101101', '101101'] }, { label: '10011010 in denary', a: '154' }, { label: '00110111 in denary', a: '55' }], explain: 'Place values: 128 64 32 16 8 4 2 1. 45 = 32 + 8 + 4 + 1. 10011010 = 128 + 16 + 8 + 2.' },
          { id: 'q7', t: 'ASCII', type: 'mcq', q: 'In ASCII, "A" is 65. What is "D"?', options: ['66', '67', '68', '69'], answer: 2, explain: 'Letters are in order: A 65, B 66, C 67, D 68.' },
          { id: 'q8', t: 'Compression', type: 'mcq', q: 'Which kind of compression removes some data for good?', options: ['Lossless', 'Lossy', 'Both', 'Neither'], answer: 1, explain: 'Lossy (for example JPG photos) throws away detail you are unlikely to notice. Lossless keeps everything.' },
          { id: 'q9', t: 'Logic gates', type: 'table', q: 'Complete the truth table for Q = A AND B.', cols: ['A', 'B', 'Q'], rows: [['0', '0', { a: '0' }], ['0', '1', { a: '0' }], ['1', '0', { a: '0' }], ['1', '1', { a: '1' }]], explain: 'AND gives 1 only when both inputs are 1.' },
          { id: 'q10', t: 'AI and AR', type: 'open', marks: 2, q: 'What is the difference between augmented reality (AR) and machine learning?', model: 'AR adds computer images on top of the real world you see (e.g. a phone camera game).\nMachine learning is when a computer improves at a task by learning from data.', points: ['AR: digital objects added to the real view', 'ML: learns from data / improves with examples'] },
        ],
      },
    ],
  },
  {
    id: 'g7-t4-b',
    grade: 7,
    term: 4,
    variant: 'B',
    title: 'Networks and computer systems',
    sections: [
      {
        title: 'Section 1 · Networks',
        questions: [
          { id: 'q1', t: 'Types of network', type: 'mcq', q: 'Which network covers the smallest area?', options: ['WAN', 'LAN', 'PAN', 'The internet'], answer: 2, explain: 'A PAN is around one person, a few metres.' },
          { id: 'q2', t: 'Cables', type: 'blanks', q: 'Write wired or wireless.', blanks: [{ label: 'Usually faster and more reliable', a: 'wired' }, { label: 'Lets you move around the room', a: 'wireless' }, { label: 'Signal can be weakened by walls', a: 'wireless' }], explain: 'Wired connections are stable. Wireless is convenient but can be slower and less secure.' },
          { id: 'q3', t: 'Echo checks', type: 'mcq', q: 'What happens if the data in an echo check does not match?', options: ['The computer turns off', 'The data is sent again', 'The data is deleted', 'Nothing'], answer: 1, explain: 'A mismatch means an error happened during sending.' },
          { id: 'q4', t: 'Security software', type: 'tf', q: 'A firewall can remove a virus that is already on the computer.', answer: false, explain: 'A firewall controls traffic. Antivirus removes viruses.' },
        ],
      },
      {
        title: 'Section 2 · Computer systems',
        questions: [
          { id: 'q5', t: 'Software', type: 'match', q: 'Match each utility to its job.', pairs: [['Antivirus', 'Scans for malware'], ['Backup', 'Makes a copy of files'], ['Compression', 'Makes files smaller'], ['Disk defragmenter', 'Puts file parts back together on a hard disk']], explain: 'Utility programs help keep the computer working well.' },
          { id: 'q6', t: 'Binary', type: 'blanks', q: 'Convert. Use 8 bits for binary.', blanks: [{ label: '100 in binary', a: ['01100100', '1100100'] }, { label: '11111111 in denary', a: '255' }, { label: '00001100 in denary', a: '12' }], explain: '100 = 64 + 32 + 4. All eight 1s = 255, the biggest 8-bit number.' },
          { id: 'q7', t: 'ASCII', type: 'tf', q: 'ASCII uses 7 bits, so it can store 128 different characters.', answer: true, explain: '2⁷ = 128.' },
          { id: 'q8', t: 'Compression', type: 'mcq', q: 'Which file must use lossless compression?', options: ['A holiday photo', 'A music track', 'A program file (.exe)', 'A video clip'], answer: 2, explain: 'If one bit of a program is lost, it will not run. Photos, music and video can lose a little detail.' },
          { id: 'q9', t: 'Logic gates', type: 'table', q: 'Complete the truth table for Q = A OR B.', cols: ['A', 'B', 'Q'], rows: [['0', '0', { a: '0' }], ['0', '1', { a: '1' }], ['1', '0', { a: '1' }], ['1', '1', { a: '1' }]], explain: 'OR gives 1 when at least one input is 1.' },
          { id: 'q10', t: 'AI and AR', type: 'open', marks: 2, q: 'Give two jobs that robots with AI can do.', model: 'Self-driving delivery vehicles; robot vacuum cleaners that map a room; warehouse robots that pick items; robots that help in surgery.', points: ['First correct example', 'Second correct example'] },
        ],
      },
    ],
  },
];
