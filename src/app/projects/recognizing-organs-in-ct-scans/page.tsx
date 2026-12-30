import Image from "next/image";
import BarComparison from "@/components/BarComparison";
import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import { ctScansData } from "@/data/ct-scans";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(ctScansData);

/** Puts the left and right image of each organ next to each other, so the reader sees why they get mixed up. */
function SidePairs() {
  const { organs, caption } = ctScansData.sidePairs;

  return (
    <figure className="text-sm">
      <div className="grid grid-cols-3 gap-x-4 sm:gap-x-6">
        {organs.map((organ) => (
          <div key={organ}>
            <div className="grid gap-1 sm:grid-cols-2">
              {["left", "right"].map((side) => (
                <Image
                  key={side}
                  src={`/images/projects/ct-scans/${side}-${organ.toLowerCase()}.webp`}
                  alt={`CT image of a ${side} ${organ.toLowerCase()}`}
                  width={224}
                  height={224}
                  className="aspect-square w-full object-cover"
                />
              ))}
            </div>
            <p className="mt-2">{organ}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 max-w-[30rem] leading-snug text-muted">{caption}</figcaption>
    </figure>
  );
}

/** Shows how well the networks did, where they failed, and why the score fell on new scans. */
export default function CtScansPage() {
  const { path, title, byline, lead, links, problem, approach, sides, scoreDrop, scores, limitations } = ctScansData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Section {...problem} />
      <Section {...approach} />
      <Section {...sides}>
        <SidePairs />
      </Section>
      <Section {...scoreDrop}>
        <BarComparison {...scores} />
      </Section>
      <Section {...limitations} />
    </ProjectPage>
  );
}
