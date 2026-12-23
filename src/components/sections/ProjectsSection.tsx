import Link from "next/link";
import { projectsData, type ProjectDetail } from "@/data/projects";
import { thesisData } from "@/data/thesis";

/** Links to a project's demo and repository, when it has them. */
function ProjectLinks({ links }: Pick<ProjectDetail, "links">) {
  if (!links) return null;

  return (
    <p className="mt-1 flex gap-5 text-sm">
      {links.website && (
        <a href={links.website} target="_blank" rel="noopener noreferrer" className="text-link py-2">
          Live demo
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link py-2">
          Source code
        </a>
      )}
    </p>
  );
}

/** Leads with the thesis across the full width, then every other project: a grid on wide screens, rows on tablets. */
export default function ProjectsSection() {
  const thesis = projectsData.find((project) => project.pagePath === thesisData.path);
  const otherProjects = projectsData
    .filter((project) => project !== thesis)
    .sort((first, second) => Number(second.featured ?? false) - Number(first.featured ?? false));

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      {thesis && (
        <article className="columns mt-10 gap-y-6 border-t border-hairline pb-12 pt-6">
          <div className="md:col-span-2">
            <h3 className="text-2xl lg:text-3xl lg:leading-tight">{thesis.title}</h3>
            <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-ink/80">{thesis.description}</p>
            <Link href={thesisData.path} className="button-outline mt-6">
              Read about the thesis
            </Link>
          </div>
          <dl className="grid content-start gap-4 text-sm">
            <div>
              <dt className="text-muted">Year</dt>
              <dd className="text-base text-ink">{thesis.date}</dd>
            </div>
            <div>
              <dt className="text-muted">Result</dt>
              <dd className="text-base tabular-nums text-ink">{thesis.metric}</dd>
            </div>
            <div>
              <dt className="text-muted">Tools</dt>
              <dd className="text-base text-ink">{thesis.skills.join(", ")}</dd>
            </div>
          </dl>
        </article>
      )}
      <div className="grid gap-x-8 gap-y-8 lg:grid-cols-3 lg:gap-y-10">
        {otherProjects.map(({ title, description, date, metric, skills, links }) => (
          <article key={title} className="columns content-start gap-y-2 border-t border-hairline pt-6 lg:grid-cols-1">
            <div className="flex justify-between gap-4 md:flex-col md:justify-start md:gap-0 lg:flex-row lg:justify-between lg:gap-4">
              <h3>{title}</h3>
              <span className="text-meta">{date}</span>
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <p className="max-w-[36rem] text-ink/80">{description}</p>
              {metric && <p className="mt-3 text-sm font-medium tabular-nums text-ink">{metric}</p>}
              <p className="mt-3 text-sm text-muted">{skills.join(", ")}</p>
              <ProjectLinks links={links} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
