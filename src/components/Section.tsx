import type { ReactNode } from "react";

/** Spaces one titled section from the one above it, without a rule between them. */
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 pt-20 lg:pt-28">
      <h2>{title}</h2>
      <div className="mt-8 lg:mt-10">{children}</div>
    </section>
  );
}
