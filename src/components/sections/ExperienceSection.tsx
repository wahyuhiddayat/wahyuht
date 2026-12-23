import OrganizationLogo from "@/components/OrganizationLogo";
import Photo from "@/components/Photo";
import { experienceData, type Experience } from "@/data/experience";
import { personalData } from "@/data/personal";

/** Shows one organization as a row: logo, name and role, one sentence on the work, and the period. */
function ExperienceItem({ company, logo, url, roles }: Experience) {
  const [currentRole] = roles;
  const { position, period, details } = currentRole;

  return (
    <li className="row">
      <div className="flex gap-3">
        <OrganizationLogo src={logo} alt={`${company} logo`} />
        <div>
          <h3>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                {company}
              </a>
            ) : (
              company
            )}
          </h3>
          <p className="text-sm text-muted">{position}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 pl-[3.75rem] md:col-span-2 md:pl-0 lg:flex-row lg:justify-between lg:gap-8">
        {details && <p className="max-w-[36rem] text-ink/80">{details.summary}</p>}
        <span className="text-meta">{period}</span>
      </div>
    </li>
  );
}

/** Lists Wahyu's experience, then closes with one row of three equal photos. */
export default function ExperienceSection() {
  const { telkom, campus, faculty } = personalData.photos;

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>
      <ol className="mt-10">
        {experienceData.map((experience) => (
          <ExperienceItem key={experience.company} {...experience} />
        ))}
      </ol>
      <div className="columns mt-8 gap-y-8 sm:grid-cols-3">
        {[telkom, campus, faculty].map((photo) => (
          <Photo
            key={photo.src}
            photo={photo}
            ratio="aspect-[3/2]"
            sizes="(min-width: 2400px) 480px, (min-width: 1920px) 432px, (min-width: 1280px) 384px, (min-width: 640px) 31vw, 100vw"
          />
        ))}
      </div>
    </section>
  );
}
