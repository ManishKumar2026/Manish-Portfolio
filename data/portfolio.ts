export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  shortInstitution: string;
  duration: string;
  location: string;
  status: string;
}

export const personalInfo = {
  name: "Manish Kumar",
  title: "AI/ML Engineer",
  subline: "Python · Machine Learning · Data Analysis · FastAPI",
  heroIntro:
    "AI/ML engineer and recent graduate, building with Python, data analysis and machine learning. Now learning to ship models as FastAPI backends.",
  location: "Navi Mumbai, India",
  college: "Lokmanya Tilak College of Engineering (LTCE)",
  degree: "B.E. Computer Science & Engineering (AI & ML)",
  graduationYear: "2022–2026",
  educationSummary:
    "B.E. Computer Science & Engineering (AI & ML), Lokmanya Tilak College of Engineering (LTCE), 2022–2026, Graduated",
  email: "mkumar.code24@gmail.com",
  profileImage: "/images/profile.jpg",
  resumePath: "/resume/Manish_Kumar_Resume.pdf",
  social: {
    github: "https://github.com/ManishKumar2026",
    linkedin: "https://www.linkedin.com/in/manish-kumar-417a57267",
    email: "mkumar.code24@gmail.com",
  },
};

export const educationHistory: EducationItem[] = [
  {
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    institution: "Lokmanya Tilak College of Engineering (LTCE)",
    shortInstitution: "LTCE, Navi Mumbai",
    duration: "2022 – 2026",
    location: "Navi Mumbai, India",
    status: "Graduated",
  },
];
