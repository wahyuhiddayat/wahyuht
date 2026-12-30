import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  paragraphs: string[];
  /** A figure or list that follows the text. */
  children?: ReactNode;
};

/** One titled part of a project article. */
export default function Section({ title, paragraphs, children }: SectionProps) {
  return (
    <section className="pt-12">
      <h2>{title}</h2>
      <div className="mt-3 space-y-4 text-ink/80">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
