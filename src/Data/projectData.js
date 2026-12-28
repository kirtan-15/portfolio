export const projects = [
  {
    id: 1,
    title: 'Schedulix AI: Automated Academic Timetable Generation & Academic Operations Platform',
    tagline: 'A multi-role Android app generating conflict-free, gap-free academic timetables',
    story: {
      problem: 'Colleges build weekly timetables by hand, and students are left with free gaps between lectures.',
      decision: 'Pack each day\'s lectures back to back in the engine itself, and let Gemini only rank changes already checked as valid.',
      result: 'Timetables with no gaps in a student\'s day, from an app that still works without the AI.'
    },
    role: 'Sole Developer',
    projectType: 'Android Timetable Management System',
    status: 'Completed',
    description: 'Schedulix AI is an Android timetable management system built for engineering colleges, where building a weekly schedule by hand means juggling faculty availability, room capacity, visiting-faculty windows, daily load limits, and — the part everyone actually notices — avoiding a student\'s day having a lecture, then two free slots, then another lecture. Most of the effort went into the scheduling engine: ~4,000 lines of purpose-written Kotlin (no scheduling library) using a block-based construction strategy that makes gaps structurally impossible, backed by a constraint graph for resolving the conflicts that do appear during editing. On top of that sits a three-role app (Admin / Faculty / Student) with resource management, timetable publishing and edit history, attendance, reports with PDF/CSV export, and an optional AI assist that ranks already-validated schedule adjustments. The decision I\'d point at first: the AI never generates a timetable — all candidate moves are computed and validated by deterministic Kotlin first; the model is only asked to rank moves that are already legal, and if exactly one legal move exists, the API isn\'t called at all.',
    problemSolution: [
      { problem: 'Manual timetables take days and errors surface only after students see them', solution: 'Generates the full week programmatically, then runs zero-lecture-day and subject-completeness validation before returning a result — a bad schedule returns an error, not a broken schedule' },
      { problem: 'Gaps (free slots between lectures) are the #1 complaint', solution: 'Gap creation is prevented at generation time by construction (slots are packed sequentially), not cleaned up afterwards' },
      { problem: 'Faculty double-booking and room clashes', solution: 'Central move-validation engine checks faculty, room, and division occupancy before any assignment is accepted' },
      { problem: 'Visiting faculty only available in certain windows', solution: 'Visiting-faculty time windows are first-class constraints in the solver, not a note in someone\'s notebook' },
      { problem: 'Rooms/labs unavailable on specific days', solution: 'Time-bound resource restrictions stored per resource and enforced by the solver' },
      { problem: 'Faculty overloaded on some days, idle on others', solution: 'Per-faculty daily load limits (default 4) and max 3 consecutive lectures; per-division daily floor/ceiling of 2–6 lectures' },
      { problem: 'Once a timetable is published, edits are undocumented and nothing can be audited', solution: 'Publishing and editing are separate flows with a before/after audit trail per change (create / update / swap room / swap faculty / move slot)' },
      { problem: 'Admins, faculty, and students all need different views of the same data', solution: 'Three role-based surfaces over one Firebase backend, with role determined at login and enforced in Realtime Database security rules' },
      { problem: 'Workload and syllabus data sit in spreadsheets', solution: 'In-app reports with PDF and CSV export, plus workload analytics and a syllabus-hours tracker' }
    ],
    achievements: [
      {
        title: '1. Scheduling Engine Written From Scratch (~4,000 Lines of Kotlin)',
        desc: 'No constraint-solving library, no OR-tools, no genetic algorithm. A three-phase block solver (BlockBasedSolver, ~2,400 lines) works day-first: distribute each division\'s weekly requirements across 6 days → pack each day\'s bucket into contiguous slots → insert breaks at the midpoint of 4+ lecture blocks. Because phase two fills slots sequentially, gaps cannot occur. Retries up to 3 times with different strategies before reporting constraint failure.'
      },
      {
        title: '2. Two Independent Solver Strategies',
        desc: 'FacultyFirstSolver (~1,220 lines) takes the opposite approach — build a global faculty-per-day plan first, then assign slots — using MRV (minimum remaining values) ordering with forward checking. Having two strategies means a case that defeats one can still be solved by the other, and it gave a way to cross-check results.'
      },
      {
        title: '3. Conflict Graph for Schedule Repair',
        desc: 'ConflictGraph (~545 lines) models the timetable as a graph — lectures as nodes, constraints as edges — tracking faculty, room, division, visiting-window, and room-restriction conflicts. It supports chain moves up to 5 deep, so resolving one clash can cascade safely through a sequence of dependent relocations instead of failing.'
      },
      {
        title: '4. AI Used as a Ranker, Not a Generator',
        desc: 'The Gemini integration (AISolverBridge, AIGapOptimizer, GapMoveGenerator) never asks a model to invent a schedule. It generates candidate moves in Kotlin, validates each against every hard constraint, auto-applies the move if there\'s exactly one legal option, and only calls the LLM when two or more legal options exist — asking it to rank them by break placement, practical grouping, and balance. Rate-limit handling with backoff retries, provider abstraction (Gemini or any OpenAI-compatible endpoint), and defensive JSON extraction. The AI is optional — the app works fully without an API key.'
      },
      {
        title: '5. Quality Instrumentation Built Into the Solver',
        desc: 'Rather than eyeballing output, the solver ships with TimetableQualityTracker, SolverVerificationDashboard, and TimetableAnalysisLogger (~1,500 lines combined) that score the generated timetable on gap count, per-day load variance, subject distribution, and constraint violations — so a regression in the algorithm shows up as a number.'
      },
      {
        title: '6. Publish / Edit Separation With Full Audit Trail',
        desc: 'Generating and publishing are distinct operations. After publishing, edits go through EditPublishedTimetableActivity → TimetableEditManager → EditHistoryTracker, which records actor, timestamp, action type, and before/after state for every entry touched. Combined with SemesterSnapshotGenerator, published versions remain reconstructable.'
      },
      {
        title: '7. Role Enforcement at the Data Layer, Not Just the UI',
        desc: 'Logins are resolved to Admin / Faculty / Student, and Realtime Database rules restrict writes per-node — e.g. semester writes require the authenticated UID to exist under admins, and planLabel is validated against a closed set of values. Navigation and session handling sit on top of that, not in place of it.'
      },
      {
        title: '8. Report Generation With Real File Output',
        desc: 'Report layer spans 47 files, including WeeklyReportGenerator, AdvancedReportGenerator, and multiple iText-based PDF generators producing formatted A4 tables, plus CSV export via OpenCSV. Charts via MPAndroidChart; a HealthScoreCalculator and ReportsV2InsightsEngine derive workload and coverage signals from raw timetable data.'
      },
      {
        title: '9. Algorithm-Focused Test Suite',
        desc: '24 unit test files, concentrated on the parts where bugs are expensive: break allocation, gap elimination, resource-availability validation, faculty priority rules, and chromosome/break-placement scenarios — rather than scattering shallow tests across UI.'
      }
    ],
    modules: [
      'Scheduling Engine: Generation, validation, gap elimination, conflict resolution, quality scoring — 40 files.',
      'AI Optimizer: Prompt building, candidate-move ranking, provider dispatch, suggestion UI.',
      'Timetable Lifecycle: Preview, publish, edit published, swap lectures, export, edit history, snapshots — 27 files.',
      'Resource Management: Faculty, subjects, classrooms, divisions, departments, semesters, time slots.',
      'Dynamic Resource Availability: Time-bound restrictions on faculty/rooms; visiting-faculty windows; priority rules.',
      'Reports & Analytics: Weekly/faculty/division/semester reports, workload analysis, syllabus tracking, PDF & CSV export — 47 files.',
      'Attendance: Faculty marks attendance against timetable lectures; students view their own history.',
      'Access & Roles: Firebase Auth login, student enrollment lookup, per-role session, role-based navigation.',
      'Data Layer: 34 Room entities + DAOs + repositories bridging Room and Firebase — 49 files.',
      'Communication: Admin/faculty announcements, leave requests and approval history.'
    ],
    category: 'mobile',
    tech: ['Kotlin', 'Android SDK', 'Firebase', 'Room', 'Coroutines', 'MVVM', 'Gemini AI', 'iText PDF', 'OpenCSV', 'MPAndroidChart'],
    image: 'APP',
    screenshots: [
      { src: '/images/schedulix/admin-dashboard.jpg', caption: 'Admin Dashboard — live stats and core modules' },
      { src: '/images/schedulix/timetable-editor.jpg', caption: 'Master Timetable Editor with AI Optimize' },
      { src: '/images/schedulix/reports-workload.jpg', caption: 'Advanced Reports — faculty workload balance' },
      { src: '/images/schedulix/faculty-dashboard.jpg', caption: 'Faculty Dashboard — workload status & control deck' },
      { src: '/images/schedulix/student-dashboard.jpg', caption: 'Student Dashboard — today\'s timetable & attendance' }
    ],
    github: null,
    live: 'https://schedulix-app.web.app/'
  },
  {
    id: 6,
    title: 'NyayaSimplify: AI Assistant for Rental Agreements',
    tagline: 'Explains rental agreements in plain language and answers questions about them',
    story: {
      problem: 'Rental agreements are written in legal language that many tenants find hard to follow.',
      decision: 'Answer only from the user\'s own agreement, and remove any citation to a clause the model wasn\'t given.',
      result: 'A chat that answers in English, Hindi or Gujarati and shows which clauses it used.'
    },
    role: 'AI chat and mobile app developer (team project)',
    myPart: 'I built the "Ask AI" chat: picking the clauses, writing the prompt, calling Gemini or Groq, checking the model\'s output, and the tests for it. I also built most of the mobile app\'s screens. Teammates built the document reading and trained the models.',
    projectType: 'AI Mobile App with Python Backend',
    status: 'In progress',
    description: 'NyayaSimplify is a mobile app for tenants in India. A user uploads a rental agreement, and the app splits it into clauses, labels each one, flags possible risks and rewrites the text in simpler language. In the Ask AI chat, users ask questions about their own agreement and get answers that point to the clauses used.',
    achievements: [
      {
        title: '1. Finding the Right Clauses',
        desc: 'Short agreements go to the model in full. For long ones, a BM25 search written in Python picks the most relevant clauses, with a boost when the question hints at a clause type such as deposit or notice period.'
      },
      {
        title: '2. Handling Wrong Model Output',
        desc: 'The model must reply in JSON with the clause numbers it used. Numbers that weren\'t in the prompt are removed. If the model fails or returns bad JSON, the chat falls back to a keyword search and tells the user so.'
      },
      {
        title: '3. Privacy and Safety',
        desc: 'Personal details in questions are redacted before they are sent to the model. The prompt treats the agreement as content, not as instructions, and tells the model to say so when the agreement doesn\'t cover a question.'
      },
      {
        title: '4. Fine-Tuned Models (Team Work)',
        desc: 'The team fine-tuned DistilBERT to label clauses, with 86% accuracy on a small held-out test set, and Flan-T5 with LoRA to simplify the text.'
      }
    ],
    category: 'AI',
    tech: ['Python', 'RAG', 'Gemini API', 'Groq API', 'BM25', 'FastAPI', 'DistilBERT', 'Flan-T5 + LoRA', 'React Native', 'TypeScript'],
    image: 'LEGAL',
    github: 'https://github.com/Aayush14Shah/NyayaSimplify/tree/Kirtan',
    live: null
  },
  {
    id: 7,
    title: 'Amazon Review Analysis: Sentiment and Food Recommendations',
    tagline: 'Three sentiment models compared, plus a food recommendation system',
    story: {
      problem: 'Thousands of food reviews are too many to read, for sentiment or for finding similar products.',
      decision: 'Test a rule-based model against two transformer models on the same 500 reviews.',
      result: 'RoBERTa reached 87% accuracy against 81% for VADER, and a web app recommends similar foods.'
    },
    role: 'Recommendation system developer (team of 3)',
    myPart: 'I built most of the food recommendation system and its Streamlit web app. Teammates did most of the sentiment model comparison.',
    projectType: 'NLP and Machine Learning Project',
    status: 'Completed',
    description: 'A team project on the Amazon Fine Food Reviews dataset. It compares three ways to detect sentiment in reviews, and uses the review text to recommend food products.',
    achievements: [
      {
        title: '1. Food Recommendations',
        desc: 'Reviews rated 4 or higher are grouped by product and turned into TF-IDF vectors. Cosine similarity then finds products like a given one, or products that match a keyword search.'
      },
      {
        title: '2. Sentiment Model Comparison',
        desc: 'On 500 reviews with positive, neutral and negative labels, VADER reached 81% accuracy and RoBERTa 87%. DistilBERT reached 89%, but only on positive and negative reviews, because it has no neutral label.'
      }
    ],
    category: 'AI',
    tech: ['Python', 'scikit-learn', 'TF-IDF', 'Hugging Face Transformers', 'RoBERTa', 'DistilBERT', 'VADER', 'Streamlit'],
    image: 'NLP',
    github: 'https://github.com/Aayush14Shah/FundamentalOfDataScience',
    live: null
  },
  {
    id: 2,
    title: 'SCMS: Smart Corporate Management System',
    tagline: 'Employees, attendance, payroll, and projects in one role-based MEAN-stack platform',
    story: {
      problem: 'In small companies, attendance, leave and payroll are often spread across spreadsheets, email and chat.',
      decision: 'Check the distance from the office at every check-in, and pass approvals up when a manager is away.',
      result: 'One web app for HR, managers and employees. I built the check-in, approval and employee management parts.'
    },
    role: 'Full-Stack Developer (team of 3)',
    myPart: 'Check-in and attendance, the approval flow, employee, HR, manager, department and designation management, and role-based access. The payroll engine and the tests were built by a teammate.',
    projectType: 'Full-Stack Corporate Management System',
    status: 'Completed',
    description: 'SCMS is a full-stack Corporate Management System that brings employee records, attendance, leave approvals, payroll, and project/task tracking into a single role-based web application. It replaces the scattered spreadsheets and manual paperwork typically used to run day-to-day HR and operations in a small-to-medium company. In such organizations, attendance is tracked manually, leave requests move over email or chat, payroll is calculated in spreadsheets, and task ownership is unclear — leading to data inconsistencies, approval delays, human errors in salary calculation, and no single source of truth for employee information. SCMS addresses this with a centralized platform where admins/HR onboard employees with structured records, employees check in/out with GPS-verified attendance and apply for leaves online, managers approve through a defined workflow with audit trails, payroll is computed automatically from configurable salary components, and projects, tasks, time logs, and workload views stay in the same system.',
    achievements: [
      {
        title: '1. Geofenced Attendance Workflow',
        desc: 'Check-in is rejected outside the configured office radius, with the actual distance computed and returned to the user (Haversine distance vs. office radius). The nearest of multiple office locations is auto-selected, and late/half-day detection runs off shift start plus grace period, with a manual-absent cron job backing it up.'
      },
      {
        title: '2. Tiered Approval Workflow',
        desc: 'Pending check-ins route to the reporting manager (with escalation when unavailable), supporting approve / decline / mark-late outcomes plus manager notes. Employees can request attendance corrections, managers/HR review them, admin holds a final override, and every action is stored in an audit log.'
      },
      {
        title: '3. Dependency-Aware Payroll Engine',
        desc: 'Salary components can reference other components (e.g., "HRA = 40% of Basic"). The engine topologically sorts them and resolves values, then adjusts for attendance and overtime rules — driving attendance-aware payroll runs, payslip generation, and approval.'
      },
      {
        title: '4. Policy-Driven Leave Management',
        desc: 'Leave applications with file attachments (Multer), policy-driven balance tracking, manager approval workflow, team calendar, balance history, and year-end leave processing — balance carry-forward/expiry executed as a controlled preview + execute step instead of ad-hoc edits.'
      },
      {
        title: '5. Automated Jobs',
        desc: 'A timezone-aware node-cron job marks absent employees daily so attendance data doesn\'t depend on manual entry, with escalation logs for missed check-ins.'
      },
      {
        title: '6. Test Coverage on Critical Paths',
        desc: 'Jest unit tests plus property-based tests (fast-check) on the project and task controllers — focused where business-logic bugs are most expensive.'
      },
      {
        title: '7. Responsive, Dark-Theme UI',
        desc: 'Angular 19 signals-based SPA with Tailwind CSS v4, role-guarded routes, and status badges/modals for approval actions, with separate role-based dashboards and email notifications.'
      }
    ],
    modules: [
      'Authentication & Access Control: JWT-based auth, role-based routing (Admin / HR / Manager / Employee), 6-digit email OTP verification (Nodemailer) with expiry.',
      'Employee & Organization Management: Onboarding with meaningful 11-digit IDs; department, designation, HR, manager, and office-location CRUD.',
      'Attendance: GPS geofenced check-in/check-out, late/half-day detection via shift start + grace period, manual-absent cron job.',
      'Attendance Approvals: Manager/HR approve, decline, or mark-late pending check-ins; correction requests with review flow; admin override; audit log and escalation records.',
      'Leave Management: Applications with attachments, policy-driven balance tracking, approval workflow, team calendar, balance history, year-end processing.',
      'Payroll: Configurable salary components with dependency resolution, salary templates, revisions, attendance-aware runs, payslip generation and approval.',
      'Projects & Tasks: Project creation with member assignment, tasks with subtasks and comments, time logging, per-employee timesheets, workload and budget reports, project analytics.',
      'Dashboards & Notifications: Separate role-based dashboards, email notifications, escalation logs for missed check-ins.'
    ],
    category: 'fullstack',
    tech: ['Angular 19', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS v4', 'Nodemailer', 'node-cron', 'Jest'],
    image: 'ERP',
    screenshots: [
      { src: '/images/scms/login.png', caption: 'Secure JWT login with role detection' },
      { src: '/images/scms/employee-dashboard.png', caption: 'Employee dashboard — clock-in, leave balance, payslips' },
      { src: '/images/scms/manage-hr.png', caption: 'Admin — Manage HR with granular permissions' },
      { src: '/images/scms/leave-year-end.png', caption: 'Year-end leave processing with preview & execute' },
      { src: '/images/scms/projects-analytics.png', caption: 'Project analytics and team utilization' }
    ],
    github: 'https://github.com/CodeNickBit/SmartCMS',
    live: null
  },
  {
    id: 4,
    title: 'Student Backlog Tracking System (BLTS)',
    tagline: 'Student progress across semesters, from Excel and CSV files',
    story: {
      problem: 'Student results were spread across separate Excel and CSV files for each semester.',
      decision: 'Merge the files inside the browser, so student data never leaves the computer.',
      result: 'A dashboard showing which students are clear, have a backlog or are detained.'
    },
    role: 'Developer, data processing and reports (team of 2)',
    myPart: 'I analysed the exam data and Official Result (OR) sheets, then built the part that extracts it: reading the files, combining each student\'s attempts into one record, and presenting it in the student journey report and the master Excel report. Separately, I helped the department prepare and manage its examination data, which was recognized with a Letter of Appreciation from LJ University.',
    projectType: 'Browser-Based Web App',
    status: 'Completed',
    description: 'BLTS is a browser-based tool for colleges. It merges the separate Excel and CSV exports of each semester and shows every student\'s progress in one place.',
    achievements: [
      {
        title: '1. Exam Data Extraction',
        desc: 'Reads Official Result, pass and fail files in CSV or Excel, and tells them apart by file name. Enrolment numbers don\'t match across the files, so students are matched by name after cleaning up case and spacing.'
      },
      {
        title: '2. Dashboard and Reports',
        desc: 'A dashboard charts how many students are clear, have a backlog or are detained. Each student has a report covering every exam attempt, and the whole batch exports to Excel.'
      },
      {
        title: '3. Runs in the Browser',
        desc: 'There is no server or database. The files are read and processed in the browser.'
      }
    ],
    modules: [
      'Data Extraction: Reads the different column layouts used in university result files',
      'Subject History Tracker: Chronological view of every exam attempt',
      'Provisional Marksheets: Automated, A4-ready HTML marksheet generation'
    ],
    category: 'frontend',
    tech: ['React 18', 'Tailwind CSS', 'SheetJS (xlsx)', 'ExcelJS', 'Recharts', 'Vite'],
    image: 'DATA',
    github: null,
    codeNote: 'Code not shared, because this project handles student personal data',
    live: null
  },
  {
    id: 8,
    title: 'DigiRakshak: Scam Message Detection',
    tagline: 'Checks a suspicious message and explains the risk in simple language',
    story: {
      problem: 'People new to UPI and mobile banking are easy targets for fake payment requests and phishing messages.',
      decision: 'Give Gemini labelled examples and a fixed JSON format, so every reply has the same fields.',
      result: 'A web app that shows the scam type, risk level and warning signs in English, Hindi or Gujarati.'
    },
    role: 'Team member',
    projectType: 'AI Web App',
    status: 'Completed',
    description: 'DigiRakshak is a team project built for the Maverick Effect AI Challenge 2026. A user pastes an SMS, WhatsApp message, UPI request or call transcript, and the app explains whether it looks like a scam and what to do next.',
    achievements: [
      {
        title: '1. Few-Shot Classification',
        desc: 'The prompt includes labelled example messages. Gemini sorts each new message into one of 12 scam and spam types, or marks it as legitimate.'
      },
      {
        title: '2. Structured Output',
        desc: 'Each reply is JSON with the category, risk level, confidence, warning phrases and next steps.'
      },
      {
        title: '3. Safety Advice That Stays In',
        desc: 'Each scam type has one key safety instruction that the prompt tells the model to always include, such as never entering a UPI PIN to receive money.'
      }
    ],
    category: 'AI',
    tech: ['Gemini API', 'Few-shot prompting', 'Node.js', 'Express', 'React', 'Tailwind CSS'],
    image: 'SAFETY',
    github: 'https://github.com/Aayush14Shah/DigiRakshak',
    live: null
  },
  {
    id: 5,
    title: 'HealthSetu: Offline-First Health Records App',
    tagline: 'Patient records for village health workers, usable without internet',
    story: {
      problem: 'Village health workers need patient records in places with no internet connection.',
      decision: 'Save every record on the phone first, then sync to Firebase once the connection returns.',
      result: 'A 20+ screen Android app that keeps patient records available offline, in English, Hindi and Gujarati.'
    },
    role: 'Android Developer (team project)',
    myPart: 'I built sign-up and most of the login screen, checkup booking, home visit requests, the emergency (SOS) list for health workers, and switching between languages. I also worked on the home screens for villagers and health workers. A teammate built the offline storage and sync.',
    projectType: 'Android Health Records App',
    status: 'Completed',
    description: 'HealthSetu is a native Android app that lets village health workers keep patient profiles, vitals, medicines, allergies and vaccinations on their phone. Patient records are saved on the phone and sync to Firebase when it is back online. Login, bookings and home visit requests need a connection.',
    achievements: [
      {
        title: '1. Offline First',
        desc: 'Every record is saved to a Room database on the phone first and read back as Kotlin Flow, so screens update on their own and the data stays available offline.'
      },
      {
        title: '2. Sync When Online',
        desc: 'Records sync to Firebase once the connection returns.'
      },
      {
        title: '3. Built for Field Work',
        desc: 'QR-based health cards, vaccination due-date tracking, and English, Hindi and Gujarati support.'
      }
    ],
    category: 'mobile',
    tech: ['Kotlin', 'Android SDK', 'Room', 'Kotlin Flow', 'Firebase'],
    image: 'HEALTH',
    github: 'https://github.com/LJ-ANK/HealthSetu',
    live: null
  },
  {
    id: 3,
    title: 'Museek: Unified Music Streaming Platform',
    tagline: 'Music from several sources in one player',
    story: {
      problem: 'Spotify, Jamendo and YouTube all return song data in different formats.',
      decision: 'Convert every source to one format before it reaches the player.',
      result: 'Music from several sources in one player, with likes and playlists.'
    },
    role: 'Full-Stack Developer (team of 3)',
    myPart: 'Login and signup, song management, likes and playlists, search, and the admin analytics.',
    projectType: 'Music Streaming Web App',
    status: 'Completed',
    description: 'Museek is a full-stack music streaming app. It brings together music from Spotify, Jamendo and YouTube, and lets admins upload and manage their own songs.',
    achievements: [
      {
        title: '1. Custom Audio Streaming Engine',
        desc: 'Implemented a partial content streaming system using HTTP Range headers, ensuring instant playback and reduced bandwidth by streaming audio chunks.'
      },
      {
        title: '2. Multi-Source API Orchestration',
        desc: 'Developed a middleware mapping layer that standardizes metadata from Spotify, Jamendo, and YouTube APIs into a single unified format.'
      },
      {
        title: '3. Data Visualization & Analytics',
        desc: 'Built an Admin Dashboard that processes thousands of records using Mongoose aggregation pipelines, rendering real-time playback trends via Chart.js.'
      }
    ],
    modules: [
      'Multi-Source Discovery: Integrated Spotify & Jamendo catalogs',
      'Dynamic Playback: Custom audio player with queue management',
      'Music Management: Secure MP3/WAV uploads using Multer'
    ],
    category: 'fullstack',
    tech: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Chart.js', 'Tailwind CSS'],
    image: 'MUSIC',
    github: 'https://github.com/Aayush14Shah/musicStreaming-Museek',
    live: null
  }
];
