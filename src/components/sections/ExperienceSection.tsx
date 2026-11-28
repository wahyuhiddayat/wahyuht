'use client';

import SectionHeading from "@/components/SectionHeading";
import OrganizationLogo from "@/components/OrganizationLogo";
import { experienceData, type Experience, type Role } from "@/data/experience";

/**
 * Shows one role: title and period on one line, the paragraph beneath, and its
 * skills as small chips.
 *
 * `onTimeline` draws the marker that sits on the organization's vertical rule
 * when it has several roles.
 */
function RoleEntry({ role, onTimeline }: { role: Role; onTimeline: boolean }) {
  const { position, period, details } = role;

  return (
    <li className="relative">
      {onTimeline && (
        <span
          aria-hidden="true"
          className="absolute -left-[29px] top-4 w-2 h-2 rounded-full bg-muted ring-4 ring-paper"
        />
      )}

      <div className="entry-title-row">
        <h3 className="text-title entry-title text-balance">{position}</h3>
        <span className="text-meta entry-period whitespace-nowrap">{period}</span>
      </div>

      {details?.description && (
        <p className="mt-2 text-muted leading-relaxed max-w-[70ch]">{details.description}</p>
      )}

      {details?.skills?.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {details.skills.map((skill) => (
            <span key={skill} className="chip">
              {skill}
            </span>
          ))}
        </div>
      ) : null}
    </li>
  );
}

/** Shows one organization with its roles; several roles hang off a vertical timeline. */
function ExperienceItem({ company, logo, url, roles }: Experience) {
  const onTimeline = roles.length > 1;

  return (
    <article className="entry entry-stacked">
      <div className="entry-org">
        <OrganizationLogo src={logo} alt={`${company} logo`} />
        <div className="entry-org-name">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink text-balance hover:text-accent transition-colors"
            >
              {company}
            </a>
          ) : (
            <p className="font-semibold text-ink text-balance">{company}</p>
          )}
        </div>
      </div>

      <ol className={`entry-body space-y-8 ${onTimeline ? "border-hairline" : ""}`}>
        {roles.map((role) => (
          <RoleEntry key={role.position} role={role} onTimeline={onTimeline} />
        ))}
      </ol>
    </article>
  );
}

/** Renders Wahyu's professional and organizational experience. */
export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <SectionHeading title="Experience" />
      <div>
        {experienceData.map((experience) => (
          <ExperienceItem key={experience.company} {...experience} />
        ))}
      </div>
    </section>
  );
}
