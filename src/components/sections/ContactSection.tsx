import SplitSection from "@/components/SplitSection";
import { personalData } from "@/data/personal";
import { sectionIntros } from "@/data/sections";

const LINKEDIN_URL = "https://www.linkedin.com/in/wahyyuht/";

/** Closes the page in the shared split layout, with the email address as the main action. */
export default function ContactSection() {
  return (
    <SplitSection id="contact" intro={sectionIntros.contact}>
      <p className="text-lg text-ink/80 leading-relaxed">{personalData.contact.description}</p>

      <a
        href={`mailto:${personalData.email}`}
        className="mt-6 inline-block break-all text-2xl sm:text-3xl font-semibold tracking-tight text-ink underline decoration-hairline decoration-1 underline-offset-[6px] hover:text-accent hover:decoration-accent transition-colors"
      >
        {personalData.email}
      </a>

      <div className="mt-10 border-t border-hairline pt-6">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm text-muted hover:text-accent transition-colors"
        >
          Or find me on LinkedIn &#8599;
        </a>
      </div>
    </SplitSection>
  );
}
