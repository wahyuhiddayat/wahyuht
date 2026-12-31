import BarComparison from "@/components/BarComparison";
import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { thesisData } from "@/data/thesis";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(thesisData);

/** Tells the thesis from its question to its limits, for readers who will not open the slides. */
export default function ThesisPage() {
  const { path, title, byline, lead, links, picture, problem, example, approach, finalists, results, rankingQuality, cost, limitations } = thesisData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={picture} ratio="aspect-video" isScreenshot isOpening className="mt-8" />
      <Section {...problem}>
        <div className="-mt-4 space-y-4 text-ink/80">
          <blockquote className="pl-5">
            <p lang="id" className="text-ink">
              &ldquo;{example.query}&rdquo;
            </p>
            <p>(English: &ldquo;{example.translation}&rdquo;)</p>
          </blockquote>
          <p>{example.explanation}</p>
        </div>
      </Section>
      <Section {...approach}>
        <ul className="-mt-4 list-disc space-y-3 pl-5 text-ink/80">
          {finalists.map(({ name, steps }) => (
            <li key={name}>
              <p>
                <span className="text-ink">{name}:</span> {steps}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section {...results}>
        <BarComparison {...rankingQuality} />
      </Section>
      <Section {...cost} />
      <Section {...limitations} />
    </ProjectPage>
  );
}
