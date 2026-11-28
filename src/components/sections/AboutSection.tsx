import RealTimeClock from "@/components/RealTimeClock";
import SplitSection from "@/components/SplitSection";
import { personalData } from "@/data/personal";
import { sectionIntros } from "@/data/sections";

/** Pairs Wahyu's biography with quick facts in the shared split layout. */
export default function AboutSection() {
  return (
    <SplitSection id="about" intro={sectionIntros.about}>
      <p className="text-lg body-text">{personalData.bio}</p>
      <p className="mt-4 text-lg body-text">My interests include {personalData.interests}.</p>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 border-t border-hairline pt-6">
        <div>
          <dt className="fact-label">Languages</dt>
          <dd className="fact-value">{personalData.languages}</dd>
        </div>
        <div>
          <dt className="fact-label">Personality</dt>
          <dd className="fact-value">{personalData.personality}</dd>
        </div>
        <div>
          <dt className="fact-label">Local time</dt>
          <dd className="fact-value"><RealTimeClock /></dd>
        </div>
      </dl>
    </SplitSection>
  );
}
