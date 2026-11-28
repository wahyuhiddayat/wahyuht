import SplitSection from "@/components/SplitSection";
import { projectsData, type ProjectCategory, type ProjectDetail } from "@/data/projects";
import { sectionIntros } from "@/data/sections";

// Analytics first: it leads Wahyu's current direction toward business-facing data work.
const PROJECT_GROUPS: { category: ProjectCategory; title: string }[] = [
  { category: "analytics", title: "Data and business analytics" },
  { category: "ai", title: "AI and machine learning" },
  { category: "software", title: "Software" },
];

/** Provides the links available for a project, in the shared in-content link style. */
function ProjectLinks({ links }: { links?: ProjectDetail["links"] }) {
  if (!links || (!links.website && !links.github)) return null;

  return (
    <div className="mt-2 flex gap-6">
      {links.website && (
        <a href={links.website} target="_blank" rel="noopener noreferrer" className="text-link">
          Live demo <span aria-hidden="true" className="text-accent">&#8599;</span>
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link">
          Source code <span aria-hidden="true" className="text-accent">&#8599;</span>
        </a>
      )}
    </div>
  );
}

/** Shows one project as a row: title and year, what it is, its result, tools, and links. */
function ProjectRow({ title, description, date, metric, skills, links }: ProjectDetail) {
  return (
    <article className="row">
      <div className="row-head">
        <h4 className="text-title text-balance">{title}</h4>
        <span className="text-meta whitespace-nowrap">{date}</span>
      </div>
      <p className="mt-2 body-text">{description}</p>
      {metric && <p className="reading mt-3">{metric}</p>}
      <p className="tag-line">{skills.join(", ")}</p>
      <ProjectLinks links={links} />
    </article>
  );
}

/** Renders every project at equal weight, grouped by the kind of work it shows. */
export default function ProjectsSection() {
  return (
    <SplitSection
      id="projects"
      intro={sectionIntros.projects}
      aside={
        <a href="https://github.com/wahyuhiddayat" target="_blank" rel="noopener noreferrer" className="text-link">
          All on GitHub <span aria-hidden="true" className="text-accent">&#8599;</span>
        </a>
      }
    >
      {PROJECT_GROUPS.map((group) => (
        <section key={group.category} className="project-group" aria-labelledby={`projects-${group.category}`}>
          <h3 id={`projects-${group.category}`} className="group-title">
            {group.title}
          </h3>
          {projectsData
            .filter((project) => project.category === group.category)
            .map((project) => (
              <ProjectRow key={project.title} {...project} />
            ))}
        </section>
      ))}
    </SplitSection>
  );
}
