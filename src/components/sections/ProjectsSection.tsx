import SplitSection from "@/components/SplitSection";
import { projectsData, type ProjectDetail } from "@/data/projects";
import { sectionIntros } from "@/data/sections";

/** Provides the links available for a project. */
function ProjectLinks({ links }: { links?: ProjectDetail["links"] }) {
  if (!links || (!links.website && !links.github)) return null;

  return (
    <div className="flex gap-5 mt-1">
      {links.website && (
        <a
          href={links.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm text-accent hover:underline underline-offset-4"
        >
          Live demo &#8599;
        </a>
      )}
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm text-muted hover:text-ink transition-colors"
        >
          Source code
        </a>
      )}
    </div>
  );
}

/** Displays a recorded project measurement when one exists. */
function ProjectMetric({ metric }: { metric?: string }) {
  if (!metric) return null;

  return (
    <p className="reading text-sm mt-3">
      {metric.includes("→") ? (
        <>
          {metric.split("→")[0]}
          <span className="reading-arrow">&#8594;</span>
          {metric.split("→")[1]}
        </>
      ) : (
        metric
      )}
    </p>
  );
}

/** Shows one project as a row: title and year, what it is, its result, tools, and links. */
function ProjectRow({ title, description, date, metric, skills, links }: ProjectDetail) {
  return (
    <article className="row">
      <div className="row-head">
        <h3 className="text-title text-balance">{title}</h3>
        <span className="text-meta whitespace-nowrap">{date}</span>
      </div>
      <p className="mt-2 text-muted leading-relaxed">{description}</p>
      <ProjectMetric metric={metric} />
      <p className="tag-line">{skills.join(", ")}</p>
      <ProjectLinks links={links} />
    </article>
  );
}

/** Renders the project index as rows in the shared split layout. */
export default function ProjectsSection() {
  return (
    <SplitSection
      id="projects"
      intro={sectionIntros.projects}
      aside={
        <a
          href="https://github.com/wahyuhiddayat"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm text-muted hover:text-accent transition-colors"
        >
          All on GitHub &#8599;
        </a>
      }
    >
      {projectsData.map((project) => (
        <ProjectRow key={project.title} {...project} />
      ))}
    </SplitSection>
  );
}
