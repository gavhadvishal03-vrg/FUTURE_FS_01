// Single source of truth for Vishal Rajendra Gavhad's portfolio content.
// All academic metrics, projects, training, certifications, and workshops are sourced
// strictly from verified documents — with NO sensitive private identifiers exposed.
// To enable direct email display or mailto links, set `email` below.

export const PROFILE = {
  fullName: 'Vishal Rajendra Gavhad',
  shortName: 'Vishal Gavhad',
  role: 'Aspiring Software Developer',
  tagline: 'Java, Python and Web Development',
  location: 'Chhatrapati Sambhajinagar, Maharashtra',
  availability: 'Final-year B.Tech candidate · Graduating July 2027',
  bio:
    'Computer Science & Engineering student at MGM University (IoT, Cyber Security incl. Blockchain) with a Diploma in Computer Engineering and hands-on training in web development. I enjoy building practical software with Java, Python, PHP, MySQL, and modern frontend technologies — and integrating Generative AI where it genuinely helps users.',
  summaryPoints: [
    'Focused on readable, maintainable full-stack web applications and core programming in Java and Python.',
    'Consistently strong hands-on engineering performance, earning O (10/10) grades in DBMS Lab and Software Testing Lab and A++ across core programming, DevOps, IoT, and network security labs.',
    'Actively sharpening practical cybersecurity, data visualization, and Generative AI skills through structured industry programs.',
  ],
  email: '', // Optional: add your public contact email here (e.g. "you@example.com")
  web3formsKey: '1288984a-11aa-4e72-b76f-9ed3502ca861', // Free public Web3Forms access key from https://web3forms.com/
  githubUrl: 'https://github.com/gavhadvishal03-vrg',
  githubHandle: 'github.com/gavhadvishal03-vrg',
  linkedinUrl: 'https://www.linkedin.com/in/vishal-gavhad-6337b0358',
  linkedinHandle: 'linkedin.com/in/vishal-gavhad-6337b0358',
  instagramUrl: 'https://www.instagram.com/vi5hal_gavhad',
  instagramHandle: 'instagram.com/vi5hal_gavhad',
};

export const SNAPSHOT_METRICS = [
  { label: 'B.Tech CGPA', value: '7.35', note: 'Up to Semester VI' },
  { label: 'Certifications', value: '7', note: 'Mastercard, Infosys, Cisco & more' },
  { label: 'Industrial Training', value: '6 wks', note: 'Ekatta Innovators LLP, 2022' },
  { label: 'Expected Graduation', value: 'Jul 2027', note: 'MGM University, SOET' },
];

