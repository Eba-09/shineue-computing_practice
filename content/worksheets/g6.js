// Grade 6 (Stage 7) worksheets. Two per term: A and B cover the same topics with different questions.
export default [
  /* ---------------- Term 1 ---------------- */
  {
    id: 'g6-t1-a',
    grade: 6,
    term: 1,
    variant: 'A',
    title: 'Flowcharts, selection and sub-routines',
    sections: [
      {
        title: 'Section 1 · Flowchart symbols',
        questions: [
          { id: 'q1', t: 'Flowcharts', type: 'match', q: 'Match each flowchart symbol to its job.', pairs: [['Oval', 'Start or stop'], ['Rectangle', 'Process, e.g. Total = Total + 1'], ['Parallelogram', 'Input or output'], ['Diamond', 'Decision with Yes / No']], explain: 'Every flowchart starts and ends with an oval.' },
          { id: 'q2', t: 'Storing data', type: 'mcq', q: 'What is a variable?', options: ['A symbol in a flowchart', 'A named place that stores a value which can change', 'A type of loop', 'An error in a program'], answer: 1, explain: 'For example a variable called Score can hold 0, then 1, then 2…' },
          { id: 'q3', t: 'Comparison operators', type: 'blanks', q: 'Age = 12. Write Yes or No for each decision.', blanks: [{ label: 'Age > 12', a: 'No' }, { label: 'Age >= 12', a: 'Yes' }, { label: 'Age < 15', a: 'Yes' }, { label: 'Age = 10', a: 'No' }], explain: '> means greater than (12 is not greater than 12). >= also includes equal.' },
          { id: 'q4', t: 'Boolean logic', type: 'tf', q: 'A decision using AND is true only when both conditions are true.', answer: true, explain: 'With OR, only one of them needs to be true.' },
        ],
      },
      {
        title: 'Section 2 · Following a flowchart',
        questions: [
          { id: 'q5', t: 'Selection', type: 'text', kind: 'output', q: 'Follow the flowchart steps. What is output when Mark is 45?', code: 'START\nINPUT Mark\nDecision: Mark >= 50?\n    Yes → OUTPUT "Pass"\n    No  → OUTPUT "Try again"\nSTOP', accept: ['Try again'], explain: '45 >= 50 is No, so the No arrow is followed.' },
          { id: 'q6', t: 'Storing data', type: 'table', q: 'Follow the steps and write the value of X after each one.', code: 'X = 4\nX = X + 3\nX = X * 2\nX = X - 5', cols: ['Step', 'X'], rows: [['1', '4'], ['2', { a: '7' }], ['3', { a: '14' }], ['4', { a: '9' }]], explain: '4 + 3 = 7, 7 × 2 = 14, 14 − 5 = 9.' },
          { id: 'q7', t: 'Correcting flowcharts', type: 'mcq', q: 'A flowchart has a diamond with only one arrow coming out. What is wrong?', options: ['Nothing', 'A decision needs two arrows: Yes and No', 'It should be an oval', 'It needs three arrows'], answer: 1, explain: 'A decision always has two exits, each labelled.' },
        ],
      },
      {
        title: 'Section 3 · Patterns and sub-routines',
        questions: [
          { id: 'q8', t: 'Pattern recognition', type: 'text', q: 'What is the next number in the pattern?  3, 7, 11, 15, …', accept: ['19'], explain: 'The pattern adds 4 each time.' },
          { id: 'q9', t: 'Sub-routines', type: 'mcq', q: 'Why use a sub-routine in a flowchart?', options: ['To draw a part once and use it many times', 'To make the flowchart longer', 'To stop the program', 'To add colours'], answer: 0, explain: 'A sub-routine is a small flowchart with a name that the main flowchart can call.' },
          { id: 'q10', t: 'Flowcharts', type: 'open', marks: 3, q: 'Draw a flowchart in your notebook: input a number; if it is more than 10 output "Big", otherwise output "Small".', model: 'START (oval)\n→ INPUT Number (parallelogram)\n→ Number > 10? (diamond)\n   Yes → OUTPUT "Big" (parallelogram)\n   No  → OUTPUT "Small" (parallelogram)\n→ both go to STOP (oval)', points: ['Correct shapes: oval, parallelogram, diamond', 'Decision Number > 10 with Yes and No labels', 'Both outputs lead to STOP'] },
        ],
      },
    ],
  },
  {
    id: 'g6-t1-b',
    grade: 6,
    term: 1,
    variant: 'B',
    title: 'Flowcharts, selection and sub-routines',
    sections: [
      {
        title: 'Section 1 · Flowchart symbols',
        questions: [
          { id: 'q1', t: 'Flowcharts', type: 'mcq', q: 'Which symbol is used for INPUT Name?', options: ['Oval', 'Rectangle', 'Parallelogram', 'Diamond'], answer: 2, explain: 'Inputs and outputs use a parallelogram.' },
          { id: 'q2', t: 'Flowcharts', type: 'mcq', q: 'Which symbol is used for Total = Total + Price?', options: ['Oval', 'Rectangle', 'Parallelogram', 'Diamond'], answer: 1, explain: 'A calculation is a process: rectangle.' },
          { id: 'q3', t: 'Comparison operators', type: 'match', q: 'Match each operator to its meaning.', pairs: [['>', 'Greater than'], ['<', 'Less than'], ['>=', 'Greater than or equal to'], ['<>', 'Not equal to']], explain: 'In Flowgorithm you can also write != for not equal.' },
          { id: 'q4', t: 'Boolean logic', type: 'blanks', q: 'Temp = 25. Write True or False.', blanks: [{ label: 'Temp > 20 AND Temp < 30', a: 'True' }, { label: 'Temp < 0 OR Temp > 40', a: 'False' }, { label: 'NOT (Temp = 25)', a: 'False' }], explain: 'AND: both true. OR: at least one true. NOT flips it.' },
        ],
      },
      {
        title: 'Section 2 · Following a flowchart',
        questions: [
          { id: 'q5', t: 'Selection', type: 'text', kind: 'output', q: 'What is output when Speed is 70?', code: 'START\nINPUT Speed\nDecision: Speed > 60?\n    Yes → OUTPUT "Slow down"\n    No  → OUTPUT "OK"\nSTOP', accept: ['Slow down'], explain: '70 > 60 is Yes.' },
          { id: 'q6', t: 'Storing data', type: 'table', q: 'Write the value of Total after each step.', code: 'Total = 0\nTotal = Total + 5\nTotal = Total + 5\nTotal = Total * 3', cols: ['Step', 'Total'], rows: [['1', '0'], ['2', { a: '5' }], ['3', { a: '10' }], ['4', { a: '30' }]], explain: 'A variable keeps its value until it is changed.' },
          { id: 'q7', t: 'Correcting flowcharts', type: 'tf', q: 'A flowchart should have exactly one START.', answer: true, explain: 'There is one place to begin. There can be more than one arrow to STOP.' },
        ],
      },
      {
        title: 'Section 3 · Patterns and sub-routines',
        questions: [
          { id: 'q8', t: 'Pattern recognition', type: 'text', q: 'What comes next?  2, 4, 8, 16, …', accept: ['32'], explain: 'Each number is doubled.' },
          { id: 'q9', t: 'Sub-routines', type: 'tf', q: 'A sub-routine has its own name and can be called from the main flowchart.', answer: true, explain: 'In Flowgorithm it is called a function.' },
          { id: 'q10', t: 'Flowcharts', type: 'open', marks: 3, q: 'Draw a flowchart in your notebook: input two numbers, add them and output the total.', model: 'START → INPUT A → INPUT B → Total = A + B (rectangle) → OUTPUT Total → STOP', points: ['Two inputs in parallelograms', 'Total = A + B in a rectangle', 'Output, then STOP'] },
        ],
      },
    ],
  },

  /* ---------------- Term 2 ---------------- */
  {
    id: 'g6-t2-a',
    grade: 6,
    term: 2,
    variant: 'A',
    title: 'Python basics, errors and testing',
    sections: [
      {
        title: 'Section 1 · Python',
        questions: [
          { id: 'q1', t: 'print()', type: 'text', kind: 'output', q: 'What is output?', code: 'print("Hello" + " " + "world")', accept: ['Hello world'], explain: '+ joins the three strings.' },
          { id: 'q2', t: 'Variables', type: 'text', kind: 'output', q: 'What is output?', code: 'apples = 5\napples = apples + 3\nprint(apples)', accept: ['8'], explain: 'apples starts at 5, then 3 is added.' },
          { id: 'q3', t: 'Data types', type: 'match', q: 'Match each value to its data type.', pairs: [['12', 'int'], ['4.5', 'float'], ['"Bat"', 'str'], ['False', 'bool']], explain: 'Text is always inside quotes.' },
          { id: 'q4', t: 'Input', type: 'mcq', q: 'name = input("Your name: "). What does the user see?', options: ['name', 'Your name:', 'input', 'Nothing'], answer: 1, explain: 'The text inside input() is the prompt shown to the user.' },
          { id: 'q5', t: 'Data types', type: 'text', kind: 'output', q: 'What is output?', code: 'print(7 / 2)', accept: ['3.5'], explain: '/ always gives a float in Python.' },
        ],
      },
      {
        title: 'Section 2 · Errors',
        questions: [
          { id: 'q6', t: 'Common errors', type: 'match', q: 'Match each mistake to the error.', pairs: [['print("Hi"', 'Missing bracket'], ['Print("Hi")', 'Capital letter: Python is case-sensitive'], ['print(Hi)', 'Missing quotes around text'], ['print("Hi"))', 'One bracket too many']], explain: 'These are syntax errors: the program will not run.' },
          { id: 'q7', t: 'Common errors', type: 'blanks', q: 'Fix each line.', code: '1  print("Score: + 10)\n2  age = 12\n3  print("Age is " + age)', blanks: [{ label: 'Line 1', a: ['print("Score: " + "10")', 'print("Score: 10")', 'print("Score:", 10)', 'print("Score: " + str(10))'], kind: 'code', wide: true }, { label: 'Line 3', a: ['print("Age is " + str(age))', 'print("Age is", age)'], kind: 'code', wide: true }], explain: 'Line 1: the closing quote is missing. Line 3: a number must be turned into a string with str() before joining with +.' },
        ],
      },
      {
        title: 'Section 3 · Planning and testing',
        questions: [
          { id: 'q8', t: 'Prototypes', type: 'mcq', q: 'What is a prototype?', options: ['The finished product', 'An early simple version used to test ideas', 'A list of errors', 'A type of variable'], answer: 1, explain: 'A prototype lets you test and get feedback before building the final product.' },
          { id: 'q9', t: 'Test plans', type: 'blanks', q: 'A program asks for a mark from 0 to 100. Complete the test plan.', blanks: [{ label: 'Normal test value (any)', a: 're:^([1-9]|[1-9][0-9])$' }, { label: 'Expected result for 150', a: ['error', 'rejected', 'invalid', 'error message'] }], explain: 'Normal data is inside the range (1 to 99). Data outside the range should be rejected.' },
          { id: 'q10', t: 'Debugging', type: 'open', marks: 2, lang: 'python', q: 'Write a Python program that asks for a name and prints "Hello, " and the name.', model: 'name = input("Name: ")\nprint("Hello, " + name)', points: ['input() stored in a variable', 'print joins "Hello, " and the name'] },
        ],
      },
    ],
  },
  {
    id: 'g6-t2-b',
    grade: 6,
    term: 2,
    variant: 'B',
    title: 'Python basics, errors and testing',
    sections: [
      {
        title: 'Section 1 · Python',
        questions: [
          { id: 'q1', t: 'print()', type: 'text', kind: 'output', q: 'What is output?', code: 'print(3 + 4 * 2)', accept: ['11'], explain: 'Multiplication first: 4 × 2 = 8, then 3 + 8.' },
          { id: 'q2', t: 'Variables', type: 'text', kind: 'output', q: 'What is output?', code: 'a = 10\nb = a\na = 3\nprint(b)', accept: ['10'], explain: 'b got the value 10. Changing a later does not change b.' },
          { id: 'q3', t: 'Data types', type: 'blanks', q: 'Write the data type: int, float, str or bool.', blanks: [{ label: '"2026"', a: ['str', 'string'] }, { label: '2026', a: ['int', 'integer'] }, { label: '0.5', a: ['float', 'real'] }, { label: 'True', a: ['bool', 'boolean'] }], explain: 'Quotes make a string even when it looks like a number.' },
          { id: 'q4', t: 'Text-based language', type: 'tf', q: 'Python is a text-based programming language.', answer: true, explain: 'You type the instructions, instead of dragging blocks like in Scratch or MakeCode.' },
          { id: 'q5', t: 'Input', type: 'text', kind: 'output', q: 'The user types 4. What is output?', code: 'n = int(input("Number: "))\nprint(n * 3)', accept: ['12'], explain: 'int() turns "4" into the number 4.' },
        ],
      },
      {
        title: 'Section 2 · Errors',
        questions: [
          { id: 'q6', t: 'Common errors', type: 'mcq', q: 'A program runs but adds when it should multiply. What kind of error is this?', options: ['Syntax error', 'Logic error', 'Typing error', 'No error'], answer: 1, explain: 'A logic error: the program runs but gives the wrong answer.' },
          { id: 'q7', t: 'Common errors', type: 'blanks', q: 'Fix each line.', code: '1  Print("Start")\n2  score == 0\n3  print(score)', blanks: [{ label: 'Line 1', a: 'print("Start")', kind: 'code', wide: true }, { label: 'Line 2', a: 'score = 0', kind: 'code', wide: true }], explain: 'print is all lower case. = stores a value; == compares.' },
        ],
      },
      {
        title: 'Section 3 · Planning and testing',
        questions: [
          { id: 'q8', t: 'Prototypes', type: 'tf', q: 'A project plan lists the tasks and the order to do them in.', answer: true, explain: 'It can also show who does each task and by when.' },
          { id: 'q9', t: 'Debugging', type: 'mcq', q: 'What is debugging?', options: ['Writing the first version', 'Finding and fixing errors', 'Deleting the program', 'Running the program faster'], answer: 1, explain: 'Test, find the error, fix it, test again.' },
          { id: 'q10', t: 'Debugging', type: 'open', marks: 2, lang: 'python', q: 'Write a Python program that asks for two numbers and prints their sum.', model: 'a = int(input("First: "))\nb = int(input("Second: "))\nprint(a + b)', points: ['Two inputs converted with int()', 'print(a + b)'] },
        ],
      },
    ],
  },

  /* ---------------- Term 3 ---------------- */
  {
    id: 'g6-t3-a',
    grade: 6,
    term: 3,
    variant: 'A',
    title: 'micro:bit, spreadsheets and databases',
    sections: [
      {
        title: 'Section 1 · micro:bit',
        questions: [
          { id: 'q1', t: 'micro:bit', type: 'match', q: 'Match each micro:bit part to what it does.', pairs: [['Button A', 'Input: detects a press'], ['LED display', 'Output: shows images and text'], ['Light sensor', 'Input: measures brightness'], ['Speaker', 'Output: plays sound']], explain: 'Inputs collect data, outputs show it or do something.' },
          { id: 'q2', t: 'micro:bit', type: 'mcq', q: 'Which block makes code run again and again while the micro:bit is on?', options: ['on start', 'forever', 'on button A pressed', 'pause'], answer: 1, explain: '"on start" runs once. "forever" repeats.' },
          { id: 'q3', t: 'micro:bit', type: 'open', marks: 2, q: 'Describe a program: when the micro:bit is shaken, it shows a random number from 1 to 6.', model: 'on shake → set roll to pick random 1 to 6 → show number roll', points: ['Uses the on shake event', 'Picks a random number 1 to 6 and shows it'] },
        ],
      },
      {
        title: 'Section 2 · Spreadsheets and models',
        questions: [
          { id: 'q4', t: 'Conditional formatting', type: 'mcq', q: 'What does conditional formatting do?', options: ['Sorts the data', 'Changes how a cell looks when a rule is true', 'Adds up a column', 'Makes a chart'], answer: 1, explain: 'For example: make the cell red if the mark is less than 50.' },
          { id: 'q5', t: 'Conditional formatting', type: 'blanks', q: 'Marks are in C2:C30. Complete the rule: cells with less than 50 turn red.', blanks: [{ label: 'Rule type', a: ['less than', 'less than 50', '<'] }, { label: 'Value', a: '50' }], explain: 'Highlight Cells Rules → Less Than → 50 → red fill.' },
          { id: 'q6', t: 'Models', type: 'tf', q: 'A spreadsheet model lets you change one value and see the effect on the results.', answer: true, explain: 'That is why we use cell references in formulas.' },
          { id: 'q7', t: 'Simulators', type: 'mcq', q: 'Which is an example of a simulator?', options: ['A word processor', 'A driving game used to train drivers', 'A calculator', 'An email program'], answer: 1, explain: 'A simulator copies a real situation so people can practise safely.' },
        ],
      },
      {
        title: 'Section 3 · Databases',
        questions: [
          { id: 'q8', t: 'Databases', type: 'match', q: 'Match each word to its meaning.', pairs: [['Table', 'All the data about one kind of thing'], ['Record', 'One row: all the data about one item'], ['Field', 'One column: one piece of data, e.g. Name'], ['Primary key', 'A field that is different for every record']], explain: 'A student ID is a good primary key; a name is not, because two students can share a name.' },
          { id: 'q9', t: 'Queries', type: 'blanks', q: 'Write the criteria for each query.', blanks: [{ label: 'Books that cost less than 5000', a: ['<5000', '< 5000'], kind: 'pseudo' }, { label: 'Students aged 12 or more', a: ['>=12', '>= 12'], kind: 'pseudo' }], explain: '< means less than. >= means greater than or equal to.' },
          { id: 'q10', t: 'Data capture forms', type: 'open', marks: 2, q: 'Give two ways to make a data capture form easier to fill in.', model: 'Use drop-down lists or tick boxes; give clear labels and instructions; put questions in a sensible order; leave enough space for answers.', points: ['First good feature', 'Second good feature'] },
        ],
      },
    ],
  },
  {
    id: 'g6-t3-b',
    grade: 6,
    term: 3,
    variant: 'B',
    title: 'micro:bit, spreadsheets and databases',
    sections: [
      {
        title: 'Section 1 · micro:bit',
        questions: [
          { id: 'q1', t: 'micro:bit', type: 'blanks', q: 'Write input or output.', blanks: [{ label: 'Temperature sensor', a: 'input' }, { label: 'LED display', a: 'output' }, { label: 'Button B', a: 'input' }, { label: 'Buzzer', a: 'output' }], explain: 'Sensors and buttons take data in. Displays and buzzers give data out.' },
          { id: 'q2', t: 'micro:bit', type: 'mcq', q: 'A variable "count" goes up by 1 when button A is pressed. Which block?', options: ['set count to 1', 'change count by 1', 'show number count', 'pause 1'], answer: 1, explain: '"change by 1" adds 1 to the current value. "set to 1" would always make it 1.' },
          { id: 'q3', t: 'micro:bit', type: 'open', marks: 2, q: 'Describe a program: if the light level is less than 50, show a moon icon, otherwise show a sun.', model: 'forever → if light level < 50 then show moon icon else show sun icon', points: ['Uses the light level in an if block', 'Shows a different image for each branch'] },
        ],
      },
      {
        title: 'Section 2 · Spreadsheets and models',
        questions: [
          { id: 'q4', t: 'Conditional formatting', type: 'tf', q: 'Conditional formatting changes the value inside the cell.', answer: false, explain: 'It only changes how the cell looks (colour, font). The value stays the same.' },
          { id: 'q5', t: 'Conditional formatting', type: 'mcq', q: 'You want every cell that says "Absent" to turn yellow. Which rule?', options: ['Greater than', 'Text that contains', 'Top 10', 'Duplicate values'], answer: 1, explain: 'Text that contains "Absent".' },
          { id: 'q6', t: 'Models', type: 'blanks', q: 'Bike price is in B1 and weekly payment in B2. Write the formula for the number of weeks to pay.', blanks: [{ label: 'Weeks (B3)', a: ['=B1/B2', 'B1/B2'], kind: 'pseudo' }], explain: 'Divide the price by the payment each week.' },
          { id: 'q7', t: 'Simulators', type: 'open', marks: 2, q: 'Give one advantage and one disadvantage of using a simulator in a hospital to train doctors.', model: 'Advantage: no patient is harmed when a trainee makes a mistake.\nDisadvantage: it is expensive and may not behave exactly like a real patient.', points: ['A clear advantage', 'A clear disadvantage'] },
        ],
      },
      {
        title: 'Section 3 · Databases',
        questions: [
          { id: 'q8', t: 'Databases', type: 'mcq', q: 'Which field is the best primary key for a student table?', options: ['First name', 'Class', 'Student ID', 'Date of birth'], answer: 2, explain: 'Only the student ID is different for every student.' },
          { id: 'q9', t: 'Queries', type: 'blanks', q: 'Write the criteria for each query.', blanks: [{ label: 'Films longer than 120 minutes', a: ['>120', '> 120'], kind: 'pseudo' }, { label: 'Names starting with B', a: ['B*', 'Like "B*"', 'Like B*'], kind: 'pseudo' }], explain: '* stands for any letters, so B* finds Bat, Bold, Byamba…' },
          { id: 'q10', t: 'Data capture forms', type: 'tf', q: 'A drop-down list helps stop spelling mistakes on a form.', answer: true, explain: 'The user can only choose values from the list.' },
        ],
      },
    ],
  },

  /* ---------------- Term 4 ---------------- */
  {
    id: 'g6-t4-a',
    grade: 6,
    term: 4,
    variant: 'A',
    title: 'Networks, data and computer systems',
    sections: [
      {
        title: 'Section 1 · Networks',
        questions: [
          { id: 'q1', t: 'URLs and IP', type: 'blanks', q: 'Look at the URL and write each part.', code: 'https://www.example.com/news/today.html', blanks: [{ label: 'Protocol', a: ['https', 'https://'] }, { label: 'Domain name', a: ['www.example.com', 'example.com'] }, { label: 'File name', a: 'today.html' }], explain: 'Protocol, then domain name, then the path to the page.' },
          { id: 'q2', t: 'DNS', type: 'mcq', q: 'What does a DNS server do?', options: ['Stores web pages', 'Finds the IP address for a domain name', 'Blocks viruses', 'Makes Wi-Fi faster'], answer: 1, explain: 'Computers use IP addresses. DNS looks up the address for www.example.com.' },
          { id: 'q3', t: 'Wireless', type: 'match', q: 'Match each technology to its use.', pairs: [['Bluetooth', 'Phone to wireless earbuds, a few metres'], ['Wi-Fi', 'Laptop to the school network'], ['Cellular (4G/5G)', 'Phone internet across the city']], explain: 'The range grows from Bluetooth to cellular.' },
          { id: 'q4', t: 'Encryption', type: 'text', q: 'Use a Caesar cipher with a shift of 3 to encrypt CAT.', accept: ['FDW'], explain: 'C → F, A → D, T → W.' },
          { id: 'q5', t: 'Transmission errors', type: 'tf', q: 'Interference from other devices can change data while it is being sent.', answer: true, explain: 'That is why error checks are used.' },
        ],
      },
      {
        title: 'Section 2 · Computer systems',
        questions: [
          { id: 'q6', t: 'Software', type: 'blanks', q: 'Write application or system.', blanks: [{ label: 'Windows', a: ['system', 'system software'] }, { label: 'A web browser', a: ['application', 'application software'] }, { label: 'A word processor', a: ['application', 'application software'] }], explain: 'System software runs the computer. Applications do tasks for the user.' },
          { id: 'q7', t: 'Binary', type: 'blanks', q: 'Convert.', blanks: [{ label: '1010 in denary', a: '10' }, { label: '1111 in denary', a: '15' }, { label: '6 in binary (4 bits)', a: ['0110', '110'] }], explain: 'Place values: 8 4 2 1. 1010 = 8 + 2. 6 = 4 + 2.' },
          { id: 'q8', t: 'Images', type: 'mcq', q: 'An image uses 1 bit for each pixel. How many colours can it show?', options: ['1', '2', '4', '256'], answer: 1, explain: '1 bit is 0 or 1, for example black or white.' },
          { id: 'q9', t: 'Logic gates', type: 'table', q: 'Complete the truth table for NOT.', cols: ['A', 'NOT A'], rows: [['0', { a: '1' }], ['1', { a: '0' }]], explain: 'NOT flips the input.' },
          { id: 'q10', t: 'AI and automation', type: 'open', marks: 2, q: 'Give one example of automation in a shop and say how it helps.', model: 'Self-service checkouts: customers scan their own items, so queues are shorter.\nOr: automatic stock ordering when shelves are low.', points: ['A correct example', 'How it helps'] },
        ],
      },
    ],
  },
  {
    id: 'g6-t4-b',
    grade: 6,
    term: 4,
    variant: 'B',
    title: 'Networks, data and computer systems',
    sections: [
      {
        title: 'Section 1 · Networks',
        questions: [
          { id: 'q1', t: 'URLs and IP', type: 'mcq', q: 'Which is an IP address?', options: ['www.example.com', '192.168.1.10', 'https://', 'index.html'], answer: 1, explain: 'An IPv4 address is four numbers from 0 to 255, separated by dots.' },
          { id: 'q2', t: 'DNS', type: 'tf', q: 'A padlock in the browser and https:// show the connection is encrypted.', answer: true, explain: 'It does not prove the website is honest, only that the data is protected on the way.' },
          { id: 'q3', t: 'Wireless', type: 'mcq', q: 'Which Wi-Fi band has a longer range but is usually slower?', options: ['2.4 GHz', '5 GHz', 'Both the same', 'Neither'], answer: 0, explain: '2.4 GHz goes through walls better. 5 GHz is faster over short distances.' },
          { id: 'q4', t: 'Encryption', type: 'text', q: 'This message used a Caesar cipher with a shift of 3. Decrypt it: KHOOR', accept: ['HELLO'], explain: 'Go back 3 letters: K → H, H → E, O → L, R → O.' },
          { id: 'q5', t: 'Transmission errors', type: 'match', q: 'Match each problem to its cause.', pairs: [['Power surge', 'A sudden rise in electricity'], ['Interference', 'Signals from other devices'], ['Crosstalk', 'Signals leaking between cables next to each other']], explain: 'All three can change bits while data is being sent.' },
        ],
      },
      {
        title: 'Section 2 · Computer systems',
        questions: [
          { id: 'q6', t: 'Device design', type: 'open', marks: 2, q: 'Give two things to think about when judging the design of a smartwatch.', model: 'Battery life; screen size and how easy it is to read; how comfortable it is to wear; price; whether it is waterproof.', points: ['First design feature with a reason', 'Second design feature'] },
          { id: 'q7', t: 'ASCII', type: 'mcq', q: 'In ASCII, "A" is 65. What is "C"?', options: ['66', '67', '68', '99'], answer: 1, explain: 'Letters are in order: A 65, B 66, C 67.' },
          { id: 'q8', t: 'Images', type: 'blanks', q: 'Answer about bitmap images.', blanks: [{ label: 'Colours with 2 bits per pixel', a: '4' }, { label: 'Bits for a 4 × 4 image, 1 bit per pixel', a: '16' }], explain: '2 bits: 00, 01, 10, 11 = 4 colours. 4 × 4 = 16 pixels × 1 bit.' },
          { id: 'q9', t: 'Logic gates', type: 'table', q: 'Complete the truth table for A AND B.', cols: ['A', 'B', 'Q'], rows: [['0', '0', { a: '0' }], ['0', '1', { a: '0' }], ['1', '0', { a: '0' }], ['1', '1', { a: '1' }]], explain: 'AND is 1 only when both inputs are 1.' },
          { id: 'q10', t: 'AI and automation', type: 'tf', q: 'Image recognition is an example of artificial intelligence.', answer: true, explain: 'The computer learns from many example pictures to recognise objects or faces.' },
        ],
      },
    ],
  },
];
