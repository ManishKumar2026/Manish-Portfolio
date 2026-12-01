export interface AchievementEntry {
  type: "achievement" | "certification";
  title: string;
  subtitle: string;
  description: string;
  year?: string;
  image?: string;
  verifyUrl?: string;
}

export const achievementsData: AchievementEntry[] = [
  {
    type: "achievement",
    title: "OpenAI Codex Hackathon",
    subtitle: "Certificate of Participation, organized with NamasteDev",
    description: "Finished in the top 30% of 2,989 participants.",
    image: "/images/certificates/openai-codex-hackathon.jpg",
  },
  {
    type: "achievement",
    title: "Graduated: B.E. Computer Science & Engineering (AI & ML)",
    subtitle: "Lokmanya Tilak College of Engineering (LTCE)",
    description: "Class of 2026.",
    year: "2026",
  },
  {
    type: "certification",
    title: "Getting Started with Artificial Intelligence",
    subtitle: "IBM SkillsBuild",
    description: "Issued July 2025.",
    year: "2025",
    image: "/images/certificates/ibm-getting-started-ai.jpg",
    // a Credly link can be added here
    verifyUrl: undefined,
  },
  {
    type: "certification",
    title: "Python Programming",
    subtitle: "Talent Battle, at Lokmanya Tilak College of Engineering",
    description: "60-hour campus training, March 2025.",
    year: "2025",
    // add the certificate image path here once available; do NOT create or reference a placeholder image
    image: undefined,
  },
];
