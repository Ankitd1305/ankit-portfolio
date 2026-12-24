export const personalInfo = {
  name: 'Ankit Dubey',
  fullName: 'Ankit Mukund Dubey',
  logoText: 'AD',
  roles: [
    'MERN Stack Developer',
    'Frontend Engineer',
    'B.Tech CSE Student',
    'UI/UX Focused Builder',
  ],
  location: 'Malout, Punjab / Aligarh, UP, India',
  email: 'ankit.dubey@example.com', // Replace with your actual email
  phone: '+91 XXXXX XXXXX', // Replace if you want to display it
  resumeUrl: '/resume.pdf',
  profileImage: '/profile.jpg',
  githubUrl: 'https://github.com/your-username', // Replace with your GitHub
  linkedinUrl: 'https://linkedin.com/in/your-username', // Replace with your LinkedIn
  youtubeUrl: 'https://youtube.com/@AnkitDubey-b9l',
  instagramUrl: 'https://instagram.com/itz.ankit_dubey_ji.1',
  heroSummary:
    'Computer Science undergraduate crafting fast, responsive, full-stack web applications with React, Vite, Node.js, and MongoDB. Focused on clean architecture and smooth user experiences.',
  aboutParagraphs: [
    "I'm a B.Tech Computer Science & Engineering student at Malout Institute of Management and Information Technology (MIMIT), affiliated with I.K. Gujral Punjab Technical University (IKGPTU).",
    'I specialize in the MERN stack—turning ideas into production-ready interfaces and RESTful backends. From building e-commerce storefronts like ShopEase to pitching AI-enabled learning platforms for Smart India Hackathon 2026, I enjoy solving practical problems with clean code.',
    'My goal is to contribute to high-impact engineering teams as a Software Engineering Intern and Full-Stack Developer while continuously sharpening my fundamentals in C, Data Structures, and system design.',
  ],
};

export const stats = [
  { label: 'Core Projects Built', value: '8+' },
  { label: 'Internship Offers', value: '2' },
  { label: 'Hackathon Rounds', value: 'SIH 2026' },
  { label: 'Tech Stack Focus', value: 'MERN' },
];

export const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', level: 90, icon: 'react' },
      { name: 'JavaScript (ES6+)', level: 88, icon: 'js' },
      { name: 'HTML5 & CSS3', level: 92, icon: 'html' },
      { name: 'Tailwind CSS', level: 85, icon: 'tailwind' },
      { name: 'Framer Motion', level: 80, icon: 'motion' },
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      { name: 'Node.js', level: 82, icon: 'node' },
      { name: 'Express.js', level: 80, icon: 'express' },
      { name: 'REST APIs', level: 84, icon: 'api' },
      { name: 'C Programming', level: 78, icon: 'c' },
    ],
  },
  {
    title: 'Database & Cloud',
    skills: [
      { name: 'MongoDB / Atlas', level: 82, icon: 'mongo' },
      { name: 'Netlify', level: 86, icon: 'netlify' },
      { name: 'Vercel', level: 85, icon: 'vercel' },
      { name: 'Railway', level: 75, icon: 'railway' },
    ],
  },
  {
    title: 'Tools & Workflow',
    skills: [
      { name: 'Git & GitHub', level: 88, icon: 'git' },
      { name: 'Vite', level: 90, icon: 'vite' },
      { name: 'VS Code', level: 92, icon: 'vscode' },
      { name: 'Kali Linux / PowerShell', level: 74, icon: 'terminal' },
    ],
  },
];

export const projectCategories = ['All', 'Full-Stack', 'Frontend', 'Hackathon'];

export const projects = [
  {
    id: 1,
    title: 'ShopEase E-Commerce Platform',
    category: 'Full-Stack',
    description:
      'A full-stack MERN e-commerce web application featuring dynamic product routing, toast notifications, responsive storefront layouts, and MongoDB Atlas integration.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    image:
      'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/your-username/shopease',
    liveUrl: 'https://shopease-demo.vercel.app',
  },
  {
    id: 2,
    title: 'iGOT Karmayogi AI Learning Platform',
    category: 'Hackathon',
    description:
      'Technical proposal and interactive prototype created for Smart India Hackathon (SIH) 2026 under Problem Statement ID 26101—designed to deliver AI-assisted personalized learning paths.',
    tech: ['React', 'AI Workflows', 'UX Architecture', 'Framer Motion'],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/your-username/igot-ai-platform',
    liveUrl: 'https://igot-demo.vercel.app',
  },
  {
    id: 3,
    title: "Ankit's eMart Storefront",
    category: 'Frontend',
    description:
      'An online retail storefront launched under the Punjab Startup Entrepreneurship Mindset Program with configured payment processing and streamlined customer checkout workflows.',
    tech: ['E-Commerce', 'Dukaan', 'Payment Integration', 'Operations'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/your-username/ankits-emart',
    liveUrl: 'https://mydukaan.io',
  },
  {
    id: 4,
    title: 'Developer Portfolio v2',
    category: 'Frontend',
    description:
      'An obsidian-themed personal portfolio engineered with Vite, React, and Framer Motion, featuring scroll-linked choreography, category filters, and EmailJS integration.',
    tech: ['React', 'Vite', 'Framer Motion', 'CSS3', 'EmailJS'],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    githubUrl: 'https://github.com/your-username/ankit-portfolio',
    liveUrl: 'https://ankit-portfolio.vercel.app',
  },
];

export const timelineItems = [
  {
    type: 'Education',
    period: '2025 – 2029 (Pursuing)',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'MIMIT Malout (Affiliated with IKGPTU)',
    description:
      'Core coursework in C programming, arrays, pointers, memory structures, web development, and software engineering fundamentals.',
  },
  {
    type: 'Experience',
    period: '2026',
    title: 'Front End Developer Intern',
    organization: 'Parsebridge Solutions (Remote)',
    description:
      'Shortlisted and enrolled for remote frontend development focused on building responsive React interfaces and collaborating with onboarding engineering teams.',
  },
  {
    type: 'Experience',
    period: '2026',
    title: 'Front End Developer Intern (Offer)',
    organization: 'Axonbloom Talent (Remote)',
    description:
      'Selected with an official offer letter to build modular UI components and modernize web layouts.',
  },
  {
    type: 'Achievement',
    period: 'September 2026',
    title: 'Smart India Hackathon (SIH) 2026 — Internal Round',
    organization: 'Problem Statement ID: 26101',
    description:
      'Designed and presented the architecture deck for an AI-enabled learning platform tailored for iGOT Karmayogi.',
  },
  {
    type: 'Certification',
    period: 'December 2025',
    title: 'Punjab Startup Entrepreneurship Mindset Program',
    organization: 'IKGPTU & MIMIT Malout',
    description:
      "Earned e-commerce learning progress badges while launching Ankit's eMart with end-to-end payment setup.",
  },
];

export const emailConfig = {
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
};