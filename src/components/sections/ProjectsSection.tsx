import HomeSection from "@/components/HomeSection";
import { projectsData, type ProjectDetail } from "@/data/projects";

/** Shows a project's title, linked to its own page or else to its site or code. */
function ProjectTitle({ project }: { project: ProjectDetail }) {
  const url = project.pagePath ?? project.links?.website ?? project.links?.github;
  if (!url) return project.title;

  return (
    <a href={url} className="text-link">
      {project.title}
    </a>
  );
}

/** Describes the featured projects, then names the others, with every year in the last columns. */
export default function ProjectsSection() {
  const featuredProjects = projectsData.filter(({ featured }) => featured);
  const otherProjects = projectsData.filter(({ featured }) => !featured);

  return (
    <HomeSection id="projects" title="Projects">
      <ul className="space-y-10">
        {featuredProjects.map((project) => (
          <li key={project.title} className="lg:grid lg:grid-cols-9 lg:gap-x-8">
            <div className="lg:col-span-6">
              <h3>
                <ProjectTitle project={project} />
              </h3>
              <p className="mt-2 max-w-[36rem] text-ink/80">{project.description}</p>
            </div>
            <p className="text-meta hidden lg:col-span-3 lg:block">{project.date}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-12 space-y-2">
        {otherProjects.map((project) => (
          <li key={project.title} className="flex justify-between gap-x-8 lg:grid lg:grid-cols-9">
            <span className="lg:col-span-6">
              <ProjectTitle project={project} />
            </span>
            <span className="text-meta lg:col-span-3">{project.date}</span>
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
