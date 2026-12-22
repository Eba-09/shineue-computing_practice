// Lessons for grades 6–8, 2026–2027. Built from "computing_2026-2027_lesson_plan_4-8.md" (updated 2026-12-09; terms 3–4 from the per-grade plans of 2026-12-22).
// Calendar: week 1 starts 2026-08-31; lessons on Wednesday and Friday. Holidays: week 10 (6th grade has
// lessons that week), weeks 18–20, week 30 (6th grade has lessons that week), week 40 for 6th grade.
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
  "title": "micro:bit basics — outputs and inputs",
  "unit": "1.7 Physical computing",
  "date": "2027-01-20",
  "term": 3,
  "pages": "p. 111–121",
  "obj": "7P.11"
 },
 {
  "id": "g6-34",
  "grade": 6,
  "no": 34,
  "title": "Variables, selection and loops on the micro:bit",
  "unit": "1.7 Physical computing",
  "date": "2027-01-22",
  "term": 3,
  "pages": "p. 121–133",
  "obj": "7P.11"
 },
 {
  "id": "g6-35",
  "grade": 6,
  "no": 35,
  "title": "Multiple inputs and outputs — practical",
  "unit": "1.7 Physical computing",
  "date": "2027-01-27",
  "term": 3,
  "pages": "p. 137–141",
  "obj": "7P.11"
 },
 {
  "id": "g6-36",
  "grade": 6,
  "no": 36,
  "title": "Conditional formatting — conditions and rules",
  "unit": "2.1 Spreadsheets",
  "date": "2027-01-29",
  "term": 3,
  "pages": "p. 147–154",
  "obj": "7MD.03"
 },
 {
  "id": "g6-37",
  "grade": 6,
  "no": 37,
  "title": "Formatting from another cell · editing rules",
  "unit": "2.1 Spreadsheets",
  "date": "2027-02-03",
  "term": 3,
  "pages": "p. 155–158",
  "obj": "7MD.03"
 },
 {
  "id": "g6-38",
  "grade": 6,
  "no": 38,
  "title": "Models and spreadsheet models",
  "unit": "2.2 Modelling",
  "date": "2027-02-05",
  "term": 3,
  "pages": "p. 159–162",
  "obj": "7MD.01"
 },
 {
  "id": "g6-39",
  "grade": 6,
  "no": 39,
  "title": "Bike loan model — formulas and functions",
  "unit": "2.2 Modelling",
  "date": "2027-02-10",
  "term": 3,
  "pages": "p. 163–169",
  "obj": "7MD.01"
 },
 {
  "id": "g6-40",
  "grade": 6,
  "no": 40,
  "title": "Simulators — health, manufacturing, retail",
  "unit": "2.2 Modelling",
  "date": "2027-02-12",
  "term": 3,
  "pages": "p. 169–175",
  "obj": "7MD.07"
 },
 {
  "id": "g6-41",
  "grade": 6,
  "no": 41,
  "title": "Tables, fields, records and primary keys",
  "unit": "2.3 Databases",
  "date": "2027-02-17",
  "term": 3,
  "pages": "p. 176–180",
  "obj": "7MD.04"
 },
 {
  "id": "g6-42",
  "grade": 6,
  "no": 42,
  "title": "Setting a primary key (Access)",
  "unit": "2.3 Databases",
  "date": "2027-02-19",
  "term": 3,
  "pages": "p. 181–182",
  "obj": "7MD.05"
 },
 {
  "id": "g6-43",
  "grade": 6,
  "no": 43,
  "title": "Queries — one criterion",
  "unit": "2.3 Databases",
  "date": "2027-02-24",
  "term": 3,
  "pages": "p. 182–185",
  "obj": "7MD.06"
 },
 {
  "id": "g6-44",
  "grade": 6,
  "no": 44,
  "title": "Queries — < > <= >= and text searches",
  "unit": "2.3 Databases",
  "date": "2027-02-26",
  "term": 3,
  "pages": "p. 186–188",
  "obj": "7MD.06"
 },
 {
  "id": "g6-45",
  "grade": 6,
  "no": 45,
  "title": "Class database — practical",
  "unit": "2.3 Databases",
  "date": "2027-03-03",
  "term": 3,
  "pages": "p. 189",
  "obj": "7MD.04–06"
 },
 {
  "id": "g6-46",
  "grade": 6,
  "no": 46,
  "title": "Evaluating and improving a data capture form",
  "unit": "2.4 Data capture forms",
  "date": "2027-03-05",
  "term": 3,
  "pages": "p. 191–198",
  "obj": "7MD.02"
 },
 {
  "id": "g6-47",
  "grade": 6,
  "no": 47,
  "title": "Tennis club project — tasks 1 and 2",
  "unit": "Unit 2 project",
  "date": "2027-03-10",
  "term": 3,
  "pages": "p. 199–200",
  "obj": "7MD.03 · 7MD.01"
 },
 {
  "id": "g6-48",
  "grade": 6,
  "no": 48,
  "title": "Tennis club project — task 3 and presentation",
  "unit": "Unit 2 project",
  "date": "2027-03-12",
  "term": 3,
  "pages": "p. 200",
  "obj": "7MD.06"
 },
 {
  "id": "g6-49",
  "grade": 6,
  "no": 49,
  "title": "Check your progress 2 — бататгал",
  "unit": "Unit 2",
  "date": "2027-03-17",
  "term": 3,
  "pages": "p. 201–202"
 },
 {
  "id": "g6-50",
  "grade": 6,
  "no": 50,
  "title": "Шалгалтын бэлтгэл — бататгал",
  "unit": "Unit 2",
  "date": "2027-03-19",
  "term": 3,
  "pages": "p. 146–202"
 },
 {
  "id": "g6-51",
  "grade": 6,
  "no": 51,
  "title": "III улирлын шалгалт",
  "unit": "1.7 · Unit 2",
  "date": "2027-03-24",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g6-52",
  "grade": 6,
  "no": 52,
  "title": "Нөөц цаг — дүн задлах",
  "unit": "",
  "date": "2027-03-26",
  "term": 3
 },
 {
  "id": "g6-53",
  "grade": 6,
  "no": 53,
  "title": "URLs and IP addresses",
  "unit": "3.1 Accessing websites",
  "date": "2027-03-31",
  "term": 4,
  "pages": "p. 203–208",
  "obj": "7DC.01"
 },
 {
  "id": "g6-54",
  "grade": 6,
  "no": 54,
  "title": "DNS and secure websites",
  "unit": "3.1 Accessing websites",
  "date": "2027-04-02",
  "term": 4,
  "pages": "p. 208–213",
  "obj": "7DC.02 · 7DC.06"
 },
 {
  "id": "g6-55",
  "grade": 6,
  "no": 55,
  "title": "Wi-Fi — radio waves, WAP, WNIC, 2.4 and 5 GHz",
  "unit": "3.2 Wireless communication",
  "date": "2027-04-07",
  "term": 4,
  "pages": "p. 214–219",
  "obj": "7DC.03"
 },
 {
  "id": "g6-56",
  "grade": 6,
  "no": 56,
  "title": "Bluetooth and cellular — 3G, 4G, 5G",
  "unit": "3.2 Wireless communication",
  "date": "2027-04-09",
  "term": 4,
  "pages": "p. 219–225",
  "obj": "7DC.03"
 },
 {
  "id": "g6-57",
  "grade": 6,
  "no": 57,
  "title": "Transmission errors — surges, interference, crosstalk",
  "unit": "3.3 Data transmission",
  "date": "2027-04-14",
  "term": 4,
  "pages": "p. 226–230",
  "obj": "7DC.04"
 },
 {
  "id": "g6-58",
  "grade": 6,
  "no": 58,
  "title": "Encryption — Caesar cipher, encrypting files",
  "unit": "3.3 Data transmission",
  "date": "2027-04-16",
  "term": 4,
  "pages": "p. 230–233",
  "obj": "7DC.05"
 },
 {
  "id": "g6-59",
  "grade": 6,
  "no": 59,
  "title": "Evaluating the design of a device",
  "unit": "4.1 Computer design",
  "date": "2027-04-21",
  "term": 4,
  "pages": "p. 236–242",
  "obj": "7CS.01"
 },
 {
  "id": "g6-60",
  "grade": 6,
  "no": 60,
  "title": "Application software and system software",
  "unit": "4.2 Types of software",
  "date": "2027-04-23",
  "term": 4,
  "pages": "p. 243–248",
  "obj": "7CS.02"
 },
 {
  "id": "g6-61",
  "grade": 6,
  "no": 61,
  "title": "Denary and binary — converting",
  "unit": "4.3 Data representation",
  "date": "2027-04-28",
  "term": 4,
  "pages": "p. 249–252",
  "obj": "7CS.04 · 8CS.05"
 },
 {
  "id": "g6-62",
  "grade": 6,
  "no": 62,
  "title": "ASCII, Extended ASCII and Unicode",
  "unit": "4.3 Data representation",
  "date": "2027-04-30",
  "term": 4,
  "pages": "p. 252–254",
  "obj": "7CS.04 · 8CS.03"
 },
 {
  "id": "g6-63",
  "grade": 6,
  "no": 63,
  "title": "Images and sound — pixels, colour depth, sampling",
  "unit": "4.3 Data representation",
  "date": "2027-05-05",
  "term": 4,
  "pages": "p. 254–261",
  "obj": "7CS.03 · 9CS.05"
 },
 {
  "id": "g6-64",
  "grade": 6,
  "no": 64,
  "title": "NOT, OR, AND and truth tables",
  "unit": "4.4 Logic gates",
  "date": "2027-05-07",
  "term": 4,
  "pages": "p. 262–269",
  "obj": "7CS.05 · 8CS.06"
 },
 {
  "id": "g6-65",
  "grade": 6,
  "no": 65,
  "title": "The role of logic gates in circuits",
  "unit": "4.4 Logic gates",
  "date": "2027-05-12",
  "term": 4,
  "pages": "p. 269–270",
  "obj": "7CS.06"
 },
 {
  "id": "g6-66",
  "grade": 6,
  "no": 66,
  "title": "Artificial intelligence — image recognition, games",
  "unit": "4.5 Automation and AI",
  "date": "2027-05-14",
  "term": 4,
  "pages": "p. 271–280",
  "obj": "7CS.07 · 7CS.09"
 },
 {
  "id": "g6-67",
  "grade": 6,
  "no": 67,
  "title": "Automation — health, manufacturing, retail",
  "unit": "4.5 Automation and AI",
  "date": "2027-05-19",
  "term": 4,
  "pages": "p. 273–277",
  "obj": "7CS.08"
 },
 {
  "id": "g6-68",
  "grade": 6,
  "no": 68,
  "title": "Жилийн эцсийн давталт 1 — Unit 1 ба Unit 2",
  "unit": "Revision",
  "date": "2027-05-21",
  "term": 4,
  "pages": "p. 144–146, 201–202"
 },
 {
  "id": "g6-69",
  "grade": 6,
  "no": 69,
  "title": "Жилийн эцсийн давталт 2 — Unit 3 ба Unit 4",
  "unit": "Revision",
  "date": "2027-05-26",
  "term": 4,
  "pages": "p. 235, 283"
 },
 {
  "id": "g6-70",
  "grade": 6,
  "no": 70,
  "title": "Жилийн эцсийн хөндлөнгийн шалгалт",
  "unit": "Stage 7",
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
  "id": "g7-33",
  "grade": 7,
  "no": 33,
  "title": "Simulators — purpose, key features and data",
  "unit": "2.1 Modelling",
  "date": "2027-01-20",
  "term": 3,
  "pages": "p. 198–205",
  "obj": "8MD.01"
 },
 {
  "id": "g7-34",
  "grade": 7,
  "no": 34,
  "title": "Spreadsheet models and what-if analysis",
  "unit": "2.1 Modelling",
  "date": "2027-01-22",
  "term": 3,
  "pages": "p. 206–208",
  "obj": "8MD.03"
 },
 {
  "id": "g7-35",
  "grade": 7,
  "no": 35,
  "title": "The goal seek tool",
  "unit": "2.1 Modelling",
  "date": "2027-01-27",
  "term": 3,
  "pages": "p. 209–212",
  "obj": "8MD.03"
 },
 {
  "id": "g7-36",
  "grade": 7,
  "no": 36,
  "title": "Data collection — useful and missing data",
  "unit": "2.2 Data and databases",
  "date": "2027-01-29",
  "term": 3,
  "pages": "p. 214–217",
  "obj": "8MD.07 · 8MD.04"
 },
 {
  "id": "g7-37",
  "grade": 7,
  "no": 37,
  "title": "Validation checks — presence, length, range",
  "unit": "2.2 Data and databases",
  "date": "2027-02-03",
  "term": 3,
  "pages": "p. 217–221",
  "obj": "8MD.05"
 },
 {
  "id": "g7-38",
  "grade": 7,
  "no": 38,
  "title": "Data collection form with validation",
  "unit": "2.2 Data and databases",
  "date": "2027-02-05",
  "term": 3,
  "pages": "p. 222–224",
  "obj": "8MD.02 · 8MD.05"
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
  "title": "Evaluating a database",
  "unit": "2.2 Data and databases",
  "date": "2027-02-17",
  "term": 3,
  "pages": "p. 225–228",
  "obj": "8MD.06"
 },
 {
  "id": "g7-40",
  "grade": 7,
  "no": 40,
  "title": "Unit 2 practical task",
  "unit": "Unit 2 project",
  "date": "2027-02-19",
  "term": 3,
  "pages": "p. 229"
 },
 {
  "id": "g7-41",
  "grade": 7,
  "no": 41,
  "title": "Revision — pseudocode and selection",
  "unit": "Revision",
  "date": "2027-02-24",
  "term": 3,
  "obj": "8CT.01–8CT.03 · 8P.04"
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
  "title": "Revision — searching and AND, OR, NOT",
  "unit": "Revision",
  "date": "2027-03-03",
  "term": 3,
  "obj": "8CT.05 · 8CT.06 · 8P.06"
 },
 {
  "id": "g7-43",
  "grade": 7,
  "no": 43,
  "title": "Revision — data types and testing",
  "unit": "Revision",
  "date": "2027-03-05",
  "term": 3,
  "obj": "8P.02 · 8P.05 · 8P.08–8P.10"
 },
 {
  "id": "g7-44",
  "grade": 7,
  "no": 44,
  "title": "Revision — Unit 2 (Check your progress 2)",
  "unit": "Revision",
  "date": "2027-03-10",
  "term": 3,
  "pages": "p. 230"
 },
 {
  "id": "g7-45",
  "grade": 7,
  "no": 45,
  "title": "Шалгалтын бэлтгэл",
  "unit": "Revision",
  "date": "2027-03-12",
  "term": 3
 },
 {
  "id": "g7-t3exam",
  "grade": 7,
  "no": null,
  "title": "III улирлын шалгалт + дүн (2 цаг)",
  "unit": "Unit 2 · Unit 1",
  "date": "2027-03-17",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g7-46",
  "grade": 7,
  "no": 46,
  "title": "Types of network — PAN, LAN, WAN",
  "unit": "3.1 Types of network",
  "date": "2027-03-31",
  "term": 4,
  "pages": "p. 231–237",
  "obj": "8DC.01"
 },
 {
  "id": "g7-47",
  "grade": 7,
  "no": 47,
  "title": "Copper, fibre optic, wired and wireless",
  "unit": "3.1 Types of network",
  "date": "2027-04-02",
  "term": 4,
  "pages": "p. 238–244",
  "obj": "8DC.02 · 8DC.03"
 },
 {
  "id": "g7-48",
  "grade": 7,
  "no": 48,
  "title": "Echo checks",
  "unit": "3.2 Data transmission and security",
  "date": "2027-04-07",
  "term": 4,
  "pages": "p. 245–248",
  "obj": "8DC.04"
 },
 {
  "id": "g7-49",
  "grade": 7,
  "no": 49,
  "title": "Firewalls, antivirus and antispyware",
  "unit": "3.2 Data transmission and security",
  "date": "2027-04-09",
  "term": 4,
  "pages": "p. 249–254",
  "obj": "8DC.05 · 8DC.06"
 },
 {
  "id": "g7-50",
  "grade": 7,
  "no": 50,
  "title": "Primary memory — RAM and ROM",
  "unit": "4.1 Computer architectures",
  "date": "2027-04-14",
  "term": 4,
  "pages": "p. 256–261",
  "obj": "8CS.07"
 },
 {
  "id": "g7-51",
  "grade": 7,
  "no": 51,
  "title": "Types of software — OS and utility software",
  "unit": "4.2 Types of software",
  "date": "2027-04-16",
  "term": 4,
  "pages": "p. 262–268",
  "obj": "8CS.01 · 8CS.02"
 },
 {
  "id": "g7-52",
  "grade": 7,
  "no": 52,
  "title": "Converting denary and binary",
  "unit": "4.3 Data representation",
  "date": "2027-04-21",
  "term": 4,
  "pages": "p. 269–273",
  "obj": "8CS.05"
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
  "title": "The ASCII character set",
  "unit": "4.3 Data representation",
  "date": "2027-04-28",
  "term": 4,
  "pages": "p. 274–275",
  "obj": "8CS.03"
 },
 {
  "id": "g7-54",
  "grade": 7,
  "no": 54,
  "title": "Data compression",
  "unit": "4.3 Data representation",
  "date": "2027-04-30",
  "term": 4,
  "pages": "p. 276–278",
  "obj": "8CS.04"
 },
 {
  "id": "g7-55",
  "grade": 7,
  "no": 55,
  "title": "Logic gates and truth tables",
  "unit": "4.4 Logic gates",
  "date": "2027-05-05",
  "term": 4,
  "pages": "p. 279–283",
  "obj": "8CS.06"
 },
 {
  "id": "g7-56",
  "grade": 7,
  "no": 56,
  "title": "Machine learning",
  "unit": "4.5 Augmented reality and AI",
  "date": "2027-05-07",
  "term": 4,
  "pages": "p. 284–288",
  "obj": "8CS.08"
 },
 {
  "id": "g7-57",
  "grade": 7,
  "no": 57,
  "title": "Augmented reality and AI in robotics",
  "unit": "4.5 Augmented reality and AI",
  "date": "2027-05-12",
  "term": 4,
  "pages": "p. 289–298",
  "obj": "8CS.09 · 8CS.10"
 },
 {
  "id": "g7-58",
  "grade": 7,
  "no": 58,
  "title": "Revision — Unit 3 and Unit 4",
  "unit": "Revision",
  "date": "2027-05-14",
  "term": 4,
  "pages": "p. 255"
 },
 {
  "id": "g7-59",
  "grade": 7,
  "no": 59,
  "title": "Revision — Unit 1 programming (Python, data types)",
  "unit": "Revision",
  "date": "2027-05-19",
  "term": 4
 },
 {
  "id": "g7-60",
  "grade": 7,
  "no": 60,
  "title": "Revision — Unit 1 algorithms (pseudocode, searching)",
  "unit": "Revision",
  "date": "2027-05-21",
  "term": 4
 },
 {
  "id": "g7-61",
  "grade": 7,
  "no": 61,
  "title": "Revision — Unit 2",
  "unit": "Revision",
  "date": "2027-05-26",
  "term": 4,
  "pages": "p. 230"
 },
 {
  "id": "g7-62",
  "grade": 7,
  "no": 62,
  "title": "Жишиг шалгалт ба алдааны задлан",
  "unit": "Revision",
  "date": "2027-05-28",
  "term": 4
 },
 {
  "id": "g7-t4exam",
  "grade": 7,
  "no": null,
  "title": "Жилийн эцсийн хөндлөнгийн шалгалт + дүн (2 цаг)",
  "unit": "Stage 8",
  "date": "2027-06-02",
  "term": 4,
  "kind": "exam"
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
  "title": "Arrays — list, [ ], index",
  "unit": "Unit 1 Programming",
  "date": "2027-01-20",
  "term": 3,
  "pages": "p. 105–111",
  "obj": "9P.01 · 9P.04"
 },
 {
  "id": "g8-34",
  "grade": 8,
  "no": 34,
  "title": "Looping through an array · .append()",
  "unit": "Unit 1 Programming",
  "date": "2027-01-22",
  "term": 3,
  "pages": "p. 112–118",
  "obj": "9P.04 · 9CT.09"
 },
 {
  "id": "g8-35",
  "grade": 8,
  "no": 35,
  "title": "Searching and comparing algorithms — linear and binary",
  "unit": "Unit 1 Programming",
  "date": "2027-01-27",
  "term": 3,
  "pages": "p. 119–134",
  "obj": "9CT.05 · 9CT.08"
 },
 {
  "id": "g8-36",
  "grade": 8,
  "no": 36,
  "title": "Test data and test plans — normal, extreme, invalid",
  "unit": "Unit 1 Programming",
  "date": "2027-01-29",
  "term": 3,
  "pages": "p. 135–146",
  "obj": "9P.08 · 9P.09"
 },
 {
  "id": "g8-37",
  "grade": 8,
  "no": 37,
  "title": "Errors and trace tables — syntax, logic, runtime",
  "unit": "Unit 1 Programming",
  "date": "2027-02-03",
  "term": 3,
  "pages": "p. 147–154",
  "obj": "9P.10 · 9P.11"
 },
 {
  "id": "g8-38",
  "grade": 8,
  "no": 38,
  "title": "Iterative development on a prototype",
  "unit": "Unit 1 Programming",
  "date": "2027-02-05",
  "term": 3,
  "pages": "p. 155–167",
  "obj": "9P.06 · 9P.07 · 9P.12"
 },
 {
  "id": "g8-39",
  "grade": 8,
  "no": 39,
  "title": "Spreadsheets — the IF function",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-10",
  "term": 3,
  "obj": "9MD.02"
 },
 {
  "id": "g8-40",
  "grade": 8,
  "no": 40,
  "title": "MIN, MAX and COUNT",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-12",
  "term": 3,
  "obj": "9MD.02"
 },
 {
  "id": "g8-41",
  "grade": 8,
  "no": 41,
  "title": "Creating a spreadsheet model",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-17",
  "term": 3,
  "obj": "9MD.03"
 },
 {
  "id": "g8-42",
  "grade": 8,
  "no": 42,
  "title": "Spreadsheet model — practical",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-19",
  "term": 3,
  "obj": "9MD.03"
 },
 {
  "id": "g8-43",
  "grade": 8,
  "no": 43,
  "title": "Evaluating models and existing spreadsheets",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-24",
  "term": 3,
  "pages": "p. 209–216",
  "obj": "9MD.01 · 9MD.04"
 },
 {
  "id": "g8-44",
  "grade": 8,
  "no": 44,
  "title": "Relational databases — two linked tables",
  "unit": "Unit 2 Managing data",
  "date": "2027-02-26",
  "term": 3,
  "pages": "p. 217–230",
  "obj": "9MD.05"
 },
 {
  "id": "g8-45",
  "grade": 8,
  "no": 45,
  "title": "Building a relational database — practical",
  "unit": "Unit 2 Managing data",
  "date": "2027-03-03",
  "term": 3,
  "pages": "p. 231–240",
  "obj": "9MD.05"
 },
 {
  "id": "g8-46",
  "grade": 8,
  "no": 46,
  "title": "Complex searches — two or more criteria",
  "unit": "Unit 2 Managing data",
  "date": "2027-03-05",
  "term": 3,
  "pages": "p. 241–250",
  "obj": "9MD.06"
 },
 {
  "id": "g8-47",
  "grade": 8,
  "no": 47,
  "title": "Complex searches — practical · Big Data",
  "unit": "Unit 2 Managing data",
  "date": "2027-03-10",
  "term": 3,
  "pages": "p. 251–256",
  "obj": "9MD.07 · 9MD.08"
 },
 {
  "id": "g8-48",
  "grade": 8,
  "no": 48,
  "title": "Unit 1–2 давтлага · шалгалтын бэлтгэл",
  "unit": "Revision",
  "date": "2027-03-12",
  "term": 3
 },
 {
  "id": "g8-t3exam",
  "grade": 8,
  "no": null,
  "title": "III улирлын шалгалт",
  "unit": "Unit 1 · Unit 2",
  "date": "2027-03-17",
  "term": 3,
  "kind": "exam"
 },
 {
  "id": "g8-49",
  "grade": 8,
  "no": 49,
  "title": "Network topologies and scalability — bus, ring, star",
  "unit": "Unit 3 Networks",
  "date": "2027-03-31",
  "term": 4,
  "obj": "9DC.01 · 9DC.03"
 },
 {
  "id": "g8-50",
  "grade": 8,
  "no": 50,
  "title": "Protocols and network security — TCP/IP, HTTP",
  "unit": "Unit 3 Networks",
  "date": "2027-04-02",
  "term": 4,
  "obj": "9DC.02 · 9DC.05"
 },
 {
  "id": "g8-51",
  "grade": 8,
  "no": 51,
  "title": "Parity bits — parity grids",
  "unit": "Unit 3 Networks",
  "date": "2027-04-07",
  "term": 4,
  "obj": "9DC.04"
 },
 {
  "id": "g8-52",
  "grade": 8,
  "no": 52,
  "title": "Improving the design of digital devices",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-09",
  "term": 4,
  "obj": "9CS.01"
 },
 {
  "id": "g8-53",
  "grade": 8,
  "no": 53,
  "title": "Operating systems and utility programs",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-14",
  "term": 4,
  "obj": "9CS.02 · 9CS.03"
 },
 {
  "id": "g8-54",
  "grade": 8,
  "no": 54,
  "title": "Translators — compilers and interpreters",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-16",
  "term": 4,
  "obj": "9CS.04"
 },
 {
  "id": "g8-55",
  "grade": 8,
  "no": 55,
  "title": "Digitising sound and storage units",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-21",
  "term": 4,
  "obj": "9CS.05 · 9CS.06"
 },
 {
  "id": "g8-56",
  "grade": 8,
  "no": 56,
  "title": "Logic circuits — from expression to diagram",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-23",
  "term": 4,
  "obj": "9CS.07"
 },
 {
  "id": "g8-57",
  "grade": 8,
  "no": 57,
  "title": "Logic circuits — practical",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-28",
  "term": 4,
  "obj": "9CS.07"
 },
 {
  "id": "g8-58",
  "grade": 8,
  "no": 58,
  "title": "Stored instructions and the fetch-decode-execute cycle",
  "unit": "Unit 4 Computer systems",
  "date": "2027-04-30",
  "term": 4,
  "obj": "9CS.08 · 9CS.09"
 },
 {
  "id": "g8-59",
  "grade": 8,
  "no": 59,
  "title": "Machine learning and Industry 4.0",
  "unit": "Unit 4 Computer systems",
  "date": "2027-05-05",
  "term": 4,
  "obj": "9CS.10 · 9CS.11"
 },
 {
  "id": "g8-60",
  "grade": 8,
  "no": 60,
  "title": "Revision — Unit 3 and Unit 4",
  "unit": "Revision",
  "date": "2027-05-07",
  "term": 4
 },
 {
  "id": "g8-61",
  "grade": 8,
  "no": 61,
  "title": "Algorithms and pseudocode",
  "unit": "Checkpoint revision",
  "date": "2027-05-12",
  "term": 4,
  "obj": "Stage 7–9"
 },
 {
  "id": "g8-62",
  "grade": 8,
  "no": 62,
  "title": "Programming — Python, loops, strings, arrays",
  "unit": "Checkpoint revision",
  "date": "2027-05-14",
  "term": 4,
  "obj": "Stage 8–9"
 },
 {
  "id": "g8-63",
  "grade": 8,
  "no": 63,
  "title": "Testing and debugging — test plans, error types, trace tables",
  "unit": "Checkpoint revision",
  "date": "2027-05-19",
  "term": 4
 },
 {
  "id": "g8-64",
  "grade": 8,
  "no": 64,
  "title": "Managing data — spreadsheets, databases, models",
  "unit": "Checkpoint revision",
  "date": "2027-05-21",
  "term": 4
 },
 {
  "id": "g8-65",
  "grade": 8,
  "no": 65,
  "title": "Networks and computer systems",
  "unit": "Checkpoint revision",
  "date": "2027-05-26",
  "term": 4,
  "obj": "Stage 7–9"
 },
 {
  "id": "g8-66",
  "grade": 8,
  "no": 66,
  "title": "Timed practice paper",
  "unit": "Checkpoint revision",
  "date": "2027-05-28",
  "term": 4
 },
 {
  "id": "g8-t4exam",
  "grade": 8,
  "no": null,
  "title": "IV улирлын шалгалт",
  "unit": "Unit 3 · Unit 4",
  "date": "2027-06-02",
  "term": 4,
  "kind": "exam"
 }
];

export default lessons;
