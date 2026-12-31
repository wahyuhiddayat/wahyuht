import BarComparison from "@/components/BarComparison";
import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { ctScansData } from "@/data/ct-scans";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(ctScansData);

/** Shows how well the networks did, where they failed, and why the score fell on new scans. */
export default function CtScansPage() {
  const { path, title, byline, lead, links, picture, problem, approach, sides, scoreDrop, scores, limitations } = ctScansData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={picture} ratio="aspect-video" isScreenshot isOpening className="mt-8" />
      <Section {...problem} />
      <Section {...approach} />
      <Section {...sides} />
      <Section {...scoreDrop}>
        <BarComparison {...scores} />
      </Section>
      <Section {...limitations} />
    </ProjectPage>
  );
}
