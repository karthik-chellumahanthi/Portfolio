export const PERSONAL_INFO = {
  fullName: 'Chellumahanthi Karthik',
  displayName: 'Karthik Ch',
  email: 'karthikch834@gmail.com',
  phone: '+918121407838',
  location: 'Andhra Pradesh, India',
  github: 'https://github.com/karthik-chellumahanthi',
  linkedin: 'https://linkedin.com/in/chellumahanthi-karthik-0a290b292',
  resume: '/chellumahanthi-karthik-resume.pdf',
};

export const notesDownloads = '50+';

export const featuredProjects = [
  {
    id: 'notes',
    title: 'Student Notes',
    label: 'Google Play',
    description: 'An Android app for finding course notes, reading PDFs offline and tracking grades and attendance.',
    stack: ['Flutter', 'Firebase', 'Cloudflare R2'],
    url: 'https://play.google.com/store/apps/details?id=com.karthik.studentnotes',
    details: [
      'I built Student Notes so students could go straight from their semester and subject to the unit they need. They can download a PDF before class and read it without a connection.',
      'I store the PDFs in Cloudflare R2 and keep their course information in Firestore. The app uses Hive and AES-256 encryption for offline storage.',
      'I published the app under KC App Labs on Google Play. It now has ' + notesDownloads + ' downloads.',
    ],
    demo: 'Try app demo',
  },
  {
    id: 'mentor',
    title: 'CodeMentor AI',
    label: 'AI developer tools',
    description: 'A Python and Java tutor that uses local documentation to explain code, debug errors and suggest tests on your computer.',
    stack: ['React', 'FastAPI', 'Ollama', 'ChromaDB'],
    url: PERSONAL_INFO.github + '/Codementor-AI',
    details: [
      'Students can ask CodeMentor to explain a function, find a bug, review a change or write tests. Their code stays on their computer.',
      'FastAPI searches Python and Java documentation in ChromaDB. LangChain combines relevant passages with recent messages and attached code. Ollama runs Qwen2.5 Coder locally and streams the answer back to React.',
      'For follow-up questions, the tutor can reuse the last attachment in that conversation. Learners can inspect the retrieved sources or practise with a scored quiz.',
    ],
    demo: 'Try debugging',
  },
  {
    id: 'hostel',
    title: 'Hostel Management System',
    label: 'Full-stack team project',
    description: 'A shared portal for residents and staff. I built the login and authentication flow, feedback tracking, notifications and fee statements.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    url: 'https://github.com/Bindusri2294/Hostel-and-resource-management-system',
    details: [
      'Our team built a shared portal for room assignments, student records and everyday requests.',
      'My work covered the login screen, authentication, feedback, notifications and fees. Residents can filter their submissions by status, search their reports and see when an administrator updates a request.',
      'I also built the fee view so a resident can find outstanding statements, check due dates and review recorded payments for each bill.',
    ],
    demo: 'Tour the portal',
  },
];

export const sideProjects = [
  {
    id: 'typenova',
    title: 'TypeNova',
    label: 'Live website',
    description: 'A typing site I built in my spare time. Practise touch typing, play Word Rain Arcade and compete in weekly leagues.',
    stack: ['JavaScript', 'Firebase', 'Chart.js', 'Vite'],
    url: 'https://typenova.in/',
    details: [
      'I built TypeNova to make typing practice more fun. Choose a timed test, a word count, a quote or Zen mode and see your speed and accuracy as you type.',
      'Typing Academy adapts the letters you practise and shows which finger to use. In Word Rain Arcade, you type falling words before they reach the bottom of the screen.',
      'Weekly leagues and all-time leaderboards track speed typing and Word Rain scores separately.',
    ],
    demo: 'Try a 15s test',
  },
  {
    id: 'study',
    title: 'StudyPal AI',
    label: 'Study tools',
    description: 'A learning companion that turns PDFs into summaries, flashcards and interactive quizzes.',
    stack: ['React', 'Vite', 'Google AI SDK'],
    url: PERSONAL_INFO.github + '/Studypal-AI',
    details: [
      'I built StudyPal to turn reading material into active practice. Students can parse a PDF in the browser, then use the Google AI SDK to generate summaries, flashcards and quizzes.',
      'The chat and mock interview modes let learners practise explaining what they have read.',
    ],
    demo: 'Project details',
  },
];

export type Project = (typeof featuredProjects | typeof sideProjects)[number];
