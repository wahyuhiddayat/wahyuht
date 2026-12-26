import OrganizationLogo from "@/components/OrganizationLogo";
import Section from "@/components/Section";
import { educationData } from "@/data/education";
import { skillsData } from "@/data/skills";

/** Joins skills and education in one list, since education is a single entry. */
export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills and Education">
      <dl>
        {skillsData.map(({ title, skills }) => (
          <div key={title} className="grid gap-x-8 gap-y-1 border-t border-hairline py-4 md:grid-cols-[14rem_1fr]">
            <dt className="font-semibold text-ink">{title}</dt>
            <dd className="max-w-[42rem] text-ink/80">{skills}</dd>
          </div>
        ))}
      </dl>
      {educationData.map(({ degree, institution, period, logo }) => (
        <div key={degree} className="flex gap-3 border-t border-hairline pt-6">
          <OrganizationLogo src={logo} alt={`${institution} logo`} />
          <div className="flex flex-1 flex-col sm:flex-row sm:justify-between">
            <div>
              <h3>{institution}</h3>
              <p className="text-ink/80">{degree}</p>
            </div>
            <span className="text-meta">{period}</span>
          </div>
        </div>
      ))}
    </Section>
  );
}
