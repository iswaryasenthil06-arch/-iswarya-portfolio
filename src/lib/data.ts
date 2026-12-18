export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  atomicNumber: number;
  symbol: string;
  name: string;
  family: SkillFamily;
  projects: string[];
}

export type SkillFamily =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Tools & AI"
  | "Concepts & NLP";

export interface SkillGroup {
  family: SkillFamily;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  type: "experience";
  period: string;
  startYear: string;
  title: string;
  organization: string;
  location: string;
  details: string[];
}

export interface EducationItem {
  id: string;
  type: "education";
  period: string;
  startYear: string;
  degree: string;
  institution: string;
  location: string;
  score: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

export interface AchievementItem {
  index: string;
  platform: string;
  label: string;
  caption: string;
  detail: string;
  value: number;
  suffix?: string;
}

export const PROFILE = {
  name: "Iswarya S.",
  firstName: "Iswarya",
  initials: "IS",
  role: "Full Stack Developer",
  email: "iswaryasenthil06@gmail.com",
  phone: "+91 7901762036",
  phoneHref: "tel:+917901762036",
  location: "Tirunelveli, Tamil Nadu",
  graduationYear: "2026",
  educationShort: "B.Sc. Information Technology (82%)",
  currentRole: "Technical Intern, IPCS Global (May–Jun 2025)",
  resumeSummary:
    "B.Sc. Information Technology graduate with 82% and foundational knowledge of Python, Django, Flask, JavaScript, React JS, HTML, CSS, Bootstrap, SQL, and MongoDB. Hands-on experience developing and deploying full-stack web applications, including EduBloom, an AI-powered PDF Study Assistant. Familiar with REST API development, PDF text extraction, and Generative AI integration. Seeking an entry-level Full Stack Developer or Software Developer position.",
  aboutExtraLine:
    "Completed a Technical Internship at IPCS Global, Tirunelveli, with hands-on projects spanning Flask, React JS, PyMuPDF, Google Gemini API, and Python NLP.",
  aboutQuote:
    "Focused on building and deploying practical full-stack web applications that pair REST APIs with PDF text extraction and Generative AI.",
  github: "https://github.com/iswaryasenthil06-arch",
  linkedin: "https://linkedin.com/in/iswarya-s-467933363",
  resume: "/Iswaryasenthil.pdf",
  idCardBackLines: [
    "Seeking an entry-level Full Stack or Software Developer role",
    "B.Sc. Information Technology — 82% (2023–2026)",
    "Technical Intern at IPCS Global, Tirunelveli",
    "Built EduBloom & YouTube Transcript Summarizer",
    "3 Certifications across Google Cloud, Microsoft & IBM",
  ],
} as const;

export const NAV: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    family: "Languages",
    skills: [
      {
        atomicNumber: 1,
        symbol: "Py",
        name: "Python",
        family: "Languages",
        projects: ["EduBloom", "YouTube Transcript Summarizer"],
      },
      {
        atomicNumber: 2,
        symbol: "Js",
        name: "JavaScript",
        family: "Languages",
        projects: ["EduBloom"],
      },
    ],
  },
  {
    family: "Frontend",
    skills: [
      {
        atomicNumber: 3,
        symbol: "Ht",
        name: "HTML",
        family: "Frontend",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 4,
        symbol: "Cs",
        name: "CSS",
        family: "Frontend",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 5,
        symbol: "Bs",
        name: "Bootstrap",
        family: "Frontend",
        projects: [],
      },
      {
        atomicNumber: 6,
        symbol: "Re",
        name: "React JS",
        family: "Frontend",
        projects: ["EduBloom"],
      },
    ],
  },
  {
    family: "Backend",
    skills: [
      {
        atomicNumber: 7,
        symbol: "Fl",
        name: "Flask",
        family: "Backend",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 8,
        symbol: "Dj",
        name: "Django",
        family: "Backend",
        projects: [],
      },
      {
        atomicNumber: 9,
        symbol: "Ap",
        name: "REST API Development",
        family: "Backend",
        projects: ["EduBloom"],
      },
    ],
  },
  {
    family: "Databases",
    skills: [
      {
        atomicNumber: 10,
        symbol: "Sq",
        name: "SQL",
        family: "Databases",
        projects: [],
      },
      {
        atomicNumber: 11,
        symbol: "Mg",
        name: "MongoDB",
        family: "Databases",
        projects: [],
      },
    ],
  },
  {
    family: "Tools & AI",
    skills: [
      {
        atomicNumber: 12,
        symbol: "Gh",
        name: "GitHub",
        family: "Tools & AI",
        projects: ["EduBloom", "YouTube Transcript Summarizer"],
      },
      {
        atomicNumber: 13,
        symbol: "Nt",
        name: "Netlify",
        family: "Tools & AI",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 14,
        symbol: "Rn",
        name: "Render",
        family: "Tools & AI",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 15,
        symbol: "Pm",
        name: "PyMuPDF",
        family: "Tools & AI",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 16,
        symbol: "Gm",
        name: "Google Gemini API",
        family: "Tools & AI",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 17,
        symbol: "Ex",
        name: "MS Excel",
        family: "Tools & AI",
        projects: [],
      },
    ],
  },
  {
    family: "Concepts & NLP",
    skills: [
      {
        atomicNumber: 18,
        symbol: "Ga",
        name: "Generative AI",
        family: "Concepts & NLP",
        projects: ["EduBloom"],
      },
      {
        atomicNumber: 19,
        symbol: "Nl",
        name: "NLP",
        family: "Concepts & NLP",
        projects: ["YouTube Transcript Summarizer"],
      },
      {
        atomicNumber: 20,
        symbol: "Nk",
        name: "NLTK",
        family: "Concepts & NLP",
        projects: ["YouTube Transcript Summarizer"],
      },
      {
        atomicNumber: 21,
        symbol: "Cv",
        name: "CountVectorizer",
        family: "Concepts & NLP",
        projects: ["YouTube Transcript Summarizer"],
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ipcs-global",
    type: "experience",
    period: "May 2025 – June 2025",
    startYear: "2025",
    title: "Technical Intern",
    organization: "IPCS Global",
    location: "Tirunelveli",
    details: [
      "Gained exposure to software development concepts and programming fundamentals.",
      "Participated in guided practical learning activities related to application development.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "bsc-it",
    type: "education",
    period: "May 2023 – March 2026",
    startYear: "2023",
    degree: "Bachelor of Science in Information Technology",
    institution: "Sri Sarada College for Women",
    location: "Tirunelveli",
    score: "Percentage: 82%",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "edubloom",
    index: "01",
    title: "EduBloom",
    kicker: "AI-Powered PDF Study Assistant",
    description:
      "Developed a full-stack web application that allows users to upload PDF documents and generate AI-powered study materials.",
    features: [
      "Integrated Flask REST APIs with a React frontend to process PDF documents and deliver interactive learning features.",
      "Used PyMuPDF for PDF text extraction and Google Gemini API for generating summaries, quizzes, flashcards, and question-answer responses.",
      "Implemented English and Tamil learning support and an interactive flashcard interface.",
      "Deployed the frontend using Netlify and the backend using Render.",
    ],
    tech: [
      "Python",
      "Flask",
      "React JS",
      "JavaScript",
      "PyMuPDF",
      "Google Gemini API",
    ],
    github: "https://github.com/iswaryasenthil06-arch/EduBloom-AI",
  },
  {
    id: "youtube-transcript-summarizer",
    index: "02",
    title: "YouTube Transcript Summarizer",
    kicker: "Extractive & Abstractive Summarization",
    description:
      "Developed an application to generate concise summaries from YouTube video transcripts.",
    features: [
      "Implemented extractive and abstractive summarization approaches for transcript summarization.",
      "Built using Python, NLP, NLTK, and CountVectorizer.",
    ],
    tech: ["Python", "NLP", "NLTK", "CountVectorizer"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: "01",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud via Simplilearn SkillUp",
    date: "October 2026",
    credentialId: "10971340",
  },
  {
    index: "02",
    title: "Introduction to MS Excel",
    issuer: "Microsoft",
    date: "November 2025",
  },
  {
    index: "03",
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "October 2025",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [];
