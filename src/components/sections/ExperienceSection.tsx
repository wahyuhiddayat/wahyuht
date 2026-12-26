import OrganizationLogo from "@/components/OrganizationLogo";
import Photo from "@/components/Photo";
import Section from "@/components/Section";
import { experienceData, type Experience } from "@/data/experience";
import { personalData } from "@/data/personal";

/** Names an organization, linked when it has a website. */
function OrganizationName({ company, url }: Pick<Experience, "company" | "url">) {
  if (!url) return <>{company}</>;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
      {company}
    </a>
  );
}

/** Lists Wahyu's experience beside one photo, which stays in view while the longer list scrolls. */
export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <div className="grid gap-x-8 gap-y-8 md:grid-cols-12 lg:gap-x-14">
        <div className="md:col-span-4 lg:col-span-5">
          <div className="md:sticky md:top-24">
            <Photo
              photo={personalData.photos.cafe}
              ratio="rounded-md aspect-[4/5] md:aspect-[3/4]"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 32vw, 100vw"
            />
          </div>
        </div>
        <ol className="md:col-span-8 lg:col-span-7">
          {experienceData.map(({ company, logo, url, roles: [role] }) => (
            <li key={company} className="border-t border-hairline py-6 first:border-0 first:pt-0">
              <div className="flex gap-3">
                <OrganizationLogo src={logo} alt={`${company} logo`} />
                <div className="flex flex-1 flex-col lg:flex-row lg:justify-between lg:gap-6">
                  <div>
                    <h3>{role.position}</h3>
                    <p className="text-sm text-muted">
                      <OrganizationName company={company} url={url} />
                    </p>
                  </div>
                  <span className="text-meta">{role.period}</span>
                </div>
              </div>
              <p className="mt-2 text-ink/80 sm:pl-[3.75rem]">{role.details?.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
