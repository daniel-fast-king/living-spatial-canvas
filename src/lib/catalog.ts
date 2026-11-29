export const subjects = [
  { name: 'Physics', emoji: '⚛️', topic: 'Motion & forces' },
  { name: 'Math', emoji: '➗', topic: 'Functions & calculus' },
  { name: 'Logic', emoji: '🧩', topic: 'Reasoning & arguments' },
  { name: 'English', emoji: '📖', topic: 'Language & writing' },
  { name: 'Geography', emoji: '🌍', topic: 'Earth & environment' },
  { name: 'Psychology', emoji: '🧠', topic: 'Mind & behaviour' },
] as const;
export const examYears = [2012, 2013, 2014, 2015, 2016, 2017] as const;
export const questions = [
  { text: 'An object moves 20 metres in 4 seconds. What is its average speed?', options: ['5 m/s', '16 m/s', '24 m/s', '80 m/s'], answer: 0, why: 'Average speed = distance ÷ time. 20 ÷ 4 = 5 m/s.' },
  { text: 'Which quantity has both magnitude and direction?', options: ['Time', 'Mass', 'Velocity', 'Temperature'], answer: 2, why: 'Velocity is a vector: it tells us both how fast and in which direction an object moves.' },
  { text: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 1, why: 'Force is measured in newtons (N). One newton is one kg·m/s².' },
] as const;
export function scoreAnswers(answers: number[]) {
  return questions.reduce((score, question, i) => score + (answers[i] === question.answer ? 1 : 0), 0);
}
