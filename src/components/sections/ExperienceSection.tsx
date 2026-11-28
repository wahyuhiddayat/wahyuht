'use client';

import SplitSection from "@/components/SplitSection";
import OrganizationLogo from "@/components/OrganizationLogo";
import { experienceData, type Experience, type Role } from "@/data/experience";
import { sectionIntros } from "@/data/sections";

/** Shows one role: title and period on one line, the paragraph beneath, and its skills as a mono line. */
function RoleEntry({ role }: { role: Role }) {
  const { position, period, details } = role;

  return (
    <li>
      <div className="row-head">
        <h3 className="text-title text-balance">{position}</h3>
        <span className="text-meta whitespace-nowrap">{period}</span>
      </div>

      {details?.description && (
        <p className="mt-2 text-muted leading-relaxed">{details.description}</p>
      )}

      {details?.skills?.length ? <p className="tag-line">{details.skills.join(", ")}</p> : null}
    </li>
  );
}

/** Shows one organization as a row: its name with logo, then each role held there. */
function ExperienceItem({ company, logo, url, roles }: Experience) {
  return (
    <article className="row">
      <div className="flex items-center gap-3">
        <OrganizationLogo src={logo} alt={`${company} logo`} />
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted hover:text-accent transition-colors"
          >
            {company}
          </a>
        ) : (
          <p className="text-sm font-medium text-muted">{company}</p>
        )}
      </div>

      <ol className="mt-4 space-y-6">
        {roles.map((role) => (
          <RoleEntry key={role.position} role={role} />
        ))}
      </ol>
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
