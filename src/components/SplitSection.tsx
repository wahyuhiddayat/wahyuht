import { ReactNode } from "react";
import type { SectionIntro } from "@/data/sections";

type SplitSectionProps = {
  id: string;
  intro: SectionIntro;
  /** A link or short note placed under the headline. */
  aside?: ReactNode;
  children: ReactNode;
};

/**
 * Renders the one layout every middle section shares: a sentence headline in the
 * left five columns, content in the right seven. Keeping a single split
 * gives the full-width page exactly two text edges.
 */
export default function SplitSection({ id, intro, aside, children }: SplitSectionProps) {
  return (
    <section id={id} className="section">
      <div className="split">
        <header className="split-intro">
          <h2 className="split-headline">{intro.headline}</h2>
          {aside && <div className="mt-4">{aside}</div>}
        </header>
        <div className="split-body">{children}</div>
      </div>
    </section>
  );
}
