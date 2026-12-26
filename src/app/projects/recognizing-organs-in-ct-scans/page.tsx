import Image from "next/image";
import BarComparison from "@/components/BarComparison";
import ProjectPage, { NoteColumns, Paragraphs } from "@/components/ProjectPage";
import Section from "@/components/Section";
import { ctScansData } from "@/data/ct-scans";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(ctScansData);

/** Puts the left and right image of each organ next to each other, so the reader sees why they get mixed up. */
function SidePairs() {
  const { pairs, source } = ctScansData.sides;

  return (
    <figure>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
        {pairs.map(({ organ, mistakes }) => (
          <div key={organ}>
            <div className="grid grid-cols-2 gap-2">
              {["Left", "Right"].map((side) => (
                <div key={side}>
                  <div className="relative aspect-square overflow-hidden rounded-md border border-ink/20">
                    <Image
                      src={`/images/projects/ct-scans/${side.toLowerCase()}-${organ.toLowerCase()}.webp`}
                      alt={`CT image of a ${side.toLowerCase()} ${organ.toLowerCase()}`}
                      fill
                      sizes="(min-width: 640px) 190px, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-sm text-muted">{side}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-2">{organ}</h3>
            <p className="text-ink/80">{mistakes}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 text-sm text-muted">{source}</figcaption>
    </figure>
  );
}

/** Shows how well the networks did, where they failed, and why the score fell on new scans. */
export default function CtScansPage() {
  const { path, title, lead, facts, links, headline, problem, steps, networksIntro, networks, sides, scoreDrop, limitations } = ctScansData;

  return (
    <ProjectPage
      path={path}
      title={title}
      lead={lead}
      facts={facts}
      links={links}
      visual={
        <div className="grid gap-x-16 gap-y-10 rounded-md bg-hairline/25 p-6 md:grid-cols-2 md:p-10 lg:p-14">
          {headline.map((comparison) => (
            <BarComparison key={comparison.title} {...comparison} />
          ))}
        </div>
      }
    >
      <Section id="problem" title="The Problem">
        <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
          {problem.map((paragraph) => (
            <Paragraphs key={paragraph} paragraphs={[paragraph]} />
          ))}
        </div>
      </Section>
      <Section id="approach" title="What I Did">
        <NoteColumns notes={steps} />
      </Section>
      <Section id="results" title="How the Networks Compare">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <p className="max-w-[40rem] text-lg text-ink/80">{networksIntro}</p>
          <BarComparison {...networks} />
        </div>
      </Section>
      <Section id="sides" title="Left or Right">
        <Paragraphs paragraphs={[sides.paragraph]} />
        <div className="mt-8">
          <SidePairs />
        </div>
      </Section>
      <Section id="score-drop" title="Why the Score Fell">
        <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
          {scoreDrop.map((paragraph) => (
            <Paragraphs key={paragraph} paragraphs={[paragraph]} />
          ))}
        </div>
      </Section>
      <Section id="limitations" title="Limitations">
        <NoteColumns notes={limitations} />
      </Section>
    </ProjectPage>
  );
}