export const PROJECTS = [
  {
    id: 'soet-college-portal',
    title: 'SOET College Website with AI Chatbot',
    category: 'Web & AI',
    type: 'Final-Year Team Project',
    year: '2026',
    featured: true,
    image: `${import.meta.env.BASE_URL}images/soet-portal.jpg`,
    imageAlt: 'SOET MGM University homepage screenshot featuring admissions hub and CampusAI chatbot widget',
    gallery: [
      { src: `${import.meta.env.BASE_URL}images/soet-portal.jpg`, label: 'Homepage & CampusAI' },
      { src: `${import.meta.env.BASE_URL}images/soet-departments.jpg`, label: 'Departments & Programs' },
      { src: `${import.meta.env.BASE_URL}images/soet-placements.jpg`, label: 'Placements' },
      { src: `${import.meta.env.BASE_URL}images/soet-admissions.jpg`, label: 'Admissions & Brochures' },
    ],
    stack: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript', 'CampusAI Chatbot'],
    repoUrl: 'https://github.com/gavhadvishal03-vrg/SOET_College_Project',
    liveUrl: null,
    summary:
      'Digital campus portal for MGM University’s School of Engineering and Technology built with PHP, Bootstrap 5, and MySQL — featuring admissions, faculty directories, placements, and a multilingual AI chatbot.',
    overview:
      'Built collaboratively as a final-year team project for SOET, MGM University (Chhatrapati Sambhajinagar), bringing admissions, departments, faculty profiles, placements, events, and NEP 2020 booklets into one searchable portal with an integrated multilingual CampusAI assistant.',
    highlights: [
      'AY 2026–27 Admissions Hub with seat matrix, brochures, and step-by-step admission workflow.',
      'Searchable Departments & Programs view, faculty directory, placement highlights, and Admin Portal.',
      'Integrated CampusAI multilingual assistant (English, Hindi, Marathi) with voice input and TTS.',
      'Dynamic PHP, Bootstrap 5, and MySQL backend hosted on GitHub and deployed on Render.',
    ],
    learnings:
      'Strengthened end-to-end teamwork across database schema planning, PHP server logic, chatbot integration workflows, and clear GitHub repository organization.',
  },
  {
    id: 'inventory-management-java',
    title: 'Inventory Management System',
    category: 'Java',
    type: 'Software Project',
    year: '2025',
    featured: true,
    image: `${import.meta.env.BASE_URL}images/inventory-java.jpg`,
    imageAlt: 'Structured white blocks, brushed steel cubes, deep navy bases, and blue acrylic accents representing inventory management',
    stack: ['Java', 'OOP', 'Data Structures'],
    repoUrl: 'https://github.com/gavhadvishal03-vrg',
    repoLabel: 'View GitHub Profile',
    liveUrl: null,
    summary:
      'A Java application focused on structured inventory tracking, applying object-oriented programming principles to organize stock records cleanly.',
    overview:
      'Developed to put Core Java and object-oriented design fundamentals into practice, this project models inventory items and stock workflows in a structured, maintainable codebase.',
    highlights: [
      'Modular object-oriented Java classes modeling inventory items and operations.',
      'Structured record management workflows focused on clarity and reliability.',
      'Applies concepts reinforced during Core Java (Grade "S") and B.Tech Java lab coursework.',
    ],
    learnings:
      'Reinforced encapsulation, clean method decomposition, input validation, and writing readable Java code suitable for extension.',
  },
  {
    id: 'bank-account-python',
    title: 'Bank Account Management System',
    category: 'Python',
    type: 'Desktop GUI Project',
    year: '2025',
    featured: false,
    image: `${import.meta.env.BASE_URL}images/bank-python.jpg`,
    imageAlt: 'Side-by-side screenshots of the Python Tkinter Bank Management System login screen and account dashboard',
    gallery: [
      { src: `${import.meta.env.BASE_URL}images/bank-python.jpg`, label: 'Overview (Login & Dashboard)' },
      { src: `${import.meta.env.BASE_URL}images/bank-login.jpg`, label: 'Create Account & Login' },
      { src: `${import.meta.env.BASE_URL}images/bank-dashboard.jpg`, label: 'Account Dashboard' },
    ],
    stack: ['Python', 'Tkinter GUI', 'State Validation'],
    repoUrl: 'https://github.com/gavhadvishal03-vrg',
    repoLabel: 'View GitHub Profile',
    liveUrl: null,
    summary:
      'A Python Tkinter desktop application for account creation, PIN login, balance tracking, deposits, withdrawals, and viewing transaction logs.',
    overview:
      'Designed as a practical Python GUI engineering project covering new account registration (name, age, salary, PIN), authenticated login, live balance updates, deposits, withdrawals, and transaction log inspection.',
    highlights: [
      'Create Account and PIN-authenticated Login forms built with Python Tkinter.',
      'Account dashboard supporting Deposit, Withdraw, View Transaction Log, and Logout.',
      'Clean state validation built alongside Advance Python Programming coursework (Grade A++).',
    ],
    learnings:
      'Sharpened GUI event handling, state management, defensive input checking, and clean function structuring in Python.',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio & Contact API',
    category: 'Web & AI',
    type: 'Full-Stack Web Project',
    year: '2026',
    featured: false,
    image: `${import.meta.env.BASE_URL}images/portfolio-fs01.jpg`,
    imageAlt: 'Live screenshot of Vishal Rajendra Gavhad personal portfolio website',
    stack: ['React', 'Vite', 'JavaScript', 'CSS', 'Node.js', 'Express'],
    repoUrl: 'https://github.com/gavhadvishal03-vrg/FUTURE_FS_01',
    repoLabel: 'Source Code',
    liveUrl: 'https://gavhadvishal03-vrg.github.io/FUTURE_FS_01/',
    summary:
      'This responsive, SEO-ready portfolio built with React, a modular Vanilla CSS design system, interactive academic insights, dark/light themes, and an optional Express contact API.',
    overview:
      'Designed as a clean, recruiter-ready personal portfolio and proof-of-work hub with accessible typography, printable resume formatting, project case-study modals, and a backend-ready contact workflow supporting optional SMTP notifications.',
    highlights: [
      'Modular Light Professional design system built with Vanilla CSS variables and fluid typography.',
      'Interactive academic trajectory SVG charts and filterable certifications grid.',
      'SEO foundation with Open Graph, JSON-LD Person schema, robots.txt, and sitemap.xml.',
      'Optional Node.js/Express backend validating, saving, and optionally emailing contact messages.',
    ],
    learnings:
      'Practiced accessible UI state management, responsive editorial layouts, SEO metadata structure, and graceful API fallback handling.',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science & Engineering',
    specialization: 'IoT, Cyber Security incl. Blockchain Technology',
    institution: 'MGM University — School of Engineering and Technology (SOET)',
    location: 'Chhatrapati Sambhajinagar, Maharashtra',
    period: '2024 – Expected July 2027',
    metricLabel: 'CGPA',
    metricValue: '7.35',
    metricSub: 'Up to Semester VI · Lateral Entry',
    chartUnit: 'SGPA',
    chartMax: 10,
    highlights: [
      'O (10/10) grades in Database Management System Lab and Software Testing Lab.',
      'A++ grades in Web Technology, Data Structure, Advance Python, OOP C++, Microprocessor, Computer Network, Software Engineering, Java, DevOps-I & II, IoT, Network Security, and Quantum Computing Labs.',
      'Steady semester progression from 6.75 (Sem III) to 7.99 (Sem V) with strong lab mastery.',
    ],
    semesters: [
      {
        term: 'Sem III',
        exam: 'Summer 2025',
        score: 6.75,
        displayScore: '6.75',
        credits: 21,
        status: 'Pass',
        note: 'Web Technology Lab (A++), Data Structure Lab (A++), Digital Electronics Lab (A+), Basics of Drone Tech (A)',
      },
      {
        term: 'Sem IV',
        exam: 'Summer 2025',
        score: 7.56,
        displayScore: '7.56',
        credits: 21,
        status: 'Pass',
        note: 'Advance Python Lab (A++), OOP C++ Lab (A++), Microprocessor Lab (A++), Functional Marathi (A++), OS Lab (A+)',
      },
      {
        term: 'Sem V',
        exam: 'Winter 2025',
        score: 7.99,
        displayScore: '7.99',
        credits: 22,
        status: 'Pass',
        note: 'DBMS Lab (O · 10.0), DevOps-I Lab (A++), Java Lab (A++), Computer Network Lab (A++), Software Eng. Lab (A++)',
      },
      {
        term: 'Sem VI',
        exam: 'Summer 2026',
        score: 7.09,
        displayScore: '7.09',
        credits: 21,
        status: 'Pass',
        note: 'Software Testing Lab (O · 10.0), Network Security Lab (A++), IoT Lab (A++), DevOps-II Lab (A++), Quantum Computing Lab (A++)',
      },
    ],
  },
  {
    id: 'diploma',
    degree: 'Diploma in Computer Engineering',
    specialization: 'Maharashtra State Board of Technical Education (MSBTE)',
    institution: 'Government Polytechnic, Ambad',
    location: 'Ambad, Dist. Jalna, Maharashtra',
    period: 'Dec 2020 – Jun 2024',
    metricLabel: 'Aggregate',
    metricValue: '62.17%',
    metricSub: 'First Class · 1088 / 1750 · 191 Credits',
    chartUnit: '%',
    chartMax: 100,
    highlights: [
      'Completed 6-week industrial training in Website Development at Ekatta Innovators LLP (118/150 in Sem V).',
      'Scored 91/100 in Java Programming Practical, 87/100 in Capstone Project Execution, and 45/50 in PHP Web App Dev Practical.',
    ],
    semesters: [
      {
        term: 'Sem I',
        exam: 'Winter 2020',
        score: 71.29,
        displayScore: '71.29%',
        credits: 33,
        status: 'First Class',
        note: '499 / 700 · Fundamentals of ICT (45/50), Engineering Graphics (80/100)',
      },
      {
        term: 'Sem II',
        exam: 'Summer 2021',
        score: 68.13,
        displayScore: '68.13%',
        credits: 34,
        status: 'First Class',
        note: '545 / 800 · Programming in C, Web Page Designing with HTML (69/100)',
      },
      {
        term: 'Sem III',
        exam: 'Winter 2021',
        score: 70.4,
        displayScore: '70.40%',
        credits: 31,
        status: 'First Class',
        note: '528 / 750 · Digital Techniques (84/100), Data Structure using C (75/100), DBMS (72/100)',
      },
      {
        term: 'Sem IV',
        exam: 'Winter 2023',
        score: 62.4,
        displayScore: '62.40%',
        credits: 30,
        status: 'First Class Con',
        note: '468 / 750 · Java Programming PR (91/100), GUI App Dev with VB.NET (85/100)',
      },
      {
        term: 'Sem V',
        exam: 'Winter 2023',
        score: 58.44,
        displayScore: '58.44%',
        credits: 32,
        status: 'Second Class Con',
        note: '526 / 900 · Industrial Training (118/150), Client Side Scripting',
      },
      {
        term: 'Sem VI',
        exam: 'Winter 2023',
        score: 66.12,
        displayScore: '66.12%',
        credits: 31,
        status: 'First Class',
        note: '562 / 850 · Capstone Project Execution (87/100), Entrepreneurship Dev (81/100), PHP Web PR (45/50)',
      },
    ],
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (Class 10)',
    specialization: 'Aurangabad Divisional Board · Maharashtra State Board',
    institution: 'Ma. Kanshiramji Madhyamik & Ucch Madhyamik Vidyalay',
    location: 'Adgaon (Bu.), Maharashtra',
    period: 'Completed March 2020',
    metricLabel: 'Percentage',
    metricValue: '79.80%',
    metricSub: '399 / 500 · Pass',
    highlights: [
      'Science & Technology: 87/100 · Hindi: 83/100 · Mathematics: 81/100 · Social Sciences: 77/100.',
      'Grade A in Health & Physical Education, Defence Studies, and Self Development & Art Appreciation.',
    ],
    semesters: [],
  },
];

