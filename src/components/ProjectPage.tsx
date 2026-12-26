import type { ReactNode } from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { projectsData } from "@/data/projects";

type ProjectPageProps = {
  /** The page's own path, as set in `pagePath` of its projects entry. */
  path: string;
  title: string;
  /** What was done and what came out of it, in two or three sentences. */
  lead: string;
  facts: { label: string; value: string }[];
  /** Outside links, most useful first; the first one is the solid button. */
  links: { label: string; url: string }[];
  /** The project's main result or a picture of it, shown before any explanation. */
  visual: ReactNode;
  /** The story, as `Section` blocks. */
  children: ReactNode;
};

/** Points to the next project that has its own page and to Wahyu's email, so no project page is a dead end. */
function ProjectPageEnd({ path }: Pick<ProjectPageProps, "path">) {
  const projectsWithPages = projectsData.filter(({ pagePath }) => pagePath);
  const position = projectsWithPages.findIndex(({ pagePath }) => pagePath === path);
  const nextProject = projectsWithPages[(position + 1) % projectsWithPages.length];

  return (
    <aside className="mb-6 mt-20 grid gap-8 rounded-md bg-hairline/25 p-6 md:grid-cols-2 md:p-10 lg:mb-8 lg:mt-28 lg:p-14">
      {nextProject?.pagePath && nextProject.pagePath !== path && (
        <div>
          <p className="text-muted">Next project</p>
          <p className="mt-1 text-xl font-semibold leading-snug lg:text-2xl">
            <Link href={nextProject.pagePath} className="text-link">
              {nextProject.title}
            </Link>
          </p>
        </div>
      )}
      <div>
        <p className="text-muted">Questions about this one?</p>
        <p className="mt-1 text-xl font-semibold leading-snug lg:text-2xl">
          <a href={`mailto:${personalData.email}`} className="text-link break-all">
            {personalData.email}
          </a>
        </p>
      </div>
    </aside>
  );
}

/** Frames every project page the same way: summary and facts, the main visual, the story, then where to go next. */
export default function ProjectPage({ path, title, lead, facts, links, visual, children }: ProjectPageProps) {
  return (
    <article>
      <header className="pt-6 lg:pt-8">
        <Link href="/#projects" className="text-link inline-block py-2 text-sm">
          Back to projects
        </Link>
        <h1 className="mt-4 max-w-[56rem] text-balance">{title}</h1>
        <div className="columns mt-6 gap-y-8 lg:mt-8">
          <div className="md:col-span-2">
            <p className="max-w-[44rem] text-lg text-ink/80 lg:text-xl lg:leading-relaxed">{lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map(({ label, url }, position) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={position === 0 ? "button-solid" : "button-outline"}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <dl className="grid content-start gap-3 text-sm">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="text-base text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <div className="mt-10 lg:mt-12">
        {/* Keeps the heading order intact when the visual has its own h3 titles */}
        <h2 className="sr-only">Overview</h2>
        {visual}
      </div>
      {children}
      <ProjectPageEnd path={path} />
    </article>
  );
}

/** Lists titled notes in three equal columns. */
export function NoteColumns({ notes }: { notes: { title: string; description: string }[] }) {
  return (
    <div className="columns gap-y-6">
      {notes.map(({ title, description }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p className="mt-2 max-w-[36rem] text-ink/80">{description}</p>
        </div>
      ))}
    </div>
  );
}

/** Sets running text at a comfortable reading width. */
export function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="max-w-[40rem] text-ink/80">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
