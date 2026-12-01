export interface SkillEntry {
  name: string;
  iconKey: string;
  brandColor?: string;
}

export interface SkillCategory {
  category: string;
  items: SkillEntry[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    items: [{ name: "Python", iconKey: "python", brandColor: "#3776AB" }],
  },
  {
    category: "Data Analysis & Visualization",
    items: [
      { name: "NumPy", iconKey: "numpy", brandColor: "#4DABCF" },
      { name: "Pandas", iconKey: "pandas", brandColor: "#E70488" },
      { name: "Matplotlib", iconKey: "matplotlib", brandColor: "#11557C" },
      { name: "Seaborn", iconKey: "seaborn", brandColor: "#76B7B2" },
      { name: "EDA", iconKey: "eda", brandColor: "#A1A1AA" },
    ],
  },
  {
    category: "Machine Learning",
    items: [
      { name: "Supervised Learning", iconKey: "sklearn", brandColor: "#F7931E" },
      { name: "Unsupervised Learning", iconKey: "sklearn", brandColor: "#F7931E" },
      { name: "Classification", iconKey: "sklearn", brandColor: "#F7931E" },
      { name: "Regression", iconKey: "sklearn", brandColor: "#F7931E" },
      { name: "Clustering", iconKey: "sklearn", brandColor: "#F7931E" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "FastAPI", iconKey: "fastapi", brandColor: "#009688" },
      { name: "Pydantic", iconKey: "pydantic", brandColor: "#E92063" },
      { name: "SQLAlchemy", iconKey: "sqlalchemy", brandColor: "#D71F00" },
      { name: "REST APIs", iconKey: "restapi", brandColor: "#38BDF8" },
    ],
  },
  {
    category: "Tools & Databases",
    items: [
      { name: "Git", iconKey: "git", brandColor: "#F05032" },
      { name: "GitHub", iconKey: "github", brandColor: "#F5F5F0" },
      { name: "Jupyter Notebook", iconKey: "jupyter", brandColor: "#F37626" },
      { name: "PostgreSQL", iconKey: "postgresql", brandColor: "#4169E1" },
    ],
  },
  {
    category: "Currently Learning",
    items: [
      { name: "ML model deployment", iconKey: "python", brandColor: "#3776AB" },
      { name: "FastAPI + SQLAlchemy projects", iconKey: "fastapi", brandColor: "#009688" },
    ],
  },
];
