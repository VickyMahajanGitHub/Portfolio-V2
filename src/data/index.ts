export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    role: "Python Developer Intern",
    company: "CodSoft Inc.",
    type: "Remote",
    duration: "Sept 2023 – Oct 2023",
    current: false,
    points: [
      "Designed and implemented scalable backend services and APIs using Python and Flask",
      "Managed and optimized PostgreSQL databases for reliable data storage and retrieval",
      "Collaborated with the development team to integrate user-facing elements with server-side logic",
      "Optimized application performance and contributed to code reviews on GitHub",
    ],
  },
];

export const projects = [
  {
    title: "Stock Monitoring Platform",
    description:
      "TradeStack is a powerful React.js-based web application designed to help users monitor real-time stock prices, manage watchlists, and take informed decisions on buying and selling stocks — all through an intuitive, responsive dashboard.",
    tech: ["React JS", "Node.js", "Express", "MongoDB", "JavaScript", "CSS"],
    github: "https://github.com/VickyMahajanGitHub/MERN_Stock-Trading-Platform",
    live: "https://mern-stock-trading-platform-q7d3.vercel.app/",
    screenshot: "/assets/screenshots/tradestack.png",
    featured: true,
    metrics: ["Real-time stocks", "MERN stack", "Live on Vercel"],
  },
  {
    title: "Project Management Platform",
    description:
      "ApnaLead is a scalable project and task management system built using the MERN stack. Designed for teams to streamline task assignments, manage admin/user roles, and track real-time task progress with efficiency and clarity.",
    tech: ["React JS", "Node.js", "MongoDB", "Express", "JavaScript"],
    github: "https://github.com/VickyMahajanGitHub/Project-Management",
    live: "https://project-management-psi-three.vercel.app/dashboard",
    screenshot: "/assets/screenshots/project-management.png",
    featured: true,
    metrics: ["Role-based access", "MERN stack", "Live on Vercel"],
  },
  {
    title: "Wanderlust: Airbnb Clone",
    description:
      "A full-stack Airbnb clone built with the MERN stack. Users can browse, list, and book rental properties with a clean UI, interactive property pages, and JWT-based user authentication.",
    tech: ["React JS", "Node.js", "MongoDB", "Express", "JWT", "Bcrypt"],
    github: "https://github.com/VickyMahajanGitHub/Airbnb-Clone_Project",
    live: "https://github.com/VickyMahajanGitHub/Airbnb-Clone_Project",
    screenshot: "/assets/screenshots/airbnb.png",
    featured: true,
    metrics: ["Full-stack", "JWT auth", "MERN stack"],
  },
  {
    title: "DashView: Data Visualization Dashboard",
    description:
      "An interactive data visualization dashboard built with Python. Leverages Pandas for data analysis, Matplotlib for charting, and Streamlit for a clean web interface. Users can upload datasets and visualize insights in real time.",
    tech: ["Python", "Streamlit", "Pandas", "Matplotlib", "Plotly"],
    github: "https://github.com/VickyMahajanGitHub/Data-Visualization-Dashboard-DashView",
    live: "https://github.com/VickyMahajanGitHub/Data-Visualization-Dashboard-DashView",
    screenshot: "/assets/screenshots/dashview.png",
    featured: false,
    metrics: ["Real-time charts", "CSV upload", "Python"],
  },
  {
    title: "Cadd: Python Voice Assistant",
    description:
      "A personal voice assistant built with Python that listens to voice commands and responds intelligently — playing songs, telling jokes, fetching news, taking pictures, and opening system applications.",
    tech: ["Python", "Speech Recognition", "Text-to-Speech", "OpenCV", "Wikipedia API"],
    github: "https://github.com/VickyMahajanGitHub/VirtualAssistant_Vicky_Project1",
    live: "https://github.com/VickyMahajanGitHub/VirtualAssistant_Vicky_Project1",
    screenshot: "/assets/screenshots/voice-assistant.png",
    featured: false,
    metrics: ["Voice commands", "Python", "AI-powered"],
  },
  {
    title: "Fraud Detection System",
    description:
      "A machine learning-based system designed to detect fraudulent transactions in real-time. Built using Python, it leverages various ML algorithms and data analysis techniques to identify suspicious patterns and anomalies.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Machine Learning"],
    github: "https://github.com/VickyMahajanGitHub/ML_Fraud_Detection_System",
    live: "https://github.com/VickyMahajanGitHub/ML_Fraud_Detection_System",
    screenshot: "/assets/screenshots/fraud-detection.png",
    featured: false,
    metrics: ["ML-based", "Real-time detection", "Python"],
  },
];

