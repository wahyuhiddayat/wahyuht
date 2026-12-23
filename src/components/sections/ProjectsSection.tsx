import { projectsData, type ProjectDetail } from "@/data/projects";

const THESIS_TITLE = "Vectorless vs. Vector Retrieval for Legal Documents";

/** Links to a project's demo and repository, when it has them. */
function ProjectLinks({ links }: Pick<ProjectDetail, "links">) {
  if (!links) return null;

  return (
    <p className="mt-3 flex gap-5 text-sm">
      {links.website && (
        <a href={links.website} target="_blank" rel="noopener noreferrer" className="text-link">
          Live demo
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link">
          Source code
        </a>
      )}
    </p>
  );
}

/** Leads with the thesis across the full width, then every other project in a three-column grid. */
export default function ProjectsSection() {
  const thesis = projectsData.find((project) => project.title === THESIS_TITLE);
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
      <div className="columns gap-y-10">
        {otherProjects.map(({ title, description, date, metric, skills, links }) => (
          <article key={title} className="border-t border-hairline pt-6">
            <div className="flex justify-between gap-4">
              <h3>{title}</h3>
              <span className="text-meta">{date}</span>
            </div>
            <p className="mt-2 text-ink/80">{description}</p>
            {metric && <p className="mt-3 text-sm font-medium tabular-nums text-ink">{metric}</p>}
            <p className="mt-3 text-sm text-muted">{skills.join(", ")}</p>
            <ProjectLinks links={links} />
          </article>
        ))}
      </div>
    </section>
  );
}
