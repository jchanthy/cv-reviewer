export interface Project {
  name: string;
  role: string;
  stack: string;
  desc: string;
}

export interface Education {
  degree: string;
  school: string;
  years: string;
  gpa?: string;
}

export interface Student {
  id: number;
  name: string;
  role: string;
  rating: number;
  contact: {
    phone: string;
    email: string;
    location: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  education: Education[];
  skills: string[];
  softSkills: string[];
  projects: Project[];
  achievements: string[];
  strengths: string[];
  weaknesses: string[];
  futurePlan: string;
  interviewQuestion: string;
  hobbies: string;
  fileUrl?: string;
  fileName?: string;
}

export const studentsData: Student[] = [
  {
    id: 1,
    name: "Sar Sovannita",
    role: "Software Development Intern",
    rating: 4,
    contact: {
      phone: "(+855) 96 894 0760",
      email: "sarsovannita4@gmail.com",
      location: "Chroy Changvar, Phnom Penh",
      linkedin: "https://linkedin.com/in/sovannita-sar",
      github: "https://github.com/SSONita"
    },
    education: [
      { degree: "Bachelor of Computer Science (Software Engineering)", school: "CADT", years: "2024 - Present" },
      { degree: "High School Diploma", school: "Hun Sen Prasaut High School", years: "2018 - 2024" }
    ],
    skills: ["React", "Node.js", "Express", "PostgreSQL", "Flutter", "Dart", "JWT", "Tailwind CSS"],
    softSkills: ["Problem Solving", "Communication", "Collaboration", "Leadership"],
    projects: [
      { name: "Blood Donation System", role: "Full-Stack Developer", stack: "React, Node, Express, PostgreSQL", desc: "Web app for managing donations, requests, and inventory." },
      { name: "DomraTech", role: "Front-end Developer", stack: "React, Vite, Tailwind", desc: "Bilingual tech lexicon (EN, FR, KH)." },
      { name: "Everyday Risk Analyzer", role: "Mobile Developer", stack: "Flutter, Dart", desc: "Offline app tracking risky behaviors." }
    ],
    achievements: ["1st Place: Next-Gen Engagement Program", "IT Trainer at KHoding Hero"],
    strengths: ["Strong full-stack foundation", "Bilingual tech expertise"],
    weaknesses: ["Limited experience with cloud providers like AWS", "Needs more experience in automated testing"],
    futurePlan: "Motivated to learn emerging technologies and contribute effectively in collaborative environments.",
    interviewQuestion: "How did you structure the PostgreSQL database to efficiently manage the relationship between donations, requests, and inventory?",
    hobbies: "Building digital applications and user-focused platforms."
  },
  {
    id: 2,
    name: "Sea Huyty",
    role: "Software Developer Intern",
    rating: 5,
    contact: {
      phone: "+855-85-262-201",
      email: "seehuyty@gmail.com",
      location: "Phnom Penh, Cambodia",
      linkedin: "https://www.linkedin.com/in/sea-huyty",
      github: "https://github.com/SeaHuyty",
      portfolio: "https://seehuyty.vercel.app"
    },
    education: [
      { degree: "Bachelor of Computer Science (Software Engineering)", school: "CADT", years: "2024 - Present", gpa: "3.8/4.0" }
    ],
    skills: ["React", "Express", "PostgreSQL", "Python", "MongoDB", "Redis", "Docker", "Flutter", "TailwindCSS"],
    softSkills: ["Problem Solving", "Mentorship", "Collaboration"],
    projects: [
      { name: "Real Estate Agency Website", role: "Full-stack Developer", stack: "React, Express, PostgreSQL", desc: "Property browsing and management system." },
      { name: "Automata Simulator", role: "Full-stack Developer", stack: "React, Express, Browser Storage", desc: "Visualizer for DFA and NFA." },
      { name: "Photo Phnom Penh Ticketing", role: "Full-stack Developer", stack: "Python, React, Express", desc: "QR-based ticketing system." }
    ],
    achievements: ["Techo Digital Talent Scholarship (Ranked 18/300)", "GPA 3.8/4.0"],
    strengths: ["Exceptional GPA and logical thinking", "End-to-end development experience"],
    weaknesses: ["New to professional CI/CD pipelines", "Limited experience with large-scale legacy systems"],
    futurePlan: "Focused on building scalable, end-to-end applications and contributing through mentorship.",
    interviewQuestion: "In your Automata Simulator, what was the most difficult part of visualizing the transition logic between DFA and NFA?",
    hobbies: "Hands-on problem solving and exploring end-to-end performance."
  },
  {
    id: 3,
    name: "Khenchandara Pisey",
    role: "Fullstack Developer",
    rating: 5,
    contact: {
      phone: "(855) 96 994 2041",
      email: "piseykhenchandara93@gmail.com",
      location: "Russey Keo, Phnom Penh",
      github: "https://github.com/piseyKhenchandara",
      portfolio: "https://piseykhen.dev"
    },
    education: [
      { degree: "Bachelor of Software Engineering (Year 3)", school: "CADT", years: "2023 - Present" }
    ],
    skills: ["React", "Node.js", "Docker", "CI/CD", "Nginx", "Bakong KHQR", "WebSocket", "Sequelize"],
    softSkills: ["Debugging", "Independent/Team player"],
    projects: [
      { name: "Asto Gear (Production)", role: "Full-Stack Developer", stack: "Node, React, MySQL, Docker", desc: "Live e-commerce with Bakong payment and real-time order notifications." },
      { name: "Bakong KHQR Tutorial", role: "Creator", stack: "React, Node, official API", desc: "Open-source demo and video tutorial (1k+ views)." },
      { name: "Watch Border", role: "Full-Stack Developer", stack: "React, Express, Google OAuth", desc: "Real-time news app with multi-language support." }
    ],
    achievements: ["Math Competition Top 2 (Province)", "Math Competition Top 46 (Nationwide)"],
    strengths: ["Expertise in real-time features (WebSockets)", "Production-level Docker knowledge"],
    weaknesses: ["Focuses heavily on backend over frontend", "Limited public cloud platform exposure"],
    futurePlan: "Seeking Backend or Full-Stack role to contribute to production-grade scalable systems.",
    interviewQuestion: "You implemented real-time notifications using WebSockets; how did you handle connection drops or scaling for 450+ users?",
    hobbies: "Building real-world web applications and proactive learning."
  },
  {
    id: 4,
    name: "Chetha Navid",
    role: "Software Developer Intern",
    rating: 4,
    contact: {
      phone: "+855 85 741 919",
      email: "navidchetha@gmail.com",
      location: "Daun Penh, Phnom Penh",
      github: "https://github.com/ChethaNavid",
      portfolio: "http://www.chethanavid.dev"
    },
    education: [
      { degree: "Bachelor of Computer Science (Software Engineering)", school: "CADT", years: "2024 - 2027" },
      { degree: "English Language Education", school: "ACE", years: "IELTS 6.5" }
    ],
    skills: ["Flutter", "Dart", "Node.js", "Express", "ReactJS", "AWS S3", "Puppeteer", "Figma"],
    softSkills: ["Critical Thinking", "Effective Communication", "Time Management"],
    projects: [
      { name: "Lecturer Contract Management", role: "Back-end Developer", stack: "MySQL, Puppeteer, Excel Parsing", desc: "Automated schedule and report generation." },
      { name: "Groceries E-commerce", role: "Full-stack Developer", stack: "React, Tailwind, AWS S3", desc: "Role-based auth system." },
      { name: "The Notebook", role: "Flutter Developer", stack: "Flutter, Drift (SQLite)", desc: "Cross-platform diary with clean architecture." }
    ],
    achievements: ["Techo Digital Talent Scholarship", "IELTS 6.5"],
    strengths: ["Clean architecture implementation", "Strong English communication skills"],
    weaknesses: ["New to serverless architectures", "Needs more experience in performance optimization"],
    futurePlan: "Passionate about applying logical thinking to gain real-world experience and build impactful solutions.",
    interviewQuestion: "You used Puppeteer for dynamic PDF generation; how did you manage the server-side performance when generating large evaluation reports?",
    hobbies: "Logical thinking and studying new architectural principles."
  },
  {
    id: 5,
    name: "Chut Homey",
    role: "Software Developer Intern",
    rating: 4,
    contact: {
      phone: "+855 76 897 1426",
      email: "chuthomey3@gmail.com",
      location: "Toul Songkae, Phnom Penh",
      portfolio: "https://chuthomey.netlify.app/"
    },
    education: [
      { degree: "Bachelor of Computer Science (Software Engineering Year 3)", school: "CADT", years: "2024 - Present", gpa: "3.5" }
    ],
    skills: ["Java", "Flutter", "Node.js", "MySQL", "React", "UX/UI Design", "MobileNetV2"],
    softSkills: ["Creativity", "Innovation", "Problem Solving"],
    projects: [
      { name: "Smart QR Attendance", role: "Full-Stack Developer", stack: "React, Node, MySQL, MobileNetV2", desc: "QR tracking with face recognition and location validation." },
      { name: "First Aid Mobile App", role: "Flutter Developer", stack: "Flutter, Dart", desc: "Step-by-step emergency guidance." },
      { name: "Hospital Management", role: "OOP Developer", stack: "Dart (OOP)", desc: "System to manage staff and records." }
    ],
    achievements: ["Techo Digital Talent Scholarship", "GPA 3.5", "ETEC Web Design Certification"],
    strengths: ["Interest in AI & Computer Vision", "Bilingual coding (Java/Flutter)"],
    weaknesses: ["SQL query optimization", "Limited experience with large team workflows"],
    futurePlan: "Eager to contribute to real projects while growing as a specialized software developer.",
    interviewQuestion: "Can you explain how the MobileNetV2 model was integrated for face recognition and how you ensured it worked on mobile devices?",
    hobbies: "Solving real-world problems through practical software solutions."
  },
  {
    id: 6,
    name: "Vouen Samnang",
    role: "Software Developer",
    rating: 3,
    contact: {
      phone: "(855) 86 976 057",
      email: "vouensamnang@gmail.com",
      location: "Khan Sen Sok, Phnom Penh",
      github: "https://github.com/Samnang-Vouen"
    },
    education: [
      { degree: "Bachelor of Computer Science", school: "CADT", years: "2024 - 2027" }
    ],
    skills: ["React", "Node.js", "AWS", "MQTT", "InfluxDB", "MySQL", "Flutter", "Figma"],
    softSkills: ["Project Management", "Teamwork", "Time Management"],
    projects: [
      { name: "SNAM-Baitong", role: "Full-Stack Developer", stack: "React, Node, MQTT, InfluxDB", desc: "IoT for farmers to monitor soil and control motors remotely." },
      { name: "Lecturer Contract (LCMS)", role: "Full-Stack Developer", stack: "React, Node, AWS", desc: "Contract management system deployed on AWS." },
      { name: "SaveMe App", role: "Mobile Developer", stack: "Flutter, Dart", desc: "Financial goal tracking application." }
    ],
    achievements: ["3rd Place: Next Gen Engagement Program Batch II"],
    strengths: ["IoT and low-latency communication", "AWS deployment experience"],
    weaknesses: ["Complex state management in React", "Unit testing coverage"],
    futurePlan: "Focused on developing user-centered, responsive, and efficient web applications.",
    interviewQuestion: "Explain the MQTT flow for motor control—how did you ensure low-latency communication between the web app and the hardware?",
    hobbies: "Building IoT solutions and writing clean, optimized code."
  },
  {
    id: 7,
    name: "Kruy Seyha",
    role: "Software Engineering Student",
    rating: 3,
    contact: {
      phone: "+855 97 297 87 17",
      email: "seyhakruysk@gmail.com",
      location: "Krong Takhmau, Kandal",
      github: "https://github.com/seyhakruy"
    },
    education: [
      { degree: "Bachelor of Computer Science (Software Engineering)", school: "CADT", years: "2023 - Present" }
    ],
    skills: ["Unity", "C#", "Node.js", "Next.js", "Flutter", "C/C++", "MySQL", "Game Design"],
    softSkills: ["Self Learning", "Team Collaboration", "Problem Solving"],
    projects: [
      { name: "University-404", role: "Team Leader", stack: "Unity, C#", desc: "3D Game with environment design and logical stages." },
      { name: "HealMe Diary", role: "Team Leader", stack: "Flutter, Dart", desc: "Offline symptom tracking mobile app." },
      { name: "SASTRA Website", role: "Full Stack Developer", stack: "Next.js, Node Mailer", desc: "Responsive UI with email verification." }
    ],
    achievements: ["Java Complete Course (Udemy)", "CCNAv7 Certification", "IT Essentials Certification"],
    strengths: ["Game logic and 3D environment design", "Self-motivated learner"],
    weaknesses: ["Professional web development projects", "CI/CD familiarity"],
    futurePlan: "Goal is to develop useful and creative technology solutions, especially in gaming and databases.",
    interviewQuestion: "What were the primary challenges in implementing the logical stage structure and C# core logic in the Unity environment?",
    hobbies: "Game development and learning new technology tools."
  },
  {
    id: 8,
    name: "Sovannmonich Chay",
    role: "Full-Stack Developer",
    rating: 3,
    contact: {
      phone: "011 541 639",
      email: "chaysovannmonich123@gmail.com",
      location: "Phsar Tmey, Phnom Penh"
    },
    education: [
      { degree: "Bachelor's Degree (Software Engineering)", school: "CADT", years: "2023 - Present" }
    ],
    skills: ["Java", "Flutter", "PostgreSQL", "RESTful APIs", "Jira", "Agile", "Scrum"],
    softSkills: ["Leadership", "Management", "Agile Workflow"],
    projects: [
      { name: "Sevakam - Job Finder", role: "Team Leader", stack: "Flutter, Jira, Agile", desc: "Service-based mobile app managed via Scrum methodology." },
      { name: "Movie Booking System", role: "Java Developer", stack: "Java, Role-based Auth", desc: "Browsing, seat selection, and booking system." },
      { name: "Keyla - Football Website", role: "Frontend Developer", stack: "Figma, HTML, CSS", desc: "High-fidelity jersey store website." }
    ],
    achievements: ["Techo Digital Talent Scholarship 2024", "Java Certificate of Completion"],
    strengths: ["Agile/Scrum team leadership", "Project management focus"],
    weaknesses: ["Deep backend architecture", "Advanced frontend animations"],
    futurePlan: "Aspiring to build efficient, scalable, and user-friendly web applications through strong team leadership.",
    interviewQuestion: "As the team leader, how did you use Jira to manage your sprint progress and monitor deadlines during the development phase?",
    hobbies: "Agile project management and leading collaborative teams."
  },
  {
    id: 9,
    name: "Pleng Laihong",
    role: "Software Development Intern",
    rating: 3,
    contact: {
      phone: "+855 98 999 571",
      email: "laihongpleng@gmail.com",
      location: "Tuol Sangke, Phnom Penh",
      github: "https://github.com/laihongpleng",
      linkedin: "https://linkedin.com/in/laihong-pleng"
    },
    education: [
      { degree: "Bachelor Degree (Software Engineering)", school: "CADT", years: "2024 - Present" }
    ],
    skills: ["React JS", "Node.js", "PHP", "MySQL", "Flutter", "Java", "C++"],
    softSkills: ["Patience", "Adaptability", "Responsibility"],
    projects: [
      { name: "Derleng Travel Platform", role: "Frontend & UI/UX", stack: "React, Figma", desc: "Sharing travel destinations in Cambodia." },
      { name: "Bookish Cloud", role: "Full-Stack Developer", stack: "React, PHP, MySQL", desc: "E-commerce web app for books." },
      { name: "Merein Jivit", role: "UX/UI & Mobile Developer", stack: "Flutter, Figma", desc: "Sharing life lessons mobile app." }
    ],
    achievements: ["DGC Showcase Competition Competitor", "Cambodia CS Cup 2024 Participant"],
    strengths: ["Adaptable across multiple stacks", "UI/UX awareness"],
    weaknesses: ["Specific framework deep-dive", "Professional backend deployment"],
    futurePlan: "Eager to apply abilities in a real-world environment and grow as a software engineer.",
    interviewQuestion: "You used both React and PHP for this project; why did you choose this specific stack for an e-commerce platform?",
    hobbies: "Web development and solving user-centered problems."
  }
];