export const skills = [
  { name: "HTML5 / CSS3", category: "Frontend", level: "expert" },
  { name: "JavaScript", category: "Frontend", level: "expert" },
  { name: "React.js", category: "Frontend", level: "expert" },
  { name: "Next.js", category: "Frontend", level: "proficient" },
  { name: "TypeScript", category: "Frontend", level: "proficient" },
  { name: "Tailwind CSS", category: "Frontend", level: "expert" },
  { name: "Redux", category: "Frontend", level: "proficient" },
  { name: "Angular", category: "Frontend", level: "proficient" },
  { name: "Bootstrap", category: "Frontend", level: "expert" },
  { name: "GSAP", category: "Frontend", level: "familiar" },
  { name: "Material UI", category: "Frontend", level: "proficient" },
  { name: "SASS", category: "Frontend", level: "proficient" },
  { name: "Node.js", category: "Backend", level: "expert" },
  { name: "Express.js", category: "Backend", level: "expert" },
  { name: "MongoDB", category: "Backend", level: "expert" },
  { name: "MySQL", category: "Backend", level: "proficient" },
  { name: "PostgreSQL", category: "Backend", level: "proficient" },
  { name: "Firebase", category: "Backend", level: "proficient" },
  { name: "Spring Boot", category: "Backend", level: "familiar" },
  { name: "REST APIs", category: "Backend", level: "expert" },
  { name: "C", category: "Language", level: "proficient" },
  { name: "C++", category: "Language", level: "proficient" },
  { name: "Java", category: "Language", level: "proficient" },
  { name: "Python", category: "Language", level: "expert" },
  { name: "C#", category: "Language", level: "familiar" },
  { name: "TypeScript", category: "Language", level: "proficient" },
  { name: "Git & GitHub", category: "Tools", level: "expert" },
  { name: "VS Code", category: "Tools", level: "expert" },
  { name: "Postman", category: "Tools", level: "proficient" },
  { name: "Figma", category: "Tools", level: "proficient" },
  { name: "Vercel", category: "Tools", level: "expert" },
  { name: "Netlify", category: "Tools", level: "proficient" },
];

export const stats = [
  { value: 1, suffix: "+", label: "Internships" },
  { value: 9, suffix: "+", label: "Projects Built" },
  { value: 30, suffix: "+", label: "Technologies" },
  { value: 2, suffix: "+", label: "Years Experience" },
];

export const education = [
  {
    degree: "Bachelor of Computer Application - BCA",
    institution: "JIMS Engineering Management Technical Campus, Greater Noida",
    location: "Greater Noida, India",
    duration: "Sept 2021 – Aug 2024",
    grade: "8.767 CGPA",
    highlights: [
      "Studied Data Structures, Algorithms, Web Development & DBMS",
      "Built 9+ projects applying theoretical concepts to real-world problems",
      "Completed internship at CodSoft while studying",
    ],
  },
  {
    degree: "CBSE (XII) — Commerce with Information Practices",
    institution: "Saraswati Vidya Mandir, Nehru Nagar, Ghaziabad",
    location: "Ghaziabad, India",
    duration: "Apr 2020 – Mar 2021",
    grade: "82.2%",
    highlights: [
      "Studied Commerce with Information Practices under CBSE board",
      "Built a strong foundation in business principles and computer applications",
    ],
  },
  {
    degree: "CBSE (X) — Science with Computer Application",
    institution: "Bloom Public Sen. Sec. School, Ghaziabad",
    location: "Ghaziabad, India",
    duration: "Apr 2018 – Mar 2019",
    grade: "82.5%",
    highlights: [
      "Studied Science with Computer Application under CBSE board",
    ],
  },
];

export const availability = {
  status: "Available immediately",
  type: "Full-time / Freelance",
  location: "Remote / Ghaziabad, India",
  github: "VickyMahajanGitHub",
};

export const certificates = [
  {
    title: "Python Developer Intern Certificate",
    issuer: "CodSoft Inc.",
    desc: "Validates skills in Python development, Flask APIs, PostgreSQL, and building scalable backend services.",
  },
];

export const testimonials = [
  {
    step: "01",
    title: "Understand the Problem",
    desc: "I start by deeply understanding requirements — what the user needs, what the business needs, and what can go wrong. No code before clarity.",
    icon: "🔍",
    color: "#818cf8",
  },
  {
    step: "02",
    title: "Plan the Architecture",
    desc: "I design the data flow, API structure, and component hierarchy before writing a single line. This prevents rewrites and saves days of work.",
    icon: "🖥️",
    color: "#34d399",
  },
  {
    step: "03",
    title: "Build & Iterate Fast",
    desc: "I ship working features quickly, get feedback, and iterate. I've taken projects from zero to production in under 2 weeks.",
    icon: "⚡",
    color: "#60a5fa",
  },
  {
    step: "04",
    title: "Deploy & Monitor",
    desc: "I handle deployment on Vercel and GCP, set up error monitoring, and ensure the app stays live and performant after launch.",
    icon: "🚀",
    color: "#c084fc",
  },
];

export const whyHireMe = [
  {
    icon: "🚀",
    title: "Ships Fast",
    desc: "Delivered 3 full-stack MERN apps live on the web and 4+ Python projects — from idea to deployment.",
    stat: "9+ projects",
  },
  {
    icon: "🧱",
    title: "Full Stack",
    desc: "Built complete systems — JWT auth, role-based access, REST APIs, real-time dashboards, ML models.",
    stat: "End-to-end",
  },
  {
    icon: "🐍",
    title: "Python & AI/ML",
    desc: "Strong Python foundation with projects in automation, data visualization, ML fraud detection, and voice AI.",
    stat: "4+ Python apps",
  },
  {
    icon: "🤝",
    title: "Self-Taught",
    desc: "Self-taught developer who built and deployed real-world applications while completing a BCA degree.",
    stat: "Always learning",
  },
];
