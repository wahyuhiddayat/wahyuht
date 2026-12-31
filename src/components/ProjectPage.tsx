import type { ReactNode } from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { projectsData } from "@/data/projects";

type ProjectPageProps = {
  /** The page's own path, as set in `pagePath` of its projects entry. */
  path: string;
  title: string;
  /** What kind of project it was, where, and when. */
  byline: string;
  /** What was done and what came out of it, in two or three sentences. */
  lead: string;
  /** Slides, code, and other places to look further, most useful first. */
  links: { label: string; url: string }[];
  /** The story, as `Section` blocks, with an opening picture before them if there is one. */
  children: ReactNode;
};

/** Finds the next project that has its own page, going back to the first after the last. */
function findNextProject(path: string) {
  const projectsWithPages = projectsData.filter(({ pagePath }) => pagePath);
  const position = projectsWithPages.findIndex(({ pagePath }) => pagePath === path);
  return projectsWithPages[(position + 1) % projectsWithPages.length];
}

/** Sets a project as a plain article in one column, starting where the home page's text starts. */
export default function ProjectPage({ path, title, byline, lead, links, children }: ProjectPageProps) {
  const nextProject = findNextProject(path);

  return (
    <div className="pt-6 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:pt-14">
      <div className="lg:col-span-3">
        <Link href="/#projects" className="text-link inline-block py-2 text-sm lg:py-0 lg:leading-8">
          Back to projects
        </Link>
      </div>
      <article className="mt-4 max-w-[38rem] lg:col-span-7 lg:mt-0 xl:col-span-6">
        <h1 className="text-balance">{title}</h1>
        <p className="mt-1 text-sm text-muted">{byline}</p>
        <p className="mt-6">{lead}</p>
        <ul className="mt-4 flex flex-wrap gap-x-6">
          {links.map(({ label, url }) => (
            <li key={label}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-1">
                {label}
              </a>
            </li>
          ))}
        </ul>
        {children}
        <footer className="pt-16">
          <p>
            The next project is{" "}
            <Link href={nextProject.pagePath ?? "/#projects"} className="text-link">
              {nextProject.title}
            </Link>
            . If you have a question about this one, email me at{" "}
            <a href={`mailto:${personalData.email}`} className="text-link">
              {personalData.email}
            </a>
            .
          </p>
        </footer>
      </article>
    </div>
  );
}
