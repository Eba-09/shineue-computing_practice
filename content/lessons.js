// Lessons for grades 6–8, 2026–2027. Built from "computing_2026-2027_lesson_plan_4-8.md" (updated 2026-12-09).
// Calendar: week 1 starts 2026-08-31; lessons on Wednesday and Friday. Holidays: week 10 (6th grade has
// lessons that week), weeks 18–20, week 30 (6th grade has lessons that week).
// Fields: id (keep unique and stable — progress and slide links are stored by id), no (null = not numbered),
// date = YYYY-MM-DD (null = shown only when the teacher picks it), term, unit, pages, obj (Cambridge objectives),
// kind: 'exam' | 'self', draft: true = suggested by book order, not yet confirmed by the teacher.
const lessons = [
 {
  "id": "g6-1",
  "grade": 6,
  "no": 1,
  "title": "Flowcharts",
  "unit": "1.1 Flowcharts",
  "date": "2026-09-02",
  "term": 1
 },
 {
  "id": "g6-2",
  "grade": 6,
  "no": 2,
  "title": "Storing data",
  "unit": "1.1 Flowcharts",
  "date": "2026-09-04",
  "term": 1
 },
 {
  "id": "g6-3",
  "grade": 6,
  "no": 3,
  "title": "Editing and correcting flowchart",
  "unit": "1.1 Flowcharts",
  "date": "2026-09-09",
  "term": 1
 },
 {
  "id": "g6-4",
  "grade": 6,
  "no": 4,
  "title": "Changes",
  "unit": "1.1 Flowcharts",
  "date": "2026-09-11",
  "term": 1
 },
 {
  "id": "g6-5",
  "grade": 6,
  "no": 5,
  "title": "Create a flowchart",
  "unit": "1.1 Flowcharts",
  "date": "2026-09-16",
  "term": 1
 },
 {
  "id": "g6-6",
  "grade": 6,
  "no": 6,
  "title": "Unit test",
  "unit": "1.1 Flowcharts",
  "date": "2026-09-18",
  "term": 1,
  "kind": "exam"
 },
 {
  "id": "g6-7",
  "grade": 6,
  "no": 7,
  "title": "Selection statements",
  "unit": "1.2 Selection and logic",
  "date": "2026-09-23",
  "term": 1
 },
 {
  "id": "g6-8",
  "grade": 6,
  "no": 8,
  "title": "Practical task",
  "unit": "1.2 Selection and logic",
  "date": "2026-09-25",
  "term": 1
 },
 {
  "id": "g6-9",
  "grade": 6,
  "no": 9,
  "title": "Comparison operators",
  "unit": "1.2 Selection and logic",
  "date": "2026-09-30",
  "term": 1
 },
 {
  "id": "g6-10",
  "grade": 6,
  "no": 10,
  "title": "Working on Flowgorithm",
  "unit": "1.2 Selection and logic",
  "date": "2026-10-02",
  "term": 1
 },
 {
  "id": "g6-11",
  "grade": 6,
  "no": 11,
  "title": "Boolean logic",
  "unit": "1.2 Selection and logic",
  "date": "2026-10-07",
  "term": 1
 },
 {
  "id": "g6-12",
  "grade": 6,
  "no": 12,
  "title": "Practical task",
  "unit": "1.2 Selection and logic",
  "date": "2026-10-09",
  "term": 1
 },
 {
  "id": "g6-13",
  "grade": 6,
  "no": 13,
  "title": "Pattern recognition",
  "unit": "1.3 Pattern recognition, sub-routines",
  "date": "2026-10-14",
  "term": 1
 },
 {
  "id": "g6-14",
  "grade": 6,
  "no": 14,
  "title": "Practical task",
  "unit": "1.3 Pattern recognition, sub-routines",
  "date": "2026-10-16",
  "term": 1
 },
 {
  "id": "g6-15",
  "grade": 6,
  "no": 15,
  "title": "Sub-routines on Flowgorithm",
  "unit": "1.3 Pattern recognition, sub-routines",
  "date": "2026-10-21",
  "term": 1
 },
 {
  "id": "g6-16",
  "grade": 6,
  "no": 16,
  "title": "Бие даалт — 10 бодлого",
  "unit": "1.3 Pattern recognition, sub-routines",
  "date": "2026-10-23",
  "term": 1,
  "kind": "self"
 },
 {
  "id": "g6-17",
  "grade": 6,
  "no": 17,
  "title": "Flowchart бататгал",
  "unit": "1.1–1.3",
  "date": "2026-10-28",
  "term": 1
 },
 {
  "id": "g6-18",
  "grade": 6,
  "no": 18,
  "title": "I улирлын шалгалт",
  "unit": "",
  "date": "2026-10-30",
  "term": 1,
  "kind": "exam"
 },
 {
  "id": "g6-19",
  "grade": 6,
  "no": 19,
  "title": "Text based language",
  "unit": "1.4 Text-based programming",
  "date": "2026-11-04",
  "term": 2
 },
 {
  "id": "g6-20",
  "grade": 6,
  "no": 20,
  "title": "print function",
  "unit": "1.4 Text-based programming",
  "date": "2026-11-06",
  "term": 2
 },
 {
  "id": "g6-21",
  "grade": 6,
  "no": 21,
  "title": "Variables and assignment",
  "unit": "1.5 Python programming",
  "date": "2026-11-11",
  "term": 2
 },
 {
  "id": "g6-22",
  "grade": 6,
  "no": 22,
  "title": "Changing the value in a variable",
  "unit": "1.5 Python programming",
  "date": "2026-11-13",
  "term": 2
 },
 {
  "id": "g6-23",
  "grade": 6,
  "no": 23,
  "title": "Variables and output",
  "unit": "1.5 Python programming",
  "date": "2026-11-18",
  "term": 2
 },
 {
  "id": "g6-24",
  "grade": 6,
  "no": 24,
  "title": "Data types in Python",
  "unit": "1.5 Python programming",
  "date": "2026-11-20",
  "term": 2
 },
 {
  "id": "g6-25",
  "grade": 6,
  "no": 25,
  "title": "Input in Python — бататгал",
  "unit": "1.5 Python programming",
  "date": "2026-11-25",
  "term": 2
 },
 {
  "id": "g6-26",
  "grade": 6,
  "no": 26,
  "title": "Common errors",
  "unit": "1.5 Python programming",
  "date": "2026-11-27",
  "term": 2
 },
 {
  "id": "g6-27",
  "grade": 6,
  "no": 27,
  "title": "Practical task",
  "unit": "1.5 Python programming",
  "date": "2026-12-02",
  "term": 2
 },
 {
  "id": "g6-28",
  "grade": 6,
  "no": 28,
  "title": "Нэгж шалгалт",
  "unit": "1.5 Python programming",
  "date": "2026-12-04",
  "term": 2,
  "kind": "exam"
 },
 {
  "id": "g6-29",
  "grade": 6,
  "no": 29,
  "title": "Prototypes and Project Plans",
  "unit": "1.6 Software development and testing",
  "date": "2026-12-09",
  "term": 2,
  "obj": "7P.06 · 7P.07"
 },
 {
  "id": "g6-30",
  "grade": 6,
  "no": 30,
  "title": "Test Plans and Debugging",
  "unit": "1.6 Software development and testing",
  "date": "2026-12-11",
  "term": 2,
  "obj": "7P.08 · 7P.10"
 },
 {
  "id": "g6-31",
  "grade": 6,
  "no": 31,
  "title": "II улирлын шалгалт (эхний 10 мин сэргээлт)",
  "unit": "",
  "date": "2026-12-16",
  "term": 2,
  "kind": "exam"
 },
 {
  "id": "g6-32",
  "grade": 6,
  "no": 32,
  "title": "Нөөц цаг — шалгалтын үр дүн задлах / 1.7 micro:bit-ийн эхлэл",
  "unit": "1.7 Physical computing",
  "date": "2026-12-18",
  "term": 2,
  "obj": "7P.11"
 },
 {
  "id": "g6-33",
  "grade": 6,
  "no": 33,
  "title": "micro:bit basics",
  "unit": "1.7 Physical computing",
  "date": "2027-01-20",
  "term": 3,
  "obj": "7P.11"
 },
 {
  "id": "g6-34",
  "grade": 6,
  "no": 34,
  "title": "micro:bit — multiple inputs and outputs",
  "unit": "1.7 Physical computing",
  "date": "2027-01-22",
  "term": 3,
  "obj": "7P.11"
 },
 {
  "id": "g6-35",
  "grade": 6,
  "no": 35,
  "title": "micro:bit — practical task",
  "unit": "1.7 Physical computing",
  "date": "2027-01-27",
  "term": 3,
  "obj": "7P.11"
 },
 {
  "id": "g6-36",
  "grade": 6,
  "no": 36,
  "title": "Spreadsheets — formulas, SUM, AVERAGE",
  "unit": "2.1 Spreadsheets",
  "date": "2027-01-29",
  "term": 3,
  "obj": "7MD.03"
 },
 {
  "id": "g6-37",
  "grade": 6,
  "no": 37,
  "title": "Conditional formatting",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-03",
  "term": 3,
  "obj": "7MD.03"
 },
 {
  "id": "g6-38",
  "grade": 6,
  "no": 38,
  "title": "Conditional formatting — several rules",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-05",
  "term": 3,
  "obj": "7MD.03"
 },
 {
  "id": "g6-39",
  "grade": 6,
  "no": 39,
  "title": "Spreadsheets — practical task",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-10",
  "term": 3,
  "obj": "7MD.03"
 },
 {
  "id": "g6-40",
  "grade": 6,
  "no": 40,
  "title": "Models and simulators",
  "unit": "2.2 Modelling",
  "date": "2027-02-12",
  "term": 3,
  "obj": "7MD.01 · 7MD.07"
 },
 {
  "id": "g6-41",
  "grade": 6,
  "no": 41,
  "title": "Data in different industries",
  "unit": "2.2 Modelling",
  "date": "2027-02-17",
  "term": 3,
  "obj": "7MD.01 · 7MD.07"
 },
 {
  "id": "g6-42",
  "grade": 6,
  "no": 42,
  "title": "Modelling — practical task",
  "unit": "2.2 Modelling",
  "date": "2027-02-19",
  "term": 3,
  "obj": "7MD.01 · 7MD.07"
 },
 {
  "id": "g6-43",
  "grade": 6,
  "no": 43,
  "title": "Tables, records and fields",
  "unit": "2.3 Databases",
  "date": "2027-02-24",
  "term": 3,
  "obj": "7MD.04–06"
 },
 {
  "id": "g6-44",
  "grade": 6,
  "no": 44,
  "title": "Primary key",
  "unit": "2.3 Databases",
  "date": "2027-02-26",
  "term": 3,
  "obj": "7MD.04–06"
 },
 {
  "id": "g6-45",
  "grade": 6,
  "no": 45,
  "title": "Queries with one criterion",
  "unit": "2.3 Databases",
  "date": "2027-03-03",
  "term": 3,
  "obj": "7MD.04–06"
 },
 {
  "id": "g6-46",
  "grade": 6,
  "no": 46,
  "title": "Queries with < > <= >=",
  "unit": "2.3 Databases",
  "date": "2027-03-05",
  "term": 3,
  "obj": "7MD.04–06"
 },
 {
  "id": "g6-47",
  "grade": 6,
  "no": 47,
  "title": "Databases — practical task",
  "unit": "2.3 Databases",
  "date": "2027-03-10",
  "term": 3,
  "obj": "7MD.04–06"
 },
 {
  "id": "g6-48",
  "grade": 6,
  "no": 48,
  "title": "Evaluating a data capture form",
  "unit": "2.4 Data collection",
  "date": "2027-03-12",
  "term": 3,
  "obj": "7MD.02"
 },
 {
  "id": "g6-49",
  "grade": 6,
  "no": 49,
  "title": "Check your progress 2 — бататгал",
  "unit": "",
  "date": "2027-03-17",
  "term": 3
 },
 {
  "id": "g6-50",
  "grade": 6,
  "no": 50,
  "title": "III улирлын шалгалт",
  "unit": "",
  "date": "2027-03-19",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g6-51",
  "grade": 6,
  "no": 51,
  "title": "URL and IP address",
  "unit": "3.1 Accessing websites",
  "date": "2027-03-24",
  "term": 3,
  "obj": "7DC.01 · 7DC.02"
 },
 {
  "id": "g6-52",
  "grade": 6,
  "no": 52,
  "title": "DNS",
  "unit": "3.1 Accessing websites",
  "date": "2027-03-26",
  "term": 3,
  "obj": "7DC.01 · 7DC.02"
 },
 {
  "id": "g6-53",
  "grade": 6,
  "no": 53,
  "title": "Types of network",
  "unit": "3.2 Types of network",
  "date": "2027-03-31",
  "term": 4
 },
 {
  "id": "g6-54",
  "grade": 6,
  "no": 54,
  "title": "Types of network — бататгал",
  "unit": "3.2 Types of network",
  "date": "2027-04-02",
  "term": 4
 },
 {
  "id": "g6-55",
  "grade": 6,
  "no": 55,
  "title": "Errors in data",
  "unit": "3.3 Data transmission",
  "date": "2027-04-07",
  "term": 4
 },
 {
  "id": "g6-56",
  "grade": 6,
  "no": 56,
  "title": "Encrypting data",
  "unit": "3.3 Data transmission",
  "date": "2027-04-09",
  "term": 4
 },
 {
  "id": "g6-57",
  "grade": 6,
  "no": 57,
  "title": "Data transmission — бататгал",
  "unit": "3.3 Data transmission",
  "date": "2027-04-14",
  "term": 4
 },
 {
  "id": "g6-58",
  "grade": 6,
  "no": 58,
  "title": "Computer design",
  "unit": "4.1 Computer design · 4.2 Types of software",
  "date": "2027-04-16",
  "term": 4
 },
 {
  "id": "g6-59",
  "grade": 6,
  "no": 59,
  "title": "Types of software",
  "unit": "4.1 Computer design · 4.2 Types of software",
  "date": "2027-04-21",
  "term": 4
 },
 {
  "id": "g6-60",
  "grade": 6,
  "no": 60,
  "title": "Computer systems — бататгал",
  "unit": "4.1 Computer design · 4.2 Types of software",
  "date": "2027-04-23",
  "term": 4
 },
 {
  "id": "g6-61",
  "grade": 6,
  "no": 61,
  "title": "Binary numbers",
  "unit": "4.3 Data representation",
  "date": "2027-04-28",
  "term": 4
 },
 {
  "id": "g6-62",
  "grade": 6,
  "no": 62,
  "title": "Binary to denary",
  "unit": "4.3 Data representation",
  "date": "2027-04-30",
  "term": 4
 },
 {
  "id": "g6-63",
  "grade": 6,
  "no": 63,
  "title": "Bitmap images",
  "unit": "4.3 Data representation",
  "date": "2027-05-05",
  "term": 4
 },
 {
  "id": "g6-64",
  "grade": 6,
  "no": 64,
  "title": "Data representation — бататгал",
  "unit": "4.3 Data representation",
  "date": "2027-05-07",
  "term": 4
 },
 {
  "id": "g6-65",
  "grade": 6,
  "no": 65,
  "title": "AND, OR, NOT",
  "unit": "4.4 Logic gates",
  "date": "2027-05-12",
  "term": 4
 },
 {
  "id": "g6-66",
  "grade": 6,
  "no": 66,
  "title": "Truth tables",
  "unit": "4.4 Logic gates",
  "date": "2027-05-14",
  "term": 4
 },
 {
  "id": "g6-67",
  "grade": 6,
  "no": 67,
  "title": "Logic gates — бататгал",
  "unit": "4.4 Logic gates",
  "date": "2027-05-19",
  "term": 4
 },
 {
  "id": "g6-68",
  "grade": 6,
  "no": 68,
  "title": "Automation",
  "unit": "4.5 Automation and AI",
  "date": "2027-05-21",
  "term": 4
 },
 {
  "id": "g6-69",
  "grade": 6,
  "no": 69,
  "title": "Using AI",
  "unit": "4.5 Automation and AI",
  "date": "2027-05-26",
  "term": 4
 },
 {
  "id": "g6-70",
  "grade": 6,
  "no": 70,
  "title": "Жилийн эцсийн шалгалт",
  "unit": "",
  "date": "2027-05-28",
  "term": 4,
  "kind": "exam"
 },
 {
  "id": "g7-1",
  "grade": 7,
  "no": 1,
  "title": "Pseudocode — INPUT and OUTPUT",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-02",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-2",
  "grade": 7,
  "no": 2,
  "title": "Pseudocode — practice",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-04",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-3",
  "grade": 7,
  "no": 3,
  "title": "Pseudocode — practical task",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-09",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-4",
  "grade": 7,
  "no": 4,
  "title": "Selection — IF and ELSE",
  "unit": "1.2 Selection in pseudocode",
  "date": "2026-09-11",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-5",
  "grade": 7,
  "no": 5,
  "title": "AND, OR, NOT",
  "unit": "1.2 Selection in pseudocode",
  "date": "2026-09-16",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-6",
  "grade": 7,
  "no": 6,
  "title": "Selection — practice",
  "unit": "1.2 Selection in pseudocode",
  "date": "2026-09-18",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-7",
  "grade": 7,
  "no": 7,
  "title": "Linear search",
  "unit": "1.3 Searching algorithms",
  "date": "2026-09-23",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-8",
  "grade": 7,
  "no": 8,
  "title": "Linear search — practice",
  "unit": "1.3 Searching algorithms",
  "date": "2026-09-25",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-9",
  "grade": 7,
  "no": 9,
  "title": "if / elif / else in Python",
  "unit": "1.4 Conditional statements",
  "date": "2026-09-30",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-10",
  "grade": 7,
  "no": 10,
  "title": "Conditional statements — practice",
  "unit": "1.4 Conditional statements",
  "date": "2026-10-02",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-11",
  "grade": 7,
  "no": 11,
  "title": "Conditional statements — practical task",
  "unit": "1.4 Conditional statements",
  "date": "2026-10-07",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-12",
  "grade": 7,
  "no": 12,
  "title": "Conditional statements — бататгал",
  "unit": "1.4 Conditional statements",
  "date": "2026-10-09",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-13",
  "grade": 7,
  "no": 13,
  "title": "Integer, real, string, Boolean",
  "unit": "1.5 Data in text-based programs",
  "date": "2026-10-14",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-14",
  "grade": 7,
  "no": 14,
  "title": "Converting data — int(), str()",
  "unit": "1.5 Data in text-based programs",
  "date": "2026-10-16",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-15",
  "grade": 7,
  "no": 15,
  "title": "Data in programs — practice",
  "unit": "1.5 Data in text-based programs",
  "date": "2026-10-21",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-16",
  "grade": 7,
  "no": 16,
  "title": "Data in programs — practical task",
  "unit": "1.5 Data in text-based programs",
  "date": "2026-10-23",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-17",
  "grade": 7,
  "no": 17,
  "title": "Unit 1.1–1.5 давтлага",
  "unit": "",
  "date": "2026-10-28",
  "term": 1,
  "draft": true
 },
 {
  "id": "g7-18",
  "grade": 7,
  "no": 18,
  "title": "I улирлын шалгалт",
  "unit": "",
  "date": "2026-10-30",
  "term": 1,
  "kind": "exam"
 },
 {
  "id": "g7-19",
  "grade": 7,
  "no": 19,
  "title": "Sub-routines",
  "unit": "1.6 Sub-routines",
  "date": "2026-11-11",
  "term": 2
 },
 {
  "id": "g7-20",
  "grade": 7,
  "no": 20,
  "title": "Library programs",
  "unit": "1.6 Sub-routines",
  "date": "2026-11-13",
  "term": 2
 },
 {
  "id": "g7-21",
  "grade": 7,
  "no": 21,
  "title": "Practical task",
  "unit": "1.6 Sub-routines",
  "date": "2026-11-18",
  "term": 2
 },
 {
  "id": "g7-22",
  "grade": 7,
  "no": 22,
  "title": "Decomposition",
  "unit": "1.7 Decomposition",
  "date": "2026-11-20",
  "term": 2
 },
 {
  "id": "g7-23",
  "grade": 7,
  "no": 23,
  "title": "Development and testing",
  "unit": "Development and testing",
  "date": "2026-11-25",
  "term": 2
 },
 {
  "id": "g7-24",
  "grade": 7,
  "no": 24,
  "title": "Development and testing (үргэлжлэл)",
  "unit": "Development and testing",
  "date": "2026-11-27",
  "term": 2
 },
 {
  "id": "g7-25",
  "grade": 7,
  "no": 25,
  "title": "Physical computing",
  "unit": "1.8 Physical computing",
  "date": "2026-12-02",
  "term": 2
 },
 {
  "id": "g7-26",
  "grade": 7,
  "no": 26,
  "title": "Physical computing (үргэлжлэл)",
  "unit": "1.8 Physical computing",
  "date": "2026-12-04",
  "term": 2
 },
 {
  "id": "g7-27",
  "grade": 7,
  "no": 27,
  "title": "Two devices — radio",
  "unit": "1.8 Physical computing",
  "date": "2026-12-09",
  "term": 2
 },
 {
  "id": "g7-28",
  "grade": 7,
  "no": 28,
  "title": "Catch up and review — Unit 1 давтлага",
  "unit": "Unit 1",
  "date": "2026-12-11",
  "term": 2
 },
 {
  "id": "g7-29",
  "grade": 7,
  "no": 29,
  "title": "Quiz project — бүтээх ба тестлэх",
  "unit": "Unit 1",
  "date": "2026-12-16",
  "term": 2,
  "pages": "ГД: 7term2_revision_worksheet"
 },
 {
  "id": "g7-30",
  "grade": 7,
  "no": 30,
  "title": "II улирлын шалгалт",
  "unit": "",
  "date": "2026-12-18",
  "term": 2,
  "kind": "exam"
 },
 {
  "id": "g7-31",
  "grade": 7,
  "no": 31,
  "title": "Бие даалт",
  "unit": "",
  "date": "2026-12-23",
  "term": 2,
  "kind": "self"
 },
 {
  "id": "g7-32",
  "grade": 7,
  "no": 32,
  "title": "Бие даалт",
  "unit": "",
  "date": "2026-12-25",
  "term": 2,
  "kind": "self"
 },
 {
  "id": "g7-33",
  "grade": 7,
  "no": 33,
  "title": "Models and Simulators — purpose, key features, data",
  "unit": "Unit 2 Managing data",
  "date": "2027-01-20",
  "term": 3,
  "pages": "p. 198–205",
  "obj": "8MD.01"
 },
 {
  "id": "g7-34",
  "grade": 7,
  "no": 34,
  "title": "Exploring a simulator — practical",
  "unit": "Unit 2 Managing data",
  "date": "2027-01-22",
  "term": 3,
  "pages": "p. 205–206",
  "obj": "8MD.01"
 },
 {
  "id": "g7-35",
  "grade": 7,
  "no": 35,
  "title": "Spreadsheet models and what-if analysis",
  "unit": "Unit 2 Managing data",
  "date": "2027-01-27",
  "term": 3,
  "pages": "p. 206–208",
  "obj": "8MD.03"
 },
 {
  "id": "g7-36",
  "grade": 7,
  "no": 36,
  "title": "The goal seek tool",
  "unit": "Unit 2 Managing data",
  "date": "2027-01-29",
  "term": 3,
  "pages": "p. 209–212",
  "obj": "8MD.03"
 },
 {
  "id": "g7-37",
  "grade": 7,
  "no": 37,
  "title": "Data for an Application — data collection, suitability",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-03",
  "term": 3,
  "pages": "p. 214–217",
  "obj": "8MD.07 · 8MD.04"
 },
 {
  "id": "g7-38",
  "grade": 7,
  "no": 38,
  "title": "Validation checks — presence, length, range",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-05",
  "term": 3,
  "pages": "p. 218–221",
  "obj": "8MD.05"
 },
 {
  "id": "g7-t3-self",
  "grade": 7,
  "no": null,
  "title": "Бие даалт (2 цаг)",
  "unit": "",
  "date": "2027-02-10",
  "term": 3,
  "kind": "self"
 },
 {
  "id": "g7-39",
  "grade": 7,
  "no": 39,
  "title": "Data collection forms",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-17",
  "term": 3,
  "pages": "p. 222–223",
  "obj": "8MD.02"
 },
 {
  "id": "g7-40",
  "grade": 7,
  "no": 40,
  "title": "Adding validation to a form",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-19",
  "term": 3,
  "pages": "p. 223–224",
  "obj": "8MD.02 · 8MD.05"
 },
 {
  "id": "g7-41",
  "grade": 7,
  "no": 41,
  "title": "Evaluating a database",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-24",
  "term": 3,
  "pages": "p. 225–228",
  "obj": "8MD.06"
 },
 {
  "id": "g7-t3-mid",
  "grade": 7,
  "no": null,
  "title": "Хөндлөнгийн шалгалт",
  "unit": "",
  "date": "2027-02-26",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g7-42",
  "grade": 7,
  "no": 42,
  "title": "Unit 2 practical task — podcast",
  "unit": "Unit 2 Managing data",
  "date": "2027-03-03",
  "term": 3,
  "pages": "p. 229–230"
 },
 {
  "id": "g7-43",
  "grade": 7,
  "no": 43,
  "title": "Unit 2 practical task — дуусгаж танилцуулах",
  "unit": "Unit 2 Managing data",
  "date": "2027-03-05",
  "term": 3,
  "pages": "p. 229–230"
 },
 {
  "id": "g7-44",
  "grade": 7,
  "no": 44,
  "title": "Revision — Unit 1",
  "unit": "",
  "date": "2027-03-10",
  "term": 3
 },
 {
  "id": "g7-45",
  "grade": 7,
  "no": 45,
  "title": "Revision — Unit 2 + шалгалтын бэлтгэл",
  "unit": "",
  "date": "2027-03-12",
  "term": 3
 },
 {
  "id": "g7-t3exam",
  "grade": 7,
  "no": null,
  "title": "III улирлын шалгалт + дүн (2 цаг)",
  "unit": "",
  "date": "2027-03-17",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g7-46",
  "grade": 7,
  "no": 46,
  "title": "Types of network — PAN, LAN, WAN",
  "unit": "Unit 3 Networks",
  "date": "2027-03-31",
  "term": 4,
  "pages": "p. 231–237",
  "obj": "8DC.01"
 },
 {
  "id": "g7-47",
  "grade": 7,
  "no": 47,
  "title": "Copper cables and fibre optic cables",
  "unit": "Unit 3 Networks",
  "date": "2027-04-02",
  "term": 4,
  "pages": "p. 238–241",
  "obj": "8DC.02"
 },
 {
  "id": "g7-48",
  "grade": 7,
  "no": 48,
  "title": "Wired and wireless connections",
  "unit": "Unit 3 Networks",
  "date": "2027-04-07",
  "term": 4,
  "pages": "p. 242–244",
  "obj": "8DC.03"
 },
 {
  "id": "g7-49",
  "grade": 7,
  "no": 49,
  "title": "Echo checks",
  "unit": "Unit 3 Networks",
  "date": "2027-04-09",
  "term": 4,
  "pages": "p. 245–248",
  "obj": "8DC.04"
 },
 {
  "id": "g7-50",
  "grade": 7,
  "no": 50,
  "title": "Firewalls, antivirus and antispyware",
  "unit": "Unit 3 Networks",
  "date": "2027-04-14",
  "term": 4,
  "pages": "p. 249–254",
  "obj": "8DC.05 · 8DC.06"
 },
 {
  "id": "g7-51",
  "grade": 7,
  "no": 51,
  "title": "Unit 3 practical task — infographic",
  "unit": "Unit 3 Networks",
  "date": "2027-04-16",
  "term": 4,
  "pages": "p. 254–255"
 },
 {
  "id": "g7-52",
  "grade": 7,
  "no": 52,
  "title": "Primary memory — RAM and ROM",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-21",
  "term": 4,
  "pages": "p. 256–261",
  "obj": "8CS.07"
 },
 {
  "id": "g7-t4-mid",
  "grade": 7,
  "no": null,
  "title": "Хөндлөнгийн шалгалт",
  "unit": "",
  "date": "2027-04-23",
  "term": 4,
  "kind": "exam"
 },
 {
  "id": "g7-53",
  "grade": 7,
  "no": 53,
  "title": "Types of software — operating systems, utility programs",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-28",
  "term": 4,
  "pages": "p. 262–268",
  "obj": "8CS.01 · 8CS.02"
 },
 {
  "id": "g7-54",
  "grade": 7,
  "no": 54,
  "title": "Binary and denary — converting",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-30",
  "term": 4,
  "pages": "p. 269–272",
  "obj": "8CS.05"
 },
 {
  "id": "g7-55",
  "grade": 7,
  "no": 55,
  "title": "Binary and denary — practice",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-05",
  "term": 4,
  "pages": "p. 271–272",
  "obj": "8CS.05"
 },
 {
  "id": "g7-56",
  "grade": 7,
  "no": 56,
  "title": "The ASCII character set",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-07",
  "term": 4,
  "pages": "p. 273–275",
  "obj": "8CS.03"
 },
 {
  "id": "g7-57",
  "grade": 7,
  "no": 57,
  "title": "Data compression",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-12",
  "term": 4,
  "pages": "p. 276–278",
  "obj": "8CS.04"
 },
 {
  "id": "g7-58",
  "grade": 7,
  "no": 58,
  "title": "Logic gates and truth tables — NOT, AND, OR",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-14",
  "term": 4,
  "pages": "p. 279–283",
  "obj": "8CS.06"
 },
 {
  "id": "g7-59",
  "grade": 7,
  "no": 59,
  "title": "Machine learning and augmented reality",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-19",
  "term": 4,
  "pages": "p. 284–290",
  "obj": "8CS.08 · 8CS.09"
 },
 {
  "id": "g7-60",
  "grade": 7,
  "no": 60,
  "title": "Autonomous programming and AI in robotics",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-21",
  "term": 4,
  "pages": "p. 291–298",
  "obj": "8CS.10"
 },
 {
  "id": "g7-61",
  "grade": 7,
  "no": 61,
  "title": "Revision — Unit 3 ба Unit 4",
  "unit": "",
  "date": "2027-05-26",
  "term": 4
 },
 {
  "id": "g7-62",
  "grade": 7,
  "no": 62,
  "title": "Revision — I–III улирал, шалгалтын бэлтгэл",
  "unit": "",
  "date": "2027-05-28",
  "term": 4
 },
 {
  "id": "g7-t4exam",
  "grade": 7,
  "no": null,
  "title": "IV улирлын шалгалт + дүн (2 цаг)",
  "unit": "",
  "date": "2027-06-02",
  "term": 4,
  "kind": "exam"
 },
 {
  "id": "g7-x13",
  "grade": 7,
  "no": null,
  "title": "Practical task: The compass program (elif)",
  "unit": "1.4 Conditional statements · Programming task 1.12",
  "date": null,
  "term": 1
 },
 {
  "id": "g7-x14",
  "grade": 7,
  "no": null,
  "title": "Practical task: Moving a character (elif)",
  "unit": "1.4 Conditional statements · Programming task 1.13",
  "date": null,
  "term": 1
 },
 {
  "id": "g8-1",
  "grade": 8,
  "no": 1,
  "title": "Pseudocode structure",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-02",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-2",
  "grade": 8,
  "no": 2,
  "title": "Pseudocode structure — practice",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-04",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-3",
  "grade": 8,
  "no": 3,
  "title": "Selection and ELSEIF",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-09",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-4",
  "grade": 8,
  "no": 4,
  "title": "Selection and ELSEIF — practice",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-11",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-5",
  "grade": 8,
  "no": 5,
  "title": "Logic operators",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-16",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-6",
  "grade": 8,
  "no": 6,
  "title": "Logic operators — practice",
  "unit": "1.1 Pseudocode",
  "date": "2026-09-18",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-7",
  "grade": 8,
  "no": 7,
  "title": "Count-controlled loops",
  "unit": "1.2 Iteration",
  "date": "2026-09-23",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-8",
  "grade": 8,
  "no": 8,
  "title": "Count-controlled loops — practice",
  "unit": "1.2 Iteration",
  "date": "2026-09-25",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-9",
  "grade": 8,
  "no": 9,
  "title": "Count-controlled loops — practical task",
  "unit": "1.2 Iteration",
  "date": "2026-09-30",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-10",
  "grade": 8,
  "no": 10,
  "title": "Count-controlled loops — бататгал",
  "unit": "1.2 Iteration",
  "date": "2026-10-02",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-11",
  "grade": 8,
  "no": 11,
  "title": "Totals — accumulator",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-07",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-12",
  "grade": 8,
  "no": 12,
  "title": "Totals — accumulator practice",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-09",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-13",
  "grade": 8,
  "no": 13,
  "title": "Creating algorithms",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-14",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-14",
  "grade": 8,
  "no": 14,
  "title": "Creating algorithms — practice",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-16",
  "term": 1,
  "draft": true
 },
 {
  "id": "g8-15",
  "grade": 8,
  "no": 15,
  "title": "IF…THEN…ELSE inside a sub-routine",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-21",
  "term": 1
 },
 {
  "id": "g8-16",
  "grade": 8,
  "no": 16,
  "title": "FOR loop inside a sub-routine",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-23",
  "term": 1
 },
 {
  "id": "g8-17",
  "grade": 8,
  "no": 17,
  "title": "Predefined sub-routines · бататгал (Questions 1.4)",
  "unit": "1.3 Creating algorithms",
  "date": "2026-10-28",
  "term": 1
 },
 {
  "id": "g8-18",
  "grade": 8,
  "no": 18,
  "title": "I улирлын шалгалт",
  "unit": "",
  "date": "2026-10-30",
  "term": 1,
  "kind": "exam"
 },
 {
  "id": "g8-19",
  "grade": 8,
  "no": 19,
  "title": "Pseudocode notation — NEXT count, ←, &",
  "unit": "1.3 Creating algorithms",
  "date": "2026-11-11",
  "term": 2
 },
 {
  "id": "g8-20",
  "grade": 8,
  "no": 20,
  "title": "Using sub-routines",
  "unit": "1.3 Creating algorithms",
  "date": "2026-11-13",
  "term": 2,
  "pages": "PT 1.18, Questions 1.4"
 },
 {
  "id": "g8-21",
  "grade": 8,
  "no": 21,
  "title": "Pseudocode to Python",
  "unit": "1.4 Loops in text-based programming",
  "date": "2026-11-18",
  "term": 2,
  "pages": "p. 80–81",
  "obj": "9CT.03 · 9CT.01"
 },
 {
  "id": "g8-22",
  "grade": 8,
  "no": 22,
  "title": "Selection in Python",
  "unit": "1.4 Loops in text-based programming",
  "date": "2026-11-20",
  "term": 2,
  "pages": "p. 80–81",
  "obj": "9CT.01 · 9CT.03"
 },
 {
  "id": "g8-23",
  "grade": 8,
  "no": 23,
  "title": "FOR IN RANGE (type 1) — range(n)",
  "unit": "1.4 Loops in text-based programming",
  "date": "2026-11-25",
  "term": 2,
  "pages": "p. 81–83",
  "obj": "9CT.06 · 9CT.02"
 },
 {
  "id": "g8-24",
  "grade": 8,
  "no": 24,
  "title": "FOR IN RANGE (type 2) — range(start, end)",
  "unit": "1.4 Loops in text-based programming",
  "date": "2026-11-27",
  "term": 2,
  "pages": "p. 84–85",
  "obj": "9CT.06 · 9CT.02"
 },
 {
  "id": "g8-25",
  "grade": 8,
  "no": 25,
  "title": "Loops in practice",
  "unit": "1.4 Loops in text-based programming",
  "date": "2026-12-02",
  "term": 2,
  "pages": "p. 85–86",
  "obj": "9CT.06 · 9CT.09"
 },
 {
  "id": "g8-26",
  "grade": 8,
  "no": 26,
  "title": "Topic 1.4 revision + Unit test 1",
  "unit": "1.4 Loops in text-based programming",
  "date": "2026-12-04",
  "term": 2,
  "kind": "exam"
 },
 {
  "id": "g8-27",
  "grade": 8,
  "no": 27,
  "title": "Data types",
  "unit": "1.5 Programming with data",
  "date": "2026-12-09",
  "term": 2,
  "pages": "p. 89–93",
  "obj": "9CT.03"
 },
 {
  "id": "g8-28",
  "grade": 8,
  "no": 28,
  "title": "String index",
  "unit": "1.5 Programming with data",
  "date": "2026-12-11",
  "term": 2,
  "pages": "p. 94–97",
  "obj": "9CT.03"
 },
 {
  "id": "g8-29",
  "grade": 8,
  "no": 29,
  "title": "String functions — len(), upper(), lower()",
  "unit": "1.5 Programming with data",
  "date": "2026-12-16",
  "term": 2,
  "pages": "p. 98–104",
  "obj": "9P.05"
 },
 {
  "id": "g8-30",
  "grade": 8,
  "no": 30,
  "title": "II улирлын шалгалт",
  "unit": "",
  "date": "2026-12-18",
  "term": 2,
  "kind": "exam"
 },
 {
  "id": "g8-31",
  "grade": 8,
  "no": 31,
  "title": "Бие даалт (Topic 1.4–1.5)",
  "unit": "",
  "date": "2026-12-23",
  "term": 2,
  "kind": "self"
 },
 {
  "id": "g8-32",
  "grade": 8,
  "no": 32,
  "title": "Бие даалт (Topic 1.4–1.5)",
  "unit": "",
  "date": "2026-12-25",
  "term": 2,
  "kind": "self"
 },
 {
  "id": "g8-33",
  "grade": 8,
  "no": 33,
  "title": "Arrays — list, [ ], index, .append()",
  "unit": "1.6 Arrays · 1.7 Testing",
  "date": "2027-01-20",
  "term": 3,
  "obj": "9P.01 · 9P.04"
 },
 {
  "id": "g8-34",
  "grade": 8,
  "no": 34,
  "title": "Looping through an array",
  "unit": "1.6 Arrays · 1.7 Testing",
  "date": "2027-01-22",
  "term": 3,
  "obj": "9P.04 · 9CT.09"
 },
 {
  "id": "g8-35",
  "grade": 8,
  "no": 35,
  "title": "Linear search · binary search",
  "unit": "1.6 Arrays · 1.7 Testing",
  "date": "2027-01-27",
  "term": 3,
  "obj": "9CT.05 · 9CT.08"
 },
 {
  "id": "g8-36",
  "grade": 8,
  "no": 36,
  "title": "Test data, test plan · error types, trace table",
  "unit": "1.6 Arrays · 1.7 Testing",
  "date": "2027-01-29",
  "term": 3,
  "obj": "9P.08–9P.11"
 },
 {
  "id": "g8-37",
  "grade": 8,
  "no": 37,
  "title": "Models and What-if",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-03",
  "term": 3,
  "obj": "9MD.01"
 },
 {
  "id": "g8-38",
  "grade": 8,
  "no": 38,
  "title": "The IF function",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-05",
  "term": 3,
  "obj": "9MD.02"
 },
 {
  "id": "g8-39",
  "grade": 8,
  "no": 39,
  "title": "Spreadsheets (үргэлжлэл) · 1",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-10",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-40",
  "grade": 8,
  "no": 40,
  "title": "Spreadsheets (үргэлжлэл) · 2",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-12",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-41",
  "grade": 8,
  "no": 41,
  "title": "Spreadsheets (үргэлжлэл) · 3",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-17",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-42",
  "grade": 8,
  "no": 42,
  "title": "Spreadsheets (үргэлжлэл) · 4",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-19",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-43",
  "grade": 8,
  "no": 43,
  "title": "Spreadsheets (үргэлжлэл) · 5",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-24",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-44",
  "grade": 8,
  "no": 44,
  "title": "Spreadsheets (үргэлжлэл) · 6",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-26",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-45",
  "grade": 8,
  "no": 45,
  "title": "Spreadsheets (үргэлжлэл) · 7",
  "unit": "2.1 Spreadsheets",
  "date": "2027-03-03",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-46",
  "grade": 8,
  "no": 46,
  "title": "Spreadsheets (үргэлжлэл) · 8",
  "unit": "2.1 Spreadsheets",
  "date": "2027-03-05",
  "term": 3,
  "obj": "9MD.01–04 · 9P.06 · 9P.07"
 },
 {
  "id": "g8-47",
  "grade": 8,
  "no": 47,
  "title": "Databases — introduction",
  "unit": "2.2 Databases",
  "date": "2027-03-10",
  "term": 3,
  "obj": "9MD.05"
 },
 {
  "id": "g8-48",
  "grade": 8,
  "no": 48,
  "title": "Databases — introduction (үргэлжлэл)",
  "unit": "2.2 Databases",
  "date": "2027-03-12",
  "term": 3,
  "obj": "9MD.05"
 },
 {
  "id": "g8-t3exam",
  "grade": 8,
  "no": null,
  "title": "III улирлын шалгалт",
  "unit": "",
  "date": "2027-03-17",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g8-49",
  "grade": 8,
  "no": 49,
  "title": "Relational databases",
  "unit": "2.2 Databases",
  "date": "2027-03-31",
  "term": 4,
  "obj": "9MD.05"
 },
 {
  "id": "g8-50",
  "grade": 8,
  "no": 50,
  "title": "Relational databases — practice",
  "unit": "2.2 Databases",
  "date": "2027-04-02",
  "term": 4,
  "obj": "9MD.05"
 },
 {
  "id": "g8-51",
  "grade": 8,
  "no": 51,
  "title": "Linking tables",
  "unit": "2.2 Databases",
  "date": "2027-04-07",
  "term": 4,
  "obj": "9MD.05"
 },
 {
  "id": "g8-52",
  "grade": 8,
  "no": 52,
  "title": "Linking tables — practice",
  "unit": "2.2 Databases",
  "date": "2027-04-09",
  "term": 4,
  "obj": "9MD.05"
 },
 {
  "id": "g8-53",
  "grade": 8,
  "no": 53,
  "title": "Complex searches",
  "unit": "2.2 Databases",
  "date": "2027-04-14",
  "term": 4,
  "obj": "9MD.05"
 },
 {
  "id": "g8-54",
  "grade": 8,
  "no": 54,
  "title": "Databases — practical task",
  "unit": "2.2 Databases",
  "date": "2027-04-16",
  "term": 4,
  "obj": "9MD.05"
 },
 {
  "id": "g8-55",
  "grade": 8,
  "no": 55,
  "title": "Network topologies",
  "unit": "Networks",
  "date": "2027-04-21",
  "term": 4
 },
 {
  "id": "g8-56",
  "grade": 8,
  "no": 56,
  "title": "Network topologies — бататгал",
  "unit": "Networks",
  "date": "2027-04-23",
  "term": 4
 },
 {
  "id": "g8-57",
  "grade": 8,
  "no": 57,
  "title": "Data transmission",
  "unit": "Networks",
  "date": "2027-04-28",
  "term": 4
 },
 {
  "id": "g8-58",
  "grade": 8,
  "no": 58,
  "title": "Data transmission — бататгал",
  "unit": "Networks",
  "date": "2027-04-30",
  "term": 4
 },
 {
  "id": "g8-59",
  "grade": 8,
  "no": 59,
  "title": "Computer systems · 1",
  "unit": "Computer systems",
  "date": "2027-05-05",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-60",
  "grade": 8,
  "no": 60,
  "title": "Computer systems · 2",
  "unit": "Computer systems",
  "date": "2027-05-07",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-61",
  "grade": 8,
  "no": 61,
  "title": "Computer systems · 3",
  "unit": "Computer systems",
  "date": "2027-05-12",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-62",
  "grade": 8,
  "no": 62,
  "title": "Computer systems · 4",
  "unit": "Computer systems",
  "date": "2027-05-14",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-63",
  "grade": 8,
  "no": 63,
  "title": "Computer systems · 5",
  "unit": "Computer systems",
  "date": "2027-05-19",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-64",
  "grade": 8,
  "no": 64,
  "title": "Computer systems · 6",
  "unit": "Computer systems",
  "date": "2027-05-21",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-65",
  "grade": 8,
  "no": 65,
  "title": "Computer systems · 7",
  "unit": "Computer systems",
  "date": "2027-05-26",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-66",
  "grade": 8,
  "no": 66,
  "title": "Computer systems · 8",
  "unit": "Computer systems",
  "date": "2027-05-28",
  "term": 4,
  "obj": "9CS.01–9CS.11"
 },
 {
  "id": "g8-t4exam",
  "grade": 8,
  "no": null,
  "title": "Жилийн эцсийн шалгалт",
  "unit": "",
  "date": "2027-06-02",
  "term": 4,
  "kind": "exam"
 }
];

export default lessons;
