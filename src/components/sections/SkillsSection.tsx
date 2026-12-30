import HomeSection from "@/components/HomeSection";
import OrganizationLogo from "@/components/OrganizationLogo";
import OrganizationName from "@/components/OrganizationName";
import { educationData } from "@/data/education";
import { skillsData } from "@/data/skills";

/** Lists the degree the same way as a role, then the skills by area. */
export default function SkillsSection() {
  return (
    <>
      <HomeSection id="education" title="Education">
        {educationData.map(({ degree, institution, period, logo, url }) => (
          <div key={degree} className="lg:grid lg:grid-cols-9 lg:gap-x-8">
            <div className="flex gap-3 lg:col-span-6">
              <OrganizationLogo src={logo} alt="" />
              <div>
                <h3>{degree}</h3>
                <p>
                  <OrganizationName name={institution} url={url} />
                </p>
                <p className="text-meta lg:hidden">{period}</p>
              </div>
            </div>
            <p className="text-meta hidden lg:col-span-3 lg:block">{period}</p>
          </div>
        ))}
      </HomeSection>
      <HomeSection id="skills" title="Skills">
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillsData.map(({ title, skills }) => (
            <div key={title}>
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 text-ink/80">{skills}</dd>
            </div>
          ))}
        </dl>
      </HomeSection>
    </>
  );
}
