// app/about/page.tsx
import Link from "next/link";
import ProfileSidebar from "../components/ProfileSidebar";
import { hobbies } from "../data/hobbies";
import { education } from "../data/education"; // mantém

// Types locais
type Work = {
  company: string;
  role: string;
  startISO: string;
  endISO?: string;
  location?: string;
  bullets?: string[];
};
type Academic = {
  title: string;
  year: number;
  link?: string;
  summary?: string;
  tags?: string[];
};

// Seus dados
const work: Work[] = [
  {
    company: "a&o Hostels, Berlin Hauptbahnhof",
    role: "Bar Manager",
    startISO: "2026-01-01",
    location: "Berlin, DE",
    bullets: [
      "Joined as a bartender in December 2024 and was promoted to bar manager in January 2026.",
      "Lead the bar team and run bar events, communicating with the team and management in English.",
      "Register bar sales in the system and share responsibility for the hostel’s daily operations with two front office managers.",
    ],
  },
  {
    company: "SRH Hochschulen ",
    role: "Data Analyst Intern",
    startISO: "2024-05-24",
    endISO: "2024-11-24",
    location: "Berlin, DE",
    bullets: [
      "Built Tableau and Python dashboards used by senior management to support decision-making.",
      "Applied SQL and Python for data exploration and analysis, working with datasets in Google Cloud Platform.",
      "Collaborated with teams from different departments on data quality and business insights.",  
    ],
  },
];

const academic: Academic[] = [
  {
    title: "MSc Thesis — Fake-News Detection with NLP + LSTM",
    year: 2025,
    link: "/posts/master-thesis-finished",
    summary:
      "Built an end-to-end NLP pipeline — text cleaning, tokenization and sequence preparation — feeding an LSTM classifier, and evaluated it on a labeled news dataset.",
    tags: ["NLP", "LSTM", "ML Evaluation"],
  },
];

function fmtRange(startISO: string, endISO?: string) {
  const start = new Date(startISO).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
  });
  const end = endISO
    ? new Date(endISO).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
      })
    : "Present";
  return `${start} — ${end}`;
}

export const metadata = {
  title: "About",
  description:
    "About Édipo Marques: industrial and software engineer in Berlin, MSc in Software Engineering, BSc in Industrial Engineering, data analytics experience and academic projects.",
};

export default function AboutPage() {
  const bio =
    "Industrial and software engineer based in Berlin. I hold an MSc in Software Engineering (University of Europe for Applied Sciences, 2025) and a BSc in Industrial Engineering (Federal University of Pernambuco, 2021), and I work at the intersection of data analytics, AI and process improvement — from Tableau and Python dashboards for senior management to evaluating machine-learning models. I speak Portuguese (native), English (fluent), German and Spanish (intermediate), and I am interested in consulting, audit and technology roles.";

  return (
    <main className="mx-auto max-w-5xl px-6 pt-20 pb-24">
      {/* Cabeçalho centralizado fora do grid */}
      <header className="text-center">
        <h1 className="text-4xl font-bold">About</h1>
        <p className="mx-auto mt-4 max-w-3xl text-gray-700 leading-relaxed">
          {bio}
        </p>
      </header>

      {/* Agora iniciamos o grid: sidebar à esquerda e conteúdo à direita.
          Como o título/bio ficaram fora, a sidebar começa alinhada a Education. */}
      <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar (continua sticky, mas “começa” mais abaixo) */}
        <ProfileSidebar />

        {/* Conteúdo principal */}
        <div>
          {/* Education — no topo desta coluna */}
          <section className="mt-0">
            <h2 className="text-2xl font-semibold text-center lg:text-left">
              Education
            </h2>
            <div className="mt-4 grid gap-4">
              {education.map((e) => (
                <div key={e.id} className="rounded-lg border p-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <h3 className="font-semibold">{e.degree}</h3>
                      <p className="text-gray-700">{e.school}</p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {fmtRange(e.startISO, e.endISO)}
                      {e.location ? ` • ${e.location}` : ""}
                    </p>
                  </div>

                  {e.highlights?.length ? (
                    <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-1">
                      {e.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  ) : null}

                  {e.link && (
                    <div className="mt-2">
                      <Link
                        href={e.link}
                        className="text-sm underline decoration-gray-300 underline-offset-4 hover:opacity-80"
                      >
                        More details
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Experience</h2>
            <div className="mt-4 space-y-6">
              {work.map((w) => (
                <div
                  key={`${w.company}-${w.role}-${w.startISO}`}
                  className="rounded-lg border p-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <h3 className="font-semibold">{w.role}</h3>
                      <p className="text-gray-700">{w.company}</p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {fmtRange(w.startISO, w.endISO)}
                      {w.location ? ` • ${w.location}` : ""}
                    </p>
                  </div>
                  {w.bullets?.length ? (
                    <ul className="mt-3 list-disc pl-5 text-gray-700 space-y-1">
                      {w.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Academic / Research */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Academic Projects & Research</h2>
            <div className="mt-4 grid gap-4">
              {academic.map((a) => (
                <div key={`${a.title}-${a.year}`} className="rounded-lg border p-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-semibold">
                      {a.link ? (
                        <Link
                          href={a.link}
                          className="underline decoration-gray-300 underline-offset-4 hover:opacity-80"
                        >
                          {a.title}
                        </Link>
                      ) : (
                        a.title
                      )}
                    </h3>
                    <span className="text-sm text-gray-500">{a.year}</span>
                  </div>
                  {a.summary ? (
                    <p className="mt-2 text-gray-700">{a.summary}</p>
                  ) : null}
                  {a.tags?.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {a.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border bg-gray-50 px-2 py-1 text-xs text-gray-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Resume */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">CV</h2>
            <p className="mt-2 text-gray-700">
              My CV is available on request — just send me an email.
            </p>
            <div className="mt-3">
              <Link
                href="mailto:edipomarquesl@gmail.com?subject=CV%20request"
                className="inline-flex items-center rounded-lg border px-4 py-2 hover:bg-gray-50"
              >
                Request my CV by email
              </Link>
            </div>
          </section>

          {/* Hobbies — final da página */}
          <section className="mt-16">
            <h2 className="text-2xl font-semibold">Hobbies</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {hobbies.map((h) => (
                <div
                  key={h.id}
                  className="rounded-lg border p-4 flex items-start gap-3"
                >
                  <span className="text-2xl leading-none">{h.emoji}</span>
                  <div>
                    <h3 className="font-medium">{h.name}</h3>
                    <p className="text-gray-700">{h.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
