import OrganizationLogo from "@/components/OrganizationLogo";
import { educationData } from "@/data/education";

/** Lists Wahyu's degrees beside the section heading, since the list is short. */
export default function EducationSection() {
  return (
    <section id="education" className="section columns gap-y-8">
      <h2>Education</h2>
      <ul className="grid gap-6 md:col-span-2">
        {educationData.map(({ degree, institution, period, logo, url }) => (
          <li key={`${institution}-${degree}`} className="flex gap-3">
            <OrganizationLogo src={logo} alt={`${institution} logo`} />
            <div className="flex flex-1 flex-col sm:flex-row sm:justify-between sm:gap-8">
              <div>
                <h3>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                      {institution}
                    </a>
                  ) : (
                    institution
                  )}
                </h3>
                <p className="text-ink/80">{degree}</p>
              </div>
              <span className="text-meta">{period}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
