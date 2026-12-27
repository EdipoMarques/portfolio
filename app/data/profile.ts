// app/data/profile.ts
export type Language = {
  id: string;
  name: string;
  level: string; // ex.: "Native", "Fluent/Advanced", "Intermediate"
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type Certification = {
  id: string;
  title: string;
  issuer?: string;
  year?: number;
  file?: string; // caminho para PDF/imagem em /public (opcional)
};

export const languages: Language[] = [
  { id: "pt", name: "Portuguese", level: "Native" },
  { id: "en", name: "English", level: "Fluent" },
  { id: "de", name: "German", level: "Intermediate" },
  { id: "es", name: "Spanish", level: "Intermediate" },
];

export const hardSkills: SkillGroup[] = [
  { group: "Programming", items: ["Python", "TypeScript", "Java", "C"] },
  { group: "Data & Analytics", items: ["SQL", "Tableau", "Pandas", "TensorFlow", "NLP"] },
  { group: "Frameworks", items: ["Next.js", "React", "Express", "Tailwind CSS"] },
  { group: "Tools", items: ["Git", "GitHub", "Vercel", "Google Cloud Platform"] },
];

export const softSkills: string[] = [
  "Leadership",
  "Communication",
  "Analytical thinking",
  "Problem solving",
  "Teamwork",
  "Ownership mindset",
];

export const certifications: Certification[] = [
  {
    id: "IBM-data-practitioner",
    title: "Data Analysis with Python",
    issuer: "IBM",
    year: 2024,
    file: "/certs/ibm-data-practitioner.pdf",
  },
  {
    id: "IBM-data",
    title: "Introduction to Data Analytics",
    issuer: "IBM",
    year: 2024,
    file: "/certs/ibm-analytics-practitioner.pdf",
  },
];
