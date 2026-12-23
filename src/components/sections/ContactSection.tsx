import Photo from "@/components/Photo";
import { personalData } from "@/data/personal";

/** Closes the page with a way to get in touch beside a graduation photo, with the text spanning the photo's height. */
export default function ContactSection() {
  const linkedIn = personalData.socials.find(({ label }) => label === "LinkedIn");

  return (
    <section id="contact" className="section grid gap-x-8 gap-y-10 lg:grid-cols-3">
      <div className="flex flex-col justify-between gap-10">
        <div>
          <h2>Contact</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{personalData.contact.description}</p>
        </div>
        <div>
          <p className="text-lg">
            <a href={`mailto:${personalData.email}`} className="text-link break-all">
              {personalData.email}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${personalData.email}`} className="button-solid">
              Send an email
            </a>
            {linkedIn && (
              <a href={linkedIn.url} target="_blank" rel="noopener noreferrer" className="button-outline">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
        <Photo
          photo={personalData.photos.graduation}
          sizes="(min-width: 2400px) 1000px, (min-width: 1920px) 900px, (min-width: 1280px) 800px, (min-width: 1024px) 64vw, 100vw"
        />
      </div>
    </section>
  );
}
