export const USERS = [
  {
    id: 1,
    name: 'Marko Petrovic',
    email: 'marko@student.edu',
    password: 'student123',
    role: 'student',
    studentId: '20230042',
    faculty: 'Computer Science',
    year: '3rd Year',
    group: 'CS-3B',
  },
  {
    id: 2,
    name: 'Prof. Ana Kovac',
    email: 'admin@uni.edu',
    password: 'admin123',
    role: 'admin',
    studentId: 'ADMIN',
    faculty: 'Administration',
    year: '—',
    group: '—',
  },
];

export const EXAMS_INIT = [
  { id: 1, subject: 'Mathematics', date: '2026-03-10', time: '09:00', room: 'A-201', type: 'midterm', color: '#6C63FF' },
  { id: 2, subject: 'Physics', date: '2026-03-14', time: '11:00', room: 'B-105', type: 'final', color: '#FF6584' },
  { id: 3, subject: 'Web Development', date: '2026-03-18', time: '14:00', room: 'Lab-3', type: 'practical', color: '#43C6AC' },
  { id: 4, subject: 'Algorithms', date: '2026-03-22', time: '10:00', room: 'A-301', type: 'midterm', color: '#F7971E' },
  { id: 5, subject: 'Database Systems', date: '2026-04-03', time: '13:00', room: 'B-204', type: 'final', color: '#6C63FF' },
];

export const MESSAGES_INIT = [
  {
    id: 1,
    title: 'Exam schedule updated!',
    body: 'The Mathematics midterm has been moved to room A-201. Please note the updated location on your calendars.',
    date: 'Today',
    read: false,
    important: false,
    author: 'Admin',
  },
  {
    id: 2,
    title: 'Library hours extended',
    body: 'During exam period, the library will be open until midnight. Quiet study zones are available on floors 2-4.',
    date: 'Yesterday',
    read: true,
    important: true,
    author: 'Admin',
  },
  {
    id: 3,
    title: 'Scholarship applications open',
    body: 'The 2026 merit scholarship applications are now open. Deadline is April 15th.',
    date: 'Mar 1',
    read: true,
    important: false,
    author: 'Admin',
  },
  {
    id: 4,
    title: 'Campus WiFi maintenance',
    body: 'Scheduled maintenance on Saturday 6AM-10AM. Plan accordingly.',
    date: 'Feb 28',
    read: true,
    important: false,
    author: 'Admin',
  },
];

export const POLLS_INIT = [
  {
    id: 1,
    question: 'When should we schedule the group project presentation?',
    options: [
      { id: 'a', text: 'March 20 (Friday)', votes: 12 },
      { id: 'b', text: 'March 24 (Tuesday)', votes: 8 },
      { id: 'c', text: 'March 27 (Friday)', votes: 5 },
    ],
    deadline: 'March 8, 2026',
    voted: null,
    totalVotes: 25,
    closed: false,
  },
  {
    id: 2,
    question: 'Preferred format for final exam review session?',
    options: [
      { id: 'a', text: 'In-person Q&A', votes: 18 },
      { id: 'b', text: 'Online video call', votes: 14 },
      { id: 'c', text: 'Written study guide', votes: 7 },
    ],
    deadline: 'March 5, 2026',
    voted: 'a',
    totalVotes: 39,
    closed: true,
    winner: 'a',
  },
];

export const TODOS_INIT = [
  { id: 1, text: 'Submit Math assignment', done: false, priority: 'high' },
  { id: 2, text: 'Read Physics chapter 7', done: false, priority: 'medium' },
  { id: 3, text: 'Form study group for Algorithms', done: true, priority: 'low' },
  { id: 4, text: 'Book library room for Thursday', done: false, priority: 'medium' },
];
