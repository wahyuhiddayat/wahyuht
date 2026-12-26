import BarComparison from "@/components/BarComparison";
import ProjectPage, { NoteColumns, Paragraphs } from "@/components/ProjectPage";
import Screenshot from "@/components/Screenshot";
import Section from "@/components/Section";
import { tebeiData } from "@/data/tebei";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(tebeiData);

/** Shows how measuring every part of the search led to a simpler and faster one. */
export default function TebeiPage() {
  const { path, title, lead, facts, links, screenshot, photoSearch, headline, problem, steps, resultsIntro, techniqueComparisons, harderSearches, scaling, limitations } =
    tebeiData;

  return (
    <ProjectPage
      path={path}
      title={title}
      lead={lead}
      facts={facts}
      links={links}
      visual={
        <div className="space-y-10">
          <Screenshot {...screenshot} aspect="aspect-[2400/1558]" sizes="(min-width: 1280px) 1216px, 100vw" priority />
          <div className="grid gap-x-16 gap-y-10 rounded-md bg-hairline/25 p-6 md:grid-cols-2 md:p-10 lg:p-14">
            {headline.map((comparison) => (
              <BarComparison key={comparison.title} {...comparison} />
            ))}
          </div>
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
      <Section id="approach" title="How I Tested It">
        <NoteColumns notes={steps} />
      </Section>
      <Section id="results" title="What Was Worth Keeping">
        <p className="max-w-[44rem] text-lg text-ink/80">{resultsIntro}</p>
        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {techniqueComparisons.map((comparison) => (
            <BarComparison key={comparison.title} {...comparison} />
          ))}
        </div>
      </Section>
      <Section id="harder-searches" title="Harder Searches">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {harderSearches.map(({ paragraph, comparison }) => (
            <div key={comparison.title} className="space-y-8">
              <Paragraphs paragraphs={[paragraph]} />
              <BarComparison {...comparison} />
            </div>
          ))}
        </div>
      </Section>
      <Section id="interface" title="The App">
        <Paragraphs paragraphs={[photoSearch.intro]} />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {photoSearch.screenshots.map((photoSearchScreenshot) => (
            <Screenshot
              key={photoSearchScreenshot.src}
              {...photoSearchScreenshot}
              aspect="aspect-[2400/1558]"
              sizes="(min-width: 1280px) 598px, (min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>
      </Section>
      <Section id="scaling" title="Serving More People">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <Paragraphs paragraphs={scaling.paragraphs} />
          <BarComparison {...scaling.comparison} />
        </div>
      </Section>
      <Section id="limitations" title="Limitations">
        <NoteColumns notes={limitations} />
      </Section>
    </ProjectPage>
  );
}
