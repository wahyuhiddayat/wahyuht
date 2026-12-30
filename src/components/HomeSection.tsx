import type { ReactNode } from "react";

/** Sets a home page section's name in the left three columns of the page grid and its content in the other nine. */
export default function HomeSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 pt-20 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:pt-28">
      <h2 className="lg:col-span-3">{title}</h2>
      <div className="mt-6 lg:col-span-9 lg:mt-0">{children}</div>
    </section>
  );
}
