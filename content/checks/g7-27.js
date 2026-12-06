// Grade 7 · Lesson 27 · Two devices — radio (1.8 Physical computing, micro:bit)
const check = {
  lessonId: 'g7-27',
  questions: [
    {
      id: 'q1',
      type: 'mcq',
      q: 'Two micro:bits send messages to each other. What do they use?',
      options: ['A USB cable', 'Radio signals', 'The internet', 'Bluetooth headphones'],
      answer: 1,
      explain: 'micro:bits have a built-in radio. They can send short messages to other micro:bits nearby without wires.',
    },
    {
      id: 'q2',
      type: 'tf',
      q: 'Two micro:bits must be on the same radio group to receive each other’s messages.',
      answer: true,
      explain: 'A micro:bit only listens to its own group. Different groups = the message is ignored.',
    },
    {
      id: 'q3',
      type: 'match',
      q: 'Match each word to its meaning.',
      pairs: [
        ['Sender', 'The device that sends the message'],
        ['Receiver', 'The device that gets the message'],
        ['Group', 'A number that both devices must share'],
      ],
      explain: 'One micro:bit sends, the other receives, and both use the same group number.',
    },
    {
      id: 'q4',
      type: 'mcq',
      q: 'Micro:bit A uses group 5. Micro:bit B uses group 7. A sends "Hi". What happens?',
      options: ['B shows "Hi"', 'B shows nothing', 'B shows an error', 'A and B both show "Hi"'],
      answer: 1,
      explain: 'B only listens to group 7, so it ignores messages on group 5.',
    },
    {
      id: 'q5',
      type: 'mcq',
      q: 'In MicroPython, which line sends the text "hello"?',
      code: 'import radio\nradio.on()',
      options: ['radio.receive("hello")', 'radio.send("hello")', 'display.show("hello")', 'print("hello")'],
      answer: 1,
      explain: 'radio.send() sends a message. radio.receive() gets one. display.show() only shows it on the same micro:bit.',
    },
    {
      id: 'q6',
      type: 'text',
      kind: 'code',
      q: 'Complete the line so this micro:bit uses radio group 1.',
      code: 'radio.config(group=___)',
      accept: ['1'],
      explain: 'radio.config(group=1) sets the group. The other micro:bit must use group 1 too.',
    },
    {
      id: 'q7',
      type: 'mcq',
      q: 'What does radio.receive() give when no message has arrived?',
      options: ['An empty string ""', 'None', '0', 'An error'],
      answer: 1,
      explain: 'It gives None. That is why programs check: if message: … before using it.',
    },
    {
      id: 'q8',
      type: 'tf',
      q: 'The receiving micro:bit must keep checking for messages inside a loop.',
      answer: true,
      explain: 'A message can arrive at any time, so the receiver checks again and again in a while True: loop.',
    },
  ],
};
export default check;
