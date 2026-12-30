import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { retailData } from "@/data/retail";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(retailData);

/** Shows what each customer segment buys together, which pairs stand out, and how far to trust them. */
export default function RetailPage() {
  const { path, title, byline, lead, links, screenshot, problem, approach, results, combinations, anomalies, limitations } = retailData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={screenshot} ratio="aspect-[2400/1558]" isScreenshot className="mt-8" />
      <Section {...problem} />
      <Section {...approach} />
      <Section {...results}>
        <ul className="space-y-4">
          {combinations.map(({ pair, segment, strength }) => (
            <li key={segment}>
              <h3>{pair}</h3>
              <p className="text-ink/80">
                {segment}, {strength}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section {...anomalies} />
      <Section {...limitations} />
    </ProjectPage>
  );
}
