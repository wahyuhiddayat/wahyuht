import Link from "next/link";
import Section from "@/components/Section";
import { projectsData, type ProjectDetail } from "@/data/projects";

/** Frames one leading project; cards in a row share a height, with the link and year on their last line. */
function ProjectCard({ title, description, skills, date, pagePath }: ProjectDetail) {
  return (
    <article className="flex flex-col gap-4 rounded-md border border-ink/20 p-6">
      <h3>{title}</h3>
      <p className="text-ink/80">{description}</p>
      <p className="mt-auto text-sm text-muted">{skills.join(", ")}</p>
      <p className="flex items-center justify-between gap-4 text-sm">
        <span className="flex min-h-10 gap-5">
          {pagePath && (
            <Link href={pagePath} className="text-link py-2">
              Read about the project
            </Link>
          )}
        </span>
        <span className="text-meta">{date}</span>
      </p>
    </article>
  );
}

/** Lists projects as one line each: title, tools, and year. The title opens the project's own page when it has one, or else its site or code. */
function ProjectIndex({ projects }: { projects: ProjectDetail[] }) {
  return (
    <ul>
      {projects.map(({ title, skills, date, pagePath, links }) => {
        const projectUrl = links?.website ?? links?.github;
        return (
          <li
            key={title}
            className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-hairline py-4 md:grid-cols-[5fr_6fr_4rem] md:gap-x-8"
          >
            <h3>
              {pagePath ? (
                <Link href={pagePath} className="text-link">
                  {title}
                </Link>
              ) : projectUrl ? (
                <a href={projectUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  {title}
                </a>
              ) : (
                title
              )}
            </h3>
            <p className="order-last col-span-2 text-sm text-muted md:order-none md:col-span-1">{skills.join(", ")}</p>
            <span className="text-meta md:text-right">{date}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Frames the featured projects as cards, then lists the rest one line each. */
export default function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <div className="mb-10 grid gap-5 lg:grid-cols-3">
        {projectsData.filter(({ featured }) => featured).map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
      <ProjectIndex projects={projectsData.filter(({ featured }) => !featured)} />
    </Section>
  );
}
