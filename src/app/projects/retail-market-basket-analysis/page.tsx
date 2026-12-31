import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { retailData } from "@/data/retail";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(retailData);

/** Shows what each customer segment buys together, which pairs stand out, and how far to trust them. */
export default function RetailPage() {
  const { path, title, byline, lead, links, picture, problem, approach, steps, thresholds } = retailData;
  const { reliablePairs, strongestRules, anomalousPairs, demo, limitations } = retailData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={picture} ratio="aspect-video" isScreenshot isOpening className="mt-8" />
      <Section {...problem} />
      <Section {...approach}>
        <div className="-mt-4 space-y-4 text-ink/80">
          <ul className="list-disc space-y-3 pl-5">
            {steps.map(({ name, explanation }) => (
              <li key={name}>
                <p>
                  <span className="text-ink">{name}:</span> {explanation}
                </p>
              </li>
            ))}
          </ul>
          <p>{thresholds}</p>
        </div>
      </Section>
      <Section {...reliablePairs}>
        <ul className="-mt-4 list-disc space-y-3 pl-5 text-ink/80">
          {strongestRules.map(({ segment, rule }) => (
            <li key={segment}>
              <p>
                <span className="text-ink">{segment}:</span> {rule}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section {...anomalousPairs}>
        <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
          {demo.map((step) => (
            <Snapshot key={step.src} photo={step} ratio="aspect-[2400/1558]" isScreenshot />
          ))}
        </div>
      </Section>
      <Section {...limitations} />
    </ProjectPage>
  );
}