export const EXPERIENCE = [
  {
    role: 'Website Development — Industrial Training',
    organization: 'Ekatta Innovators LLP',
    location: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
    period: 'July – August 2022',
    duration: '6 Weeks',
    issued: 'Certificate dated 19 Aug 2022',
    description:
      'Completed a 6-week industrial training program in Website Development during the Diploma in Computer Engineering at Government Polytechnic, Ambad.',
    bullets: [
      'Practiced end-to-end web development fundamentals and project execution workflows in a professional studio environment.',
      'Completed all assigned practical tasks and exercises, receiving formal commendation as active and competent in executing assignments.',
      'Contributed directly to the Diploma industrial training evaluation (118 / 150 in Semester V).',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    description: 'Core languages used across projects, labs, and problem solving.',
    items: [
      { name: 'Java', detail: 'Core Java (Grade S), OOP, Inventory Project' },
      { name: 'Python', detail: 'Advance Python Lab (A++), Bank Account Project' },
      { name: 'JavaScript', detail: 'Frontend interactivity, React & Node.js' },
      { name: 'PHP', detail: 'Server-side web portal (SOET Project)' },
      { name: 'C++', detail: 'OOP Lab (A++), foundational engineering' },
      { name: 'C', detail: 'Programming & Data Structures fundamentals' },
    ],
  },
  {
    category: 'Web & Databases',
    description: 'Building structured interfaces backed by relational data.',
    items: [
      { name: 'HTML5', detail: 'Semantic, accessible document structure' },
      { name: 'CSS3', detail: 'Responsive layouts, custom design systems' },
      { name: 'MySQL', detail: 'DBMS Lab (O · 10/10), SOET campus portal' },
      { name: 'React & Vite', detail: 'Component-driven SPA development' },
      { name: 'Node.js & Express', detail: 'REST endpoints & contact form backend' },
    ],
  },
  {
    category: 'Tools & Engineering',
    description: 'Version control, testing discipline, and delivery fundamentals.',
    items: [
      { name: 'Git & GitHub', detail: 'Team collaboration, source hosting' },
      { name: 'Software Testing', detail: 'Software Testing Lab (O · 10/10)' },
      { name: 'DevOps Fundamentals', detail: 'DevOps-I & II Labs (A++ each)' },
      { name: 'Data Visualisation', detail: 'Tata Forage job simulation' },
    ],
  },
  {
    category: 'AI, Security & Emerging Tech',
    description: 'Specialized B.Tech track coursework and applied certifications.',
    items: [
      { name: 'Generative AI & Chatbots', detail: 'SOET chatbot integration, Infosys AI cert' },
      { name: 'Cybersecurity Basics', detail: 'Mastercard Forage phishing simulation' },
      { name: 'Network Security', detail: 'Network Security Lab (A++)' },
      { name: 'Internet of Things (IoT)', detail: 'B.Tech specialization & IoT Lab (A++)' },
      { name: 'Blockchain Concepts', detail: 'B.Tech CSE specialization track' },
    ],
  },
];

export const CREDENTIALS = [
  {
    id: 'cert-mastercard-cyber',
    kind: 'Certification',
    title: 'Cybersecurity Job Simulation',
    issuer: 'Mastercard on Forage',
    date: 'Dec 2026',
    highlight: 'Practical Simulation',
    summary:
      'Completed practical analyst tasks including designing a phishing email simulation and interpreting phishing simulation results.',
  },
  {
    id: 'event-supernova-2',
    kind: 'Workshop & Event',
    title: 'Supernova 2.0: Infinity Lab',
    issuer: 'School of Engineering & Technology, MGM University',
    date: 'Sep 2026',
    highlight: '4–5 Sep 2026',
    summary: 'Participated in the Infinity Lab track of Supernova 2.0 hosted by SOET, MGM University.',
  },
  {
    id: 'cert-infosys-java',
    kind: 'Certification',
    title: 'Java Programming: Introduction',
    issuer: 'Infosys Springboard',
    date: 'Mar 2026',
    highlight: 'Course Completion',
    summary: 'Completed structured foundational Java programming coursework (completed March 2026, issued April 2026).',
  },
  {
    id: 'event-mimamsa-2026',
    kind: 'Workshop & Event',
    title: 'Mimamsa Prelims 2026',
    issuer: 'IISER Pune',
    date: '2026',
    highlight: 'National Science Quiz',
    summary: 'Represented School of Engineering and Technology as a team participant in the national Mimamsa Prelims.',
  },
  {
    id: 'cert-tcs-career-edge',
    kind: 'Certification',
    title: 'Career Edge: Young Professional',
    issuer: 'TCS iON',
    date: 'Jan 2026',
    highlight: 'Dec 2025 – Jan 2026',
    summary:
      'Covered communication, presentation, soft skills, business etiquette, resume writing, accounting fundamentals, IT foundational skills, and an overview of AI.',
  },
  {
    id: 'event-matpo-2025',
    kind: 'Workshop & Event',
    title: 'MaTPO Aptitude Idol – 2025',
    issuer: 'Maha Association of Training & Placement Officers',
    date: 'Sep 2025',
    highlight: 'Aptitude Event',
    summary: 'Participated in the state-level MaTPO Aptitude Idol 2025 assessment organized across Maharashtra colleges.',
  },
  {
    id: 'cert-cisco-ds',
    kind: 'Certification',
    title: 'Introduction to Data Science',
    issuer: 'Cisco Networking Academy',
    date: 'Jul 2025',
    highlight: 'Verified Badge',
    summary:
      'Studied the promises and challenges of data analytics, the role of data in AI and Machine Learning, and analytics career pathways.',
  },
  {
    id: 'event-build-with-ai',
    kind: 'Workshop & Event',
    title: 'Build With AI Workshop',
    issuer: 'TensorFlow User Group Chh. Sambhajinagar & MGM University',
    date: 'Jul 2025',
    highlight: '11 Jul 2025',
    summary: 'Attended hands-on community sessions introducing practical Generative AI and ML developer workflows.',
  },
  {
    id: 'cert-infosys-genai',
    kind: 'Certification',
    title: 'Generative AI for All',
    issuer: 'Infosys Springboard',
    date: 'Jun 2025',
    highlight: 'Course Completion',
    summary: 'Built conceptual fluency across modern Generative AI capabilities, prompting basics, and responsible applications.',
  },
  {
    id: 'cert-tata-dataviz',
    kind: 'Certification',
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'Tata on Forage',
    date: 'Jun 2025',
    highlight: 'Practical Simulation',
    summary:
      'Practiced framing business scenarios, choosing the right visuals, creating clear charts, and communicating insights effectively.',
  },
  {
    id: 'cert-ssi-java',
    kind: 'Certification',
    title: 'Core Java',
    issuer: 'SSI Software Solution Institute, Aurangabad',
    date: 'Oct 2023',
    highlight: 'Grade "S" (85–100%)',
    summary: 'Awarded Certificate of Merit with Grade "S" (Outstanding) in Core Java programming.',
  },
  {
    id: 'event-android-phn',
    kind: 'Workshop & Event',
    title: 'Android Development Workshop',
    issuer: 'PHN Technology Pvt. Ltd.',
    date: 'Mar 2023',
    highlight: '18–19 Mar 2023',
    summary: 'Two-day advanced technology online workshop covering Android application development fundamentals.',
  },
];

export const NOTES = [
  {
    id: 'ai-chatbot-campus-portal',
    date: '2026',
    readTime: '3 min read',
    tag: 'Web & AI',
    title: 'Bringing an AI chatbot into a PHP & MySQL college portal',
    excerpt:
      'Lessons from structuring campus data cleanly before wiring conversational assistance onto a traditional server-rendered site.',
    body: [
      'When our team built the SOET College Website with an AI chatbot, the most important step happened before writing any prompt logic: making sure the underlying campus information was organized cleanly in MySQL and easy to find on standard pages.',
      'An AI assistant works best as a fast navigator alongside clear HTML/CSS/PHP pages — never as a replacement for clean information architecture. Separating dynamic database queries from the chat layer also keeps maintenance simple when schedules or notices change.',
      'Working on a team taught me how valuable small, consistent Git commits and clear folder boundaries are. Even on an academic project, treating it like a real portal for students and parents immediately raises code quality.',
    ],
  },
  {
    id: 'lab-first-engineering',
    date: '2026',
    readTime: '3 min read',
    tag: 'Engineering',
    title: 'Why practical labs matter as much as theory exams',
    excerpt:
      'Reflections on moving from Diploma fundamentals to B.Tech DBMS, DevOps, IoT, and Software Testing labs.',
    body: [
      'Across my Diploma and B.Tech journey, my strongest results consistently came from hands-on lab courses — earning O grades in DBMS Lab and Software Testing Lab, and A++ across Java, Advance Python, Web Technology, DevOps, IoT, and Network Security labs.',
      'Writing queries, testing edge cases, debugging C++ objects, and configuring small lab environments turn abstract definitions into intuition. Theory tells you what exists; labs show you what breaks when inputs surprise you.',
      'For anyone starting out, pairing each subject with one tiny runnable project — like an Inventory Manager in Java or a Bank Account handler in Python — locks in concepts far faster than rereading slides.',
    ],
  },
  {
    id: 'industrial-training-lessons',
    date: '2025',
    readTime: '2 min read',
    tag: 'Career',
    title: 'What 6 weeks of industrial web training taught me early',
    excerpt:
      'Key habits picked up during my 2022 Website Development training at Ekatta Innovators LLP.',
    body: [
      'During my Diploma in Computer Engineering, completing six weeks of industrial training in Website Development at Ekatta Innovators LLP bridged the gap between classroom HTML exercises and real deliverable expectations.',
      'Three habits stuck with me long after August 2022: clarifying task scope before coding, testing layouts across screen sizes instead of only on a wide laptop monitor, and treating documentation and handoff as part of finishing the task.',
      'Those same habits guided how I structured this portfolio — keeping the interface calm, readable on mobile, honest about scope, and easy for another developer or recruiter to explore.',
    ],
  },
];
