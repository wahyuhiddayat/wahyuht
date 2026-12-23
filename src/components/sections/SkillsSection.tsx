import { skillsData } from "@/data/skills";

/** Lists the skill categories in a grid that is three columns wide on large screens. */
export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <dl className="columns mt-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillsData.map(({ title, skills }) => (
          <div key={title} className="border-t border-hairline pt-5">
            <dt className="font-semibold text-ink">{title}</dt>
            <dd className="mt-1 text-ink/80">{skills}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
