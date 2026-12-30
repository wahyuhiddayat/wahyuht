import BarComparison from "@/components/BarComparison";
import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import { thesisData } from "@/data/thesis";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(thesisData);

/** Tells the thesis from its question to its limits, for readers who will not open the slides. */
export default function ThesisPage() {
  const { path, title, byline, lead, links, problem, example, approach, results, rankingQuality, cost, limitations } = thesisData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Section {...problem}>
        <p className="-mt-4 text-ink/80">
          <span lang="id" className="text-ink">
            &ldquo;{example.question}&rdquo;
          </span>{" "}
          {example.explanation}
        </p>
      </Section>
      <Section {...approach} />
      <Section {...results}>
        <BarComparison {...rankingQuality} />
      </Section>
      <Section {...cost} />
      <Section {...limitations} />
    </ProjectPage>
  );
}
