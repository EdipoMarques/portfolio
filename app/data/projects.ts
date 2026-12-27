// app/data/projects.ts
export type Project = {
  slug: string;
  title: string;
  description?: string;

  // Datas (opcional)
  dateISO?: string;

  // Imagens: aceite tanto 'image' quanto 'cover' (seu dataset usa 'cover')
  image?: string;      // thumb principal, se você quiser usar esse nome no futuro
  cover?: string;      // thumb principal como você usa hoje
  cardImage?: string;  // alternativa (às vezes útil para cards)
  images?: string[];   // galeria

  tags?: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "website-portfolio",
    title: "Website Portfolio",
    description:
      "My personal website at edipomarques.io, built with Next.js (App Router), TypeScript and Tailwind CSS. Content is data-driven from typed files in the repository, with project and post detail pages, SEO metadata, a sitemap and automated deployments to Vercel on every push to GitHub.",
    dateISO: "2025-07-10",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    cover: "/projects/portfolio-launch.png",
    cardImage: "/projects/portfolio-launch.png",
    images: ["/projects/portfolio-launch.png"],
    github: "https://github.com/EdipoMarques/portfolio",
    demo: "https://edipomarques.io",
  },
  {
    slug: "fake-news-detector",
    title: "Fake-News Detector (MSc Thesis)",
    description:
      "My MSc thesis project: an end-to-end NLP pipeline — text cleaning, tokenization and sequence preparation — feeding an LSTM classifier for fake-news detection. On a labeled news dataset the model reached around 99% accuracy, with precision and recall close to 1.0.",
    dateISO: "2025-08-14",
    tags: ["Python", "NLP", "LSTM", "Machine Learning"],
    cover: "/projects/nlp-bot-1.jpg",
    cardImage: "/projects/nlp-bot-1.jpg",
    images: ["/projects/nlp-bot-1.jpg", "/projects/nlp-bot-2.jpg"],
  },
  {
    slug: "to-do-list-application",
    title: "CRUD To-Do List Application",
    description:
      "A small full-stack app that demonstrates Create, Read, Update and Delete for tasks. I focused on clean code, end-to-end typing, and a straightforward UX: open tasks appear on top, completed ones at the bottom. Data is kept in memory (per the challenge), but the code is structured to plug in a database later.",
    dateISO: "2024-12-02",
    tags: ["CRUD", "Node.js", "HTML/CSS", "Full-Stack"],
    cover: "/projects/crudproject.png",
    images: ["/projects/crudproject.png"],
    github: "https://github.com/EdipoMarques/todoProject",
  },
];
