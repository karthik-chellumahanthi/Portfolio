export const PERSONAL_INFO = {
  fullName: 'Chellumahanthi Karthik',
  displayName: 'Karthik Ch',
  email: 'karthikch834@gmail.com',
  phone: '+918121407838',
  location: 'Andhra Pradesh, India',
  github: 'https://github.com/karthik-chellumahanthi',
  linkedin: 'https://linkedin.com/in/chellumahanthi-karthik-0a290b292',
  resume: '/chellumahanthi-karthik-resume.pdf?v=cebc8c97',
};

export const notesDownloads = '50+';

type Sections = [heading: string, text: string][];

export type Project = {
  id: 'notes' | 'mentor' | 'hostel' | 'typenova';
  title: string;
  label: string;
  description: string;
  stack: string[];
  url: string;
  intro: string;
  features: Sections;
  technologies: Sections;
  demo: string;
};

export const featuredProjects: Project[] = [
  {
    id: 'notes',
    title: 'Student Notes',
    label: 'Google Play',
    description: 'Students can download PDFs, read offline, track attendance and calculate SGPA, CGPA and percentage.',
    stack: ['Flutter', 'Firebase', 'Cloudflare R2'],
    url: 'https://play.google.com/store/apps/details?id=com.karthik.studentnotes',
    intro: 'I built and published Student Notes under KC App Labs. It has ' + notesDownloads + ' downloads on Google Play.',
    features: [
      ['Course library', 'Browse by regulation, branch, semester and unit, or search for a subject.'],
      ['Offline reading', 'Download PDFs, check progress, read saved notes without a connection and revisit recent files.'],
      ['Grade calculators', 'Calculate credit-weighted SGPA and CGPA, convert CGPA to percentage and review past results. A scientific calculator handles longer expressions.'],
      ['Attendance tracker', 'Log present days, absences and holidays. Check your percentage and how many classes you need to reach 75%.'],
      ['Accounts and contributions', 'Sign in with Google or email. Submit notes or question papers, check review status, receive alerts and schedule daily study reminders.'],
    ],
    technologies: [
      ['Mobile app', 'Dart, Flutter, Provider and Material widgets'],
      ['Accounts and data', 'Firebase Authentication, Google Sign-In, Cloud Firestore and Cloud Functions'],
      ['File delivery', 'Cloudflare Workers issue signed URLs for R2 files. The app uses HTTP, file_picker and flutter_pdfview.'],
      ['Offline storage', 'AES-256 encryption, Flutter Secure Storage, SharedPreferences, path_provider and connectivity_plus'],
      ['Updates and alerts', 'Firebase Cloud Messaging, Remote Config and Flutter Local Notifications'],
      ['Calculations', 'math_expressions for scientific expressions and Dart for grade and attendance formulas'],
    ],
    demo: 'Try app demo',
  },
  {
    id: 'mentor',
    title: 'CodeMentor AI',
    label: 'AI developer tools',
    description: 'A Python and Java tutor that explains code, finds bugs and suggests tests using a local AI model.',
    stack: ['React', 'FastAPI', 'Ollama', 'ChromaDB'],
    url: PERSONAL_INFO.github + '/Codementor-AI',
    intro: 'I built a tutor that runs on a laptop. It searches local documentation and streams answers alongside the references it retrieved.',
    features: [
      ['Coding help', 'Choose Explain, Debug, Review or Write tests, or let Auto pick a mode from the question.'],
      ['Code and documents', 'Paste a snippet, attach source files, PDFs or Word documents, or dictate a question. Reuse attachments for follow-ups in the same chat.'],
      ['Practice', 'Take a scored Python or Java quiz, review missed answers or ask the local model for a quiz at your chosen difficulty.'],
      ['Chat workspace', 'Search and rename conversations, copy highlighted code, stop a reply, export Markdown and switch themes.'],
    ],
    technologies: [
      ['Interface', 'React, JavaScript, Vite, Tailwind CSS, React Markdown and React Syntax Highlighter'],
      ['API and streaming', 'Python, FastAPI, Uvicorn, Pydantic, HTTPX and server-sent events'],
      ['Local model', 'Ollama runs Qwen2.5 Coder 3B'],
      ['Retrieval', 'LangChain, ChromaDB and BGE-small embeddings via Hugging Face Sentence Transformers'],
      ['Document processing', 'Beautiful Soup, lxml, pypdf and python-docx'],
      ['Browser features', 'Local storage, Web Speech API and AbortController'],
    ],
    demo: 'Try debugging',
  },
  {
    id: 'hostel',
    title: 'Hostel Management System',
    label: 'Full-stack team project',
    description: 'A shared portal for residents and staff. I built the login screen, authentication, feedback, notifications and fee modules.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    url: PERSONAL_INFO.github + '/Hostel-and-resource-management-system',
    intro: 'I built the login screen and authentication flow, plus the feedback, notification and fee modules. Our team shared the work on the wider portal.',
    features: [
      ['Account access', 'Students and admins have separate views. Account recovery supports email verification codes and manual reset requests.'],
      ['Feedback', 'Submit a rating, message and photo. Search requests, filter by status and track progress. Admins can resolve or escalate reports.'],
      ['Notifications', 'Admins publish announcements. Residents can read alerts, mark them as read and follow updates to their requests.'],
      ['Fee statements', 'View invoices, deadlines, partial payments and overdue balances. Filter by year or status and review payment methods and receipt numbers.'],
      ['Shared team features', 'The portal also covers student records, rooms, allocations, attendance, profiles and analytics.'],
    ],
    technologies: [
      ['Interface', 'React, JavaScript, Vite, Tailwind CSS, React Router, Axios, Lucide and Radix UI'],
      ['Backend', 'Node.js, Express and REST APIs'],
      ['Database', 'MongoDB and Mongoose'],
      ['Authentication', 'JSON Web Tokens, bcryptjs, cookies and Nodemailer for email verification codes'],
      ['File uploads', 'Multer, Cloudflare R2 and the AWS S3 SDK'],
      ['Reporting', 'Recharts for analytics, SheetJS for spreadsheets and jsPDF for receipts'],
    ],
    demo: 'Tour the portal',
  },
];

