import BarComparison from "@/components/BarComparison";
import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { tebeiData } from "@/data/tebei";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(tebeiData);

/** Shows how measuring every part of the search led to a simple and fast one. */
export default function TebeiPage() {
  const { path, title, byline, lead, links, picture, problem, approach, techniques, testSetup, results, techniqueComparison, harderSearches, app, demo, limitations } =
    tebeiData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={picture} ratio="aspect-video" isScreenshot isOpening className="mt-8" />
      <Section {...problem} />
      <Section {...approach}>
        <div className="-mt-4 space-y-4 text-ink/80">
          <ul className="list-disc space-y-3 pl-5">
            {techniques.map((technique) => (
              <li key={technique}>
                <p>{technique}</p>
              </li>
            ))}
          </ul>
          {testSetup.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section {...results}>
        <BarComparison {...techniqueComparison} />
        <div className="mt-8 space-y-4 text-ink/80">
          {harderSearches.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section {...app}>
        <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
          {demo.map((step) => (
            <Snapshot key={step.src} photo={step} ratio="aspect-[2400/1553]" isScreenshot />
          ))}
        </div>
      </Section>
      <Section {...limitations} />
    </ProjectPage>
  );
}
