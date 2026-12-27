// app/data/timeline.ts
export type TimelineLevel = "major" | "minor";
export type TimelineCategory =
  | "education"
  | "work"
  | "project"
  | "talk"
  | "award"
  | "other";

export type TimelineItem = {
  id: string;
  dateLabel: string;           // ex.: "Mar 2024"
  dateISO?: string;            // ex.: "2024-03-01" (opcional, útil pra ordenar)
  title: string;               // ex.: "Started M.Sc."
  subtitle?: string;           // ex.: "University X"
  description: string;         // texto
  image?: string;              // "/timeline/msc-start.jpg"
  tags?: string[];
  links?: { label: string; url: string }[];
  level: TimelineLevel;        // "major" | "minor"
  category?: TimelineCategory; // define cor de destaque (opcional)
};

export const timeline: TimelineItem[] = [
  {
    id: "2021-12-bsc-graduation",
    dateLabel: "Dec 2021",
    dateISO: "2021-12-01",
    title: "B.Sc. in Industrial Engineering",
    subtitle: "Federal University of Pernambuco, Brazil",
    description:
      "Graduated in industrial engineering, with a focus on statistics, financial engineering, mathematical modeling and optimization. I also worked as a research assistant during the program.",
    tags: ["Industrial Engineering", "Statistics", "Finance"],
    level: "major",
    category: "education",
  },
  {
    id: "2024-03-moved-to-berlin",
    dateLabel: "Mar 2024",
    dateISO: "2024-03-01",
    title: "Moved to Berlin",
    subtitle: "A new chapter in Germany",
    description:
      "Moved to Berlin to start my master's and build my career in Germany.",
    tags: ["Berlin", "Germany"],
    level: "major",
    category: "other",
  },
  {
    id: "2024-03-msc-start",
    dateLabel: "Mar 2024",
    dateISO: "2024-03-01",
    title: "Started M.Sc. in Software Engineering",
    subtitle: "University of Europe for Applied Sciences",
    description:
      "Kick-off of my master's program focusing on AI concepts, machine learning, and data engineering.",
    image: "/timeline/msc-start.jpg",
    tags: ["M.Sc.", "Software Engineering", "Python", "AI"],
    level: "major",
    category: "education",
  },
  {
    id: "2024-05-data-analyst-intern",
    dateLabel: "May 2024",
    dateISO: "2024-05-01",
    title: "Data Analyst Intern at SRH Hochschulen",
    subtitle: "Berlin, DE",
    description:
      "Built Tableau and Python dashboards used by senior management, applying SQL and Python for data exploration and analysis (May–November 2024).",
    tags: ["Data Analytics", "Tableau", "Python", "SQL"],
    level: "major",
    category: "work",
  },
  {
    id: "2024-12-ibm-certificates",
    dateLabel: "Dec 2024",
    dateISO: "2024-12-01",
    title: "IBM Data Certificates",
    subtitle: "Introduction to Data Analytics · Data Analysis with Python",
    description:
      "Completed two IBM certificates in data analytics and data analysis with Python.",
    tags: ["IBM", "Data Analytics", "Python"],
    links: [
      { label: "Introduction to Data Analytics (PDF)", url: "/certs/ibm-analytics-practitioner.pdf" },
      { label: "Data Analysis with Python (PDF)", url: "/certs/ibm-data-practitioner.pdf" },
    ],
    level: "minor",
    category: "award",
  },
  {
    id: "2025-06-talk26-n26",
    dateLabel: "Jun 2025",
    dateISO: "2025-06-26",
    title: "Talk26 at N26",
    subtitle: "Attended Talk26: AI Platform at N26",
    description:
      "Attended Talk26: Building a Compliant and Reliable AI Platform at N26 in Berlin.",
    tags: ["AI", "Finance", "Data Science"],
    level: "minor",
    category: "other",
  },
  {
    id: "2025-08-msc-graduation",
    dateLabel: "Aug 2025",
    dateISO: "2025-08-14",
    title: "M.Sc. Graduation",
    subtitle: "University of Europe for Applied Sciences, Berlin",
    description:
      "Submitted my thesis on fake-news detection applying NLP and LSTM machine-learning techniques, and completed my MSc in Software Engineering.",
    image: "/timeline/msc-grad.jpg",
    tags: ["M.Sc.", "NLP", "LSTM", "Machine Learning"],
    links: [
      { label: "Read the thesis post", url: "/posts/master-thesis-finished" },
    ],
    level: "major",
    category: "education",
  },
  {
    id: "2025-09-github-housekeeping",
    dateLabel: "Sep 2025",
    dateISO: "2025-09-04",
    title: "GitHub housekeeping & new repos",
    subtitle: "Reorganizing repositories and showcasing work",
    description:
      "Started reorganizing my GitHub, adding new repositories, polishing existing code, and documenting projects to better showcase my work.",
    tags: ["Git", "GitHub", "Updates"],
    level: "minor",
    category: "project",
  },
  {
    id: "2026-01-bar-manager",
    dateLabel: "Jan 2026",
    dateISO: "2026-01-01",
    title: "Bar Manager at a&o Hostels",
    subtitle: "Berlin Hauptbahnhof",
    description:
      "Promoted to bar manager after joining as a bartender in December 2024. I lead the bar team, run bar events, register bar sales, and share responsibility for the hostel's daily operations with two front office managers.",
    tags: ["Leadership", "Operations", "Hospitality"],
    links: [
      { label: "Read the post", url: "/posts/bar-manager-2026" },
    ],
    level: "major",
    category: "work",
  },
];
