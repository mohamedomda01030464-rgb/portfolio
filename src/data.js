export const PROFILE = {
  name: "Mohamed Adel",
  email: "mohamedomda01030464@gmail.com",
  github: "https://github.com/mohamedomda01030464-rgb",
  linkedin: "https://www.linkedin.com/in/mohamed-adel-85b051388",
  location: "Cairo, Egypt",
  locationDetail: "6th of October",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { value: "3", label: "Certifications" },
  { value: "20", label: "Technical skills" },
  { value: "138", label: "Training hours" },
  { value: "1st", label: "eWPT CTF placement" },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Mohamed Adel, a Computer Science student at Cairo University (2025 – 2029). I build responsive web interfaces using HTML, CSS and JavaScript, and I have practical training in web application penetration testing through the eWPT course at Hunters 404.",
  "So far I have completed 138 hours of training across three programs: Web Design (Front End) at Mansoura University, Cyber Security Fundamentals at Code Spark Academy, and the eWPT course at Hunters 404. During the eWPT course I placed first in the in-course CTF and reported a business-logic vulnerability I found on a live restaurant website. Next, I am moving into back-end development.",
];

export const DETAILS = [
  { label: "Education", value: "B.Sc. Computer Science", sub: "Cairo University · 2025 – 2029" },
  { label: "Location", value: "Cairo, Egypt", sub: "6th of October" },
  { label: "Focus", value: "Front-end development, web application security" },
  { label: "Availability", value: "On-site · Hybrid · Remote" },
];

export const SKILL_GROUPS = [
  {
    index: "01",
    title: "Frontend & Web",
    blurb: "Semantic markup, responsive layouts and interactive interfaces.",
    icon: "code",
    tone: "255,106,61",
    dot: "#ff6a3d",
    skills: ["HTML", "CSS", "JavaScript", "Front-End Development", "Web Design"],
  },
  {
    index: "02",
    title: "Cybersecurity",
    blurb: "Web application testing and core security concepts.",
    icon: "shield",
    tone: "139,107,255",
    dot: "#8b6bff",
    skills: [
      "Penetration Testing",
      "Web Application Penetration Testing",
      "Web Applications",
      "Cybersecurity",
      "Home Networking",
    ],
  },
  {
    index: "03",
    title: "Programming & CS",
    blurb: "Programming languages, data structures and computer science fundamentals.",
    icon: "terminal",
    tone: "56,214,224",
    dot: "#38d6e0",
    skills: [
      "C++",
      "Python",
      "Data Structures",
      "Structured Programming",
      "Competitive Programming",
      "Problem Solving",
      "Operating Systems",
      "Computer Science",
      "Computer Literacy",
      "Artificial Intelligence (AI)",
    ],
  },
];

export const PROJECTS = [
  {
    id: "lumina",
    number: "01",
    title: "Lumina Studio",
    subtitle: "Image Processing System",
    context: "CS213 Object-Oriented Programming · Cairo University",
    role: "Team of 4 · Developer",
    description:
      "A desktop image-processing application built with C++17 and Qt 6 Widgets. It loads an image, applies one or more of 18 pixel filters, shows a before/after preview and exports the result. The project started as a console program and was later rebuilt as a Qt desktop app with a CMake build.",
    contribution:
      "Implemented the Frame, Resize, Blur and Infrared filters, the additional Skew filter, and parts of the GUI.",
    facts: [
      "18 pixel filters with a Qt 6 GUI",
      "Before / after preview",
      "Multi-filter chaining and reset",
      "Export to PNG, JPG, BMP and TGA",
    ],
    stack: ["C++17", "Qt 6 Widgets", "CMake", "OOP"],
    repo: "https://github.com/mohamedomda01030464-rgb/Image-Processing-System",
    repoLabel: "View repository",
    visual: "lumina",
    glow: "a",
  },
  {
    id: "board-games",
    number: "02",
    title: "Board Games Framework",
    subtitle: "C++ OOP game engine + smart AI",
    context: "CS213 Object-Oriented Programming · Cairo University",
    role: "Team Leader",
    description:
      "A console board-game framework in C++ with a shared game engine and reusable board, player and UI abstractions. The repository contains seven Tic-Tac-Toe variants, plus a separate branch with a GUI and a smart-AI opponent for the Misere and Infinity variants.",
    contribution:
      "Led the team and implemented four game variants — Four-by-Four, Pyramid, Infinity and Numerical Tic-Tac-Toe — along with the main menu.",
    facts: [
      "7 playable Tic-Tac-Toe variants",
      "Smart AI for Misere and Infinity",
      "Console UI and a GUI branch",
      "Reusable engine, board and player classes",
    ],
    stack: ["C++", "OOP", "Smart AI"],
    repo: "https://github.com/mohamedhassaan985-debug/Board-Games/tree/master",
    repoLabel: "Repository by Mohamed Hassaan",
    visual: "board",
    glow: "b",
  },
  {
    id: "vole-machine",
    number: "03",
    title: "Vole Machine",
    subtitle: "Educational CPU simulator with a Qt GUI",
    context: "CS213 Object-Oriented Programming · Assignment 2 · Cairo University",
    role: "Team of 4 · Core Developer",
    description:
      "A simulator for the Vole machine — a simple educational CPU — wrapped in a Qt desktop GUI. It fetches, decodes and executes 16-bit instructions over a 256-byte memory and 16 one-byte registers, with the output screen mapped to memory address FF.",
    contribution:
      "Implemented the ProgramLoader, Simulator and MachineSnapshot modules, and worked on the shared GUI.",
    facts: [
      "256-byte memory and 16 eight-bit registers",
      "Run, step, halt and load controls",
      "Edit registers, PC, IR and memory directly",
      "Full instruction set, including floating-point addition",
      "15 sample programs included",
    ],
    stack: ["C++17", "Qt 6", "CMake"],
    repo: null,
    note: "Private repository — walkthrough available on request",
    visual: "vole",
    glow: "c",
  },
];

export const CERTIFICATIONS = [
  {
    date: "December 2026",
    issuer: "Hunters 404",
    hours: "60 hours · eWPT",
    title: "Web Application Penetration Testing",
    badge: "1st place · in-course CTF",
    description:
      "A hands-on course on web application penetration testing. I placed first in the in-course CTF and reported a business-logic vulnerability that I found on a live restaurant website.",
    tags: ["Web Applications", "Penetration Testing"],
    credentialId: "H404-EWPT-XBJ2C7KF",
    icon: "shield",
  },
  {
    date: "November 2026",
    issuer: "Mansoura University",
    hours: "48 hours · Sep – Nov 2026",
    title: "Web Design (Front End)",
    description:
      "A 48-hour front-end program covering semantic HTML with accessibility in mind, responsive CSS layouts and JavaScript interactivity. Completed with a grade of Excellent.",
    tags: ["HTML", "CSS", "JavaScript", "Front-End Development", "Web Design"],
    grade: "Grade: Excellent",
    icon: "code",
  },
  {
    date: "October 2026",
    issuer: "Code Spark Academy",
    hours: "30 hours",
    title: "Cyber Security Fundamentals",
    description:
      "An introductory course covering system security, network protection and the core concepts behind cybersecurity.",
    tags: ["Cybersecurity", "Computer Literacy"],
    credentialId: "a407e882445d45a6a4ed6f540de2b95f",
    icon: "award",
  },
];