export const sideProjects: Project[] = [
  {
    id: 'typenova',
    title: 'TypeNova',
    label: 'Live website',
    description: 'A typing site I built in my spare time. Practise touch typing, play Word Rain Arcade and compete in weekly leagues.',
    stack: ['JavaScript', 'Firebase', 'Chart.js', 'Vite'],
    url: 'https://typenova.in/',
    intro: 'I built TypeNova in my spare time to make typing practice more fun. The full site is live at typenova.in.',
    features: [
      ['Typing tests', 'Choose time, word count, quote or Zen mode. Add numbers and punctuation, then track words per minute and accuracy.'],
      ['Typing Academy', 'Practise new letters as you progress, follow finger placement guides and see which keys need work.'],
      ['Word Rain Arcade', 'Type falling words before they reach the line. Build combos, collect bonuses and protect your shields through each wave.'],
      ['Competition', 'Compare scores in weekly leagues and global leaderboards for speed typing and Word Rain.'],
      ['Personalisation', 'Track progress in your profile and customise themes, keyboard sounds and the on-screen keyboard.'],
    ],
    technologies: [
      ['Frontend', 'JavaScript, HTML, CSS, Vite and Lucide icons'],
      ['Accounts and scores', 'Firebase Authentication, Google Sign-In, Cloud Firestore, IndexedDB and local storage'],
      ['Typing and arcade', 'Custom JavaScript engines for typing tests and adaptive lessons, plus HTML Canvas for Word Rain'],
      ['Feedback', 'Chart.js for results, the Web Audio API for sounds and canvas-confetti for celebrations'],
    ],
    demo: 'Try a 15s test',
  },
];
