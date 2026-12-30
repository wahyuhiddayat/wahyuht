import HomeSection from "@/components/HomeSection";
import OrganizationLogo from "@/components/OrganizationLogo";
import OrganizationName from "@/components/OrganizationName";
import { experienceData } from "@/data/experience";

/** Lists every role with its organization's logo, and its period in the last columns. */
export default function ExperienceSection() {
  return (
    <HomeSection id="experience" title="Experience">
      <ul className="space-y-10">
        {experienceData.flatMap(({ company, logo, url, roles }) =>
          roles.map(({ position, period, details }) => (
            <li key={`${company} ${position}`} className="lg:grid lg:grid-cols-9 lg:gap-x-8">
              <div className="flex gap-3 lg:col-span-6">
                <OrganizationLogo src={logo} alt="" />
                <div>
                  <h3>{position}</h3>
                  <p>
                    <OrganizationName name={company} url={url} />
                  </p>
                  <p className="text-meta lg:hidden">{period}</p>
                  <p className="mt-2 text-ink/80">{details?.summary}</p>
                </div>
              </div>
              <p className="text-meta hidden lg:col-span-3 lg:block">{period}</p>
            </li>
          )),
        )}
      </ul>
    </HomeSection>
  );
}
