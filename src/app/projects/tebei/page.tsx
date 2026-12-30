import BarComparison from "@/components/BarComparison";
import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { tebeiData } from "@/data/tebei";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(tebeiData);

const SCREENSHOT_RATIO = "aspect-[2400/1558]";

/** Shows how measuring every part of the search led to a simple and fast one. */
export default function TebeiPage() {
  const { path, title, byline, lead, links, screenshot, problem, approach, results, techniqueComparison, harderSearches, app, photoSearchScreenshot, limitations } =
    tebeiData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={screenshot} ratio={SCREENSHOT_RATIO} isScreenshot className="mt-8" />
      <Section {...problem} />
      <Section {...approach} />
      <Section {...results}>
        <BarComparison {...techniqueComparison} />
      </Section>
      <Section {...harderSearches} />
      <Section {...app}>
        <Snapshot photo={photoSearchScreenshot} ratio={SCREENSHOT_RATIO} isScreenshot />
      </Section>
      <Section {...limitations} />
    </ProjectPage>
  );
}
