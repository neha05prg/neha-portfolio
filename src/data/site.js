/**
 * All public portfolio copy lives here.
 * The contact form sends through EmailJS. This address is the public contact shown on the page.
 * Drop a file at public/Neha-S-Resume.pdf to enable the resume download.
 * Drop a file at public/portrait.jpg to replace the portrait frame.
 */
export const profile = {
  name: "Neha S",
  mark: "NEHA.S",
  email: "nehasdevadiga5@gmail.com",
  resume: `${import.meta.env.BASE_URL}Neha-S-Resume.pdf`,
  portrait: `${import.meta.env.BASE_URL}portrait.jpg`,
  github: "https://github.com/neha05prg",
  linkedin: "https://linkedin.com/in/neha-s-1a1658319",
  roles: ["Creative Developer", "MCA Student", "Technology Enthusiast"],
  statement:
    "Building digital experiences through code, creativity and innovation.",
  about: [
    "I am Neha S, an MCA student at NMAM Institute of Technology, Nitte, with an interest in software development, artificial intelligence and modern web technologies.",
    "I enjoy transforming ideas into practical digital solutions and exploring technologies that solve real-world problems.",
  ],
};

export const nav = [
  { href: "#about", id: "about", label: "About" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export const facts = [
  { value: 4, label: "Featured projects" },
  { value: 5, label: "Certifications" },
  { value: 1, label: "Internship" },
  { text: "MCA", label: "NMAM Institute of Technology, Nitte" },
];

export const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "Java (Basic)", "PHP", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "React.js (Familiar)", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "PHP", "Flask", "REST APIs"],
  },
  {
    title: "Database",
    items: ["MySQL", "SQL", "DBMS", "PL/SQL"],
  },
  {
    title: "Other Technologies",
    items: [
      "Git and GitHub",
      "AI/ML",
      "Natural Language Processing",
      "Oracle Cloud (Learning)",
    ],
  },
];

export const projects = [
  {
    index: "01",
    title: "Villa Bliss",
    summary: "Online villa booking system.",
    details: [
      "Online villa booking system.",
      "Built as a full-stack application with PHP and MySQL.",
    ],
    stack: ["PHP", "MySQL", "Full-stack"],
    github: "https://github.com/neha05prg/villa-bliss",
    image: `${import.meta.env.BASE_URL}images/villa.jpg`,
    imageAlt: "A modern villa exterior in low evening light",
    tone: "bg-gradient-to-br from-[#4a1822] via-[#1a0c10] to-[#070506]",
  },
  {
    index: "02",
    title: "PlantHealthNet",
    summary:
      "Hybrid multimodal plant disease prediction and severity assessment.",
    details: [
      "Hybrid multimodal plant disease prediction and severity assessment.",
      "Combines leaf images and environmental factors.",
      "Uses EfficientNet-B0, PyTorch, Flask, and SHAP.",
    ],
    stack: ["EfficientNet-B0", "PyTorch", "Flask", "SHAP"],
    github: "https://github.com/neha05prg/PlantHealthNet-Research",
    image: `${import.meta.env.BASE_URL}images/plant.jpg`,
    imageAlt: "A close view of green leaves in low light",
    tone: "bg-gradient-to-br from-[#1a2a22] via-[#140c10] to-[#070506]",
  },
  {
    index: "03",
    title: "BizPilot-AI",
    summary: "Multi-agent AI business assistant.",
    details: [
      "Multi-agent AI business assistant.",
      "Built with Python, Flask, MySQL, and REST APIs.",
    ],
    stack: ["Python", "Flask", "MySQL", "REST APIs"],
    github: "https://github.com/neha05prg/BizPilot-AI",
    image: `${import.meta.env.BASE_URL}images/bizpilot.jpg`,
    imageAlt: "Abstract view of Earth at night, suggesting connected systems",
    tone: "bg-gradient-to-br from-[#2a1a22] via-[#120c12] to-[#070506]",
  },
  {
    index: "04",
    title: "PhishGuard",
    summary: "Email phishing detection and forensics.",
    details: [
      "Email phishing detection and forensics.",
      "Built with Python, Flask, MySQL, and SQLAlchemy.",
    ],
    stack: ["Python", "Flask", "MySQL", "SQLAlchemy"],
    github: "https://github.com/neha05prg/Email-Phishing-Detection",
    image: `${import.meta.env.BASE_URL}images/phishguard.jpg`,
    imageAlt: "Dark abstract field of light, suggesting digital forensics",
    tone: "bg-gradient-to-br from-[#3a1020] via-[#12080c] to-[#070506]",
  },
];

export const experience = [
  {
    role: "Software Development Intern",
    org: "YugaYatra Retail (OPC) Pvt. Ltd.",
    dates: "July 2025 – September 2025",
    summary:
      "Software development internship, including development work, UI/UX exposure, and version control.",
    focus: ["Development", "UI/UX", "Version control"],
  },
];

export const education = [
  {
    credential: "Master of Computer Applications (MCA)",
    school: "NMAM Institute of Technology, Nitte",
  },
  {
    credential: "Bachelor of Computer Applications (BCA)",
    school: "Milagres College",
  },
];

export const certifications = [
  "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
  "Microsoft AINNOVATION 2025 – Applied AI Learning Challenge",
  "Deloitte – Technology Job Simulation",
  "Deloitte – Data Analytics Job Simulation",
  "Exploring Data Transformation with Google Cloud",
];
