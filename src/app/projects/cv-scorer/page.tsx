import ProjectPage from "@/components/ProjectPage";
import Section from "@/components/Section";
import Snapshot from "@/components/Snapshot";
import { cvScorerData } from "@/data/cv-scorer";
import { createProjectMetadata } from "@/lib/project-metadata";

export const metadata = createProjectMetadata(cvScorerData);

/** Shows what the app returns, which cloud services it runs on, and how the AI service handles Gemini's responses. */
export default function CvScorerPage() {
  const { path, title, byline, lead, links, picture, problem, approach, services, deployment, aiService, limitations } =
    cvScorerData;

  return (
    <ProjectPage path={path} title={title} byline={byline} lead={lead} links={links}>
      <Snapshot photo={picture} ratio="aspect-video" isScreenshot isOpening className="mt-8" />
      <Section {...problem} />
      <Section {...approach}>
        <div className="-mt-4 space-y-4 text-ink/80">
          <ul className="list-disc space-y-3 pl-5">
            {services.map(({ name, explanation }) => (
              <li key={name}>
                <p>
                  <span className="text-ink">{name}:</span> {explanation}
                </p>
              </li>
            ))}
          </ul>
          <p>{deployment}</p>
        </div>
      </Section>
      <Section {...aiService} />
      <Section {...limitations} />
    </ProjectPage>
  );
}
