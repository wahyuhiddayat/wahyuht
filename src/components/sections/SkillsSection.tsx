import SplitSection from "@/components/SplitSection";
import { skillsData } from "@/data/skills";
import { sectionIntros } from "@/data/sections";

/** Lists each skill category as a row: the category name, then its tools as plain text. */
export default function SkillsSection() {
  return (
    <SplitSection id="skills" intro={sectionIntros.skills}>
      <dl>
        {skillsData.map((category) => (
          <div key={category.title} className="row grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="fact-label mb-0 sm:pt-0.5">{category.title}</dt>
            <dd className="text-ink leading-relaxed [text-wrap:pretty]">{category.skills.split(",").map((skill) => skill.trim()).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
