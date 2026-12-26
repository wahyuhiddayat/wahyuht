import MethodBars from "@/components/MethodBars";
import ProjectPage, { NoteColumns, Paragraphs } from "@/components/ProjectPage";
import Section from "@/components/Section";
import { thesisData } from "@/data/thesis";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(thesisData);

/** Shows one real question and the provisions that answer it. */
function ExampleQuestion() {
  const { question, questionTranslation, source, provisions } = thesisData.problem;

  return (
    <div className="rounded-md bg-hairline/25 p-6 md:p-10">
      <p lang="id" className="text-2xl font-semibold leading-snug text-ink lg:text-3xl">
        &ldquo;{question}&rdquo;
      </p>
      <p className="mt-2 text-muted">{questionTranslation}</p>
      <p className="mt-8 text-sm text-muted">Where the answer is, in {source}</p>
      <dl className="mt-3">
        {provisions.map(({ reference, text }) => (
          <div key={reference} className="grid gap-x-8 border-t border-hairline py-3 sm:grid-cols-2">
            <dt className="font-medium leading-relaxed text-ink">{reference}</dt>
            <dd className="text-ink/80">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Pairs each compared method with the steps of the test, so the setup reads as one part. */
function TestSetup() {
  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
      <div>
        <h3 className="text-xl md:text-xl lg:text-xl">Three Ways to Search</h3>
        <dl className="mt-4 space-y-5">
          {thesisData.approaches.map(({ name, description }) => (
            <div key={name}>
              <dt className="font-semibold text-ink">{name}</dt>
              <dd className="mt-1 text-ink/80">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className="text-xl md:text-xl lg:text-xl">Three Steps to Compare Them</h3>
        <ol className="mt-4 space-y-5">
          {thesisData.steps.map(({ title, description }) => (
            <li key={title}>
              <p className="font-semibold text-ink">{title}</p>
              <p className="mt-1 text-ink/80">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Lists the remaining figures of the final test for readers who want the detail. */
function MeasurementTable() {
  return (
    <table className="mt-14 w-full table-fixed text-left">
      <caption className="pb-4 text-left text-lg font-semibold text-ink">More Measurements</caption>
      <thead>
        <tr className="border-t border-hairline text-sm text-muted">
          <th scope="col" className="w-1/2 py-3 pr-4 font-normal">Measure</th>
          <th scope="col" className="py-3 pr-4 font-normal">Vectorless</th>
          <th scope="col" className="py-3 font-normal">Vector</th>
        </tr>
      </thead>
      <tbody>
        {thesisData.measurements.map(({ measure, vectorless, vector }) => (
          <tr key={measure} className="border-t border-hairline align-top tabular-nums">
            <th scope="row" className="py-3 pr-4 font-normal text-ink/80">{measure}</th>
            <td className="py-3 pr-4 text-ink">{vectorless}</td>
            <td className="py-3 text-ink">{vector}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Tells the thesis from its main result to its limits, for readers who will not open the slides. */
export default function ThesisPage() {
  const { path, title, lead, facts, links, problem, results, cost, recommendations, limitations } = thesisData;
  const [rankingQuality, bothAnswers] = results.comparisons;
  const [tokensPerQuestion, averageTime] = cost.comparisons;

  return (
    <ProjectPage
      path={path}
      title={title}
      lead={lead}
      facts={facts}
      links={links}
      visual={
        <div className="grid gap-x-16 gap-y-10 rounded-md bg-hairline/25 p-6 md:grid-cols-2 md:p-10 lg:p-14">
          <MethodBars {...rankingQuality} />
          <MethodBars {...averageTime} />
        </div>
      }
    >
      <Section id="problem" title="The Problem">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <Paragraphs paragraphs={problem.paragraphs} />
          <ExampleQuestion />
        </div>
      </Section>
      <Section id="approach" title="How I Tested It">
        <TestSetup />
      </Section>
      <Section id="results" title="Results and Cost">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="space-y-8">
            <Paragraphs paragraphs={results.paragraphs} />
            <MethodBars {...bothAnswers} />
          </div>
          <div className="space-y-8">
            <Paragraphs paragraphs={cost.paragraphs} />
            <MethodBars {...tokensPerQuestion} />
          </div>
        </div>
        <MeasurementTable />
      </Section>
      <Section id="recommendations" title="Which One to Use">
        {recommendations.map(({ situation, setup, reason }) => (
          <div key={situation} className="row">
            <h3>{situation}</h3>
            <p className="text-ink">{setup}</p>
            <p className="max-w-[36rem] text-ink/80">{reason}</p>
          </div>
        ))}
      </Section>
      <Section id="limitations" title="Limitations">
        <NoteColumns notes={limitations} />
      </Section>
    </ProjectPage>
  );
}
