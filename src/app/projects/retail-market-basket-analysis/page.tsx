import BarComparison from "@/components/BarComparison";
import ProjectPage, { NoteColumns, Paragraphs } from "@/components/ProjectPage";
import Screenshot from "@/components/Screenshot";
import Section from "@/components/Section";
import { retailData } from "@/data/retail";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(retailData);

/** Shows what each customer segment buys together and how far to trust it. */
export default function RetailPage() {
  const { path, title, lead, facts, links, screenshot, problem, spending, steps, resultsIntro, combinations, limitations } = retailData;

  return (
    <ProjectPage
      path={path}
      title={title}
      lead={lead}
      facts={facts}
      links={links}
      visual={
        // The crop keeps the hosting badges at the bottom of the screenshot out of view
        <Screenshot {...screenshot} aspect="aspect-[2/1]" sizes="(min-width: 1280px) 1216px, 100vw" priority />
      }
    >
      <Section id="problem" title="The Problem">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <Paragraphs paragraphs={problem} />
          <BarComparison {...spending} />
        </div>
      </Section>
      <Section id="approach" title="What We Did">
        <NoteColumns notes={steps} />
      </Section>
      <Section id="results" title="What Sells Together">
        <p className="max-w-[44rem] text-lg text-ink/80">{resultsIntro}</p>
        <div className="mt-8">
          {combinations.map(({ segment, customers, pair, strength }) => (
            <div key={segment} className="row">
              <div>
                <h3>{segment}</h3>
                <p className="text-sm text-muted">{customers}</p>
              </div>
              <p className="font-medium text-ink">{pair}</p>
              <p className="text-ink/80">{strength}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="limitations" title="Limitations">
        <NoteColumns notes={limitations} />
      </Section>
    </ProjectPage>
  );
}
