import type { Metadata } from "next";
import Link from "next/link";
import MethodBars from "@/components/MethodBars";
import { thesisData, type MethodComparison } from "@/data/thesis";

export const metadata: Metadata = {
  title: thesisData.title,
  description: thesisData.metaDescription,
  alternates: { canonical: thesisData.path },
  openGraph: {
    type: "article",
    url: thesisData.path,
    title: thesisData.title,
    description: thesisData.metaDescription,
    images: ["/images/profile/portrait.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: thesisData.title,
    description: thesisData.metaDescription,
    images: ["/images/profile/portrait.jpg"],
  },
};

/** Lists titled notes in three equal columns. */
function NoteColumns({ notes }: { notes: { title: string; description: string }[] }) {
  return (
    <div className="columns mt-10 gap-y-8">
      {notes.map(({ title, description }) => (
        <div key={title} className="border-t border-hairline pt-6">
          <h3>{title}</h3>
          <p className="mt-2 max-w-[36rem] text-ink/80">{description}</p>
        </div>
      ))}
    </div>
  );
}

/** Puts an explanation beside two charts, one block per column. */
function Findings({ paragraphs, comparisons }: { paragraphs: string[]; comparisons: MethodComparison[] }) {
  return (
    <div className="columns mt-10 gap-y-10">
      <div className="space-y-4 border-t border-hairline pt-6">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-[36rem] text-ink/80">
            {paragraph}
          </p>
        ))}
      </div>
      {comparisons.map((comparison) => (
        <MethodBars key={comparison.title} {...comparison} />
      ))}
    </div>
  );
}

/** Tells the thesis from the question to its limits, for readers who will not open the slides. */
export default function ThesisPage() {
  const { problem, results, cost, links } = thesisData;

  return (
    <article>
      <header className="pb-16 pt-8 lg:pb-24 lg:pt-12">
        <Link href="/#projects" className="text-link inline-block py-2 text-sm">
          Back to projects
        </Link>
        <h1 className="mt-6 max-w-[56rem] text-balance">{thesisData.title}</h1>
        <div className="columns mt-8 gap-y-10 lg:mt-12">
          <div className="md:col-span-2">
            <p className="max-w-[40rem] text-lg text-ink/80 lg:text-xl lg:leading-relaxed">{thesisData.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={links.slides} target="_blank" rel="noopener noreferrer" className="button-solid">
                View slides (PDF)
              </a>
              <a href={links.code} target="_blank" rel="noopener noreferrer" className="button-outline">
                Source code
              </a>
              <a href={links.dataset} target="_blank" rel="noopener noreferrer" className="button-outline">
                Dataset
              </a>
            </div>
          </div>
          <dl className="grid content-start gap-4 text-sm">
            {thesisData.facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="text-base text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="section">
        <h2>The Problem</h2>
        <div className="columns mt-10 gap-y-10">
          <div className="space-y-4 border-t border-hairline pt-6">
            {problem.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[36rem] text-ink/80">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="border-t border-hairline pt-6 md:col-span-2">
            <p lang="id" className="text-2xl font-semibold leading-snug text-ink lg:text-3xl">
              &ldquo;{problem.question}&rdquo;
            </p>
            <p className="mt-2 text-muted">{problem.questionTranslation}</p>
            <p className="mt-8 text-sm text-muted">Where the answer is, in {problem.source}</p>
            <dl className="mt-3">
              {problem.provisions.map(({ reference, text }) => (
                <div key={reference} className="grid gap-x-8 border-t border-hairline py-3 sm:grid-cols-2">
                  <dt className="font-medium leading-relaxed text-ink">{reference}</dt>
                  <dd className="text-ink/80">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Three Ways to Search</h2>
        <NoteColumns notes={thesisData.approaches.map(({ name, description }) => ({ title: name, description }))} />
      </section>

      <section className="section">
        <h2>How I Tested Them</h2>
        <NoteColumns notes={thesisData.steps} />
      </section>

      <section className="section">
        <h2>Results</h2>
        <Findings paragraphs={results.paragraphs} comparisons={results.comparisons} />
      </section>

      <section className="section">
        <h2>Cost</h2>
        <Findings paragraphs={cost.paragraphs} comparisons={cost.comparisons} />
        {/* The cell offsets line the equal table columns up with the page grid, which has gaps */}
        <table className="mt-16 w-full table-fixed text-left">
          <caption className="pb-4 text-left text-lg font-semibold text-ink md:text-base lg:text-lg">More Measurements</caption>
          <thead>
            <tr className="border-t border-hairline text-sm text-muted">
              <th scope="col" className="w-1/2 py-3 pr-4 font-normal md:w-1/3">Measure</th>
              <th scope="col" className="py-3 pr-4 font-normal md:pl-[0.667rem]">Vectorless</th>
              <th scope="col" className="py-3 font-normal md:pl-[1.333rem]">Vector</th>
            </tr>
          </thead>
          <tbody>
            {thesisData.measurements.map(({ measure, vectorless, vector }) => (
              <tr key={measure} className="border-t border-hairline align-top tabular-nums">
                <th scope="row" className="py-3 pr-4 font-normal text-ink/80">{measure}</th>
                <td className="py-3 pr-4 text-ink md:pl-[0.667rem]">{vectorless}</td>
                <td className="py-3 text-ink md:pl-[1.333rem]">{vector}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section">
        <h2>Which One to Use</h2>
        <div className="mt-10">
          {thesisData.recommendations.map(({ situation, setup, reason }) => (
            <div key={situation} className="row">
              <h3>{situation}</h3>
              <p className="text-ink">{setup}</p>
              <p className="max-w-[36rem] text-ink/80">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Limitations</h2>
        <NoteColumns notes={thesisData.limitations} />
      </section>
    </article>
  );
}
