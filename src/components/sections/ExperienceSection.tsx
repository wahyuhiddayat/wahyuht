import SplitSection from "@/components/SplitSection";
import OrganizationLogo from "@/components/OrganizationLogo";
import { experienceData, type Experience, type Role } from "@/data/experience";
import { sectionIntros } from "@/data/sections";

/** Shows one described role: title and period, its working arrangement, the paragraph, and its skills. */
function RoleEntry({ role }: { role: Role }) {
  const { position, employmentType, period, details } = role;

  return (
    <li>
      <div className="row-head">
        <h4 className="font-medium text-ink text-balance">{position}</h4>
        <span className="text-meta whitespace-nowrap">{period}</span>
      </div>
      {employmentType && <p className="mt-0.5 text-sm text-muted">{employmentType}</p>}
      {details?.description && <p className="mt-2 body-text">{details.description}</p>}
      {details?.skills?.length ? <p className="tag-line">{details.skills.join(", ")}</p> : null}
    </li>
  );
}

/**
 * Shows one organization as a row: its name as the heading, then each described
 * role. Roles without a description fold into one closing line, since a bare
 * title on its own row adds length without information.
 */
function ExperienceItem({ company, logo, url, roles }: Experience) {
  const describedRoles = roles.filter((role) => role.details);
  const earlierRoles = roles.filter((role) => !role.details);

  return (
    <article className="row group/org">
      <div className="flex items-center gap-3">
        <div className="grayscale opacity-80 transition group-hover/org:grayscale-0 group-hover/org:opacity-100">
          <OrganizationLogo src={logo} alt={`${company} logo`} />
        </div>
        <h3 className="text-title text-balance">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              {company}
            </a>
          ) : (
            company
          )}
        </h3>
      </div>

      <ol className="mt-4 space-y-6">
        {describedRoles.map((role) => (
          <RoleEntry key={role.position} role={role} />
        ))}
      </ol>

      {earlierRoles.length > 0 && (
        <p className="mt-4 text-sm text-muted">
          Earlier:{" "}
          {earlierRoles.map((role, index) => (
            <span key={role.position}>
              {index > 0 && ", "}
              {role.position} <span className="font-mono text-xs">({role.period})</span>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}

/** Renders Wahyu's professional and organizational experience. */
export default function ExperienceSection() {
  return (
    <SplitSection id="experience" intro={sectionIntros.experience}>
      {experienceData.map((experience) => (
        <ExperienceItem key={experience.company} {...experience} />
      ))}
    </SplitSection>
  );
}
