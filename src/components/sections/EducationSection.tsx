import SplitSection from "@/components/SplitSection";
import OrganizationLogo from "@/components/OrganizationLogo";
import { educationData, type Education } from "@/data/education";
import { sectionIntros } from "@/data/sections";

/** Shows one degree as a row: institution with logo, then the degree and period. */
function EducationItem({ degree, institution, period, logo, url }: Education) {
  return (
    <article className="row">
      <div className="flex items-center gap-3">
        <OrganizationLogo src={logo} alt={`${institution} logo`} />
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted hover:text-accent transition-colors"
          >
            {institution}
          </a>
        ) : (
          <p className="text-sm font-medium text-muted">{institution}</p>
        )}
      </div>

      <div className="row-head mt-4">
        <h3 className="text-title">{degree}</h3>
        <span className="text-meta whitespace-nowrap">{period}</span>
      </div>
    </article>
  );
}

/** Renders Wahyu's education history. */
export default function EducationSection() {
  return (
    <SplitSection id="education" intro={sectionIntros.education}>
      {educationData.map((education) => (
        <EducationItem key={`${education.institution}-${education.degree}`} {...education} />
      ))}
    </SplitSection>
  );
}
