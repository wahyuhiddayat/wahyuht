import PhotoCollage, { type PhotoPlace } from "@/components/PhotoCollage";
import { personalData } from "@/data/personal";
import { cameraRoll } from "@/data/photos";

const PLACES: PhotoPlace[] = [
  { ratio: "aspect-square", className: "xl:left-0 xl:top-0 xl:w-[17.5rem]" },
  { ratio: "aspect-[3/4]", className: "w-5/6 xl:left-[19.5rem] xl:top-[2.5rem] xl:w-[11rem]" },
  { ratio: "aspect-[4/3]", className: "xl:left-[13rem] xl:top-[21.5rem] xl:w-[17.5rem]" },
  { ratio: "aspect-square", className: "xl:left-[32.5rem] xl:top-[4.5rem] xl:w-[24rem]" },
];

/** Closes the page on the email address beside the rest of the camera roll. */
export default function ContactSection() {
  const { email, contact } = personalData;

  return (
    <section id="contact" className="scroll-mt-20 pb-16 pt-20 lg:pt-28 xl:grid xl:grid-cols-12 xl:gap-x-8">
      <div className="xl:col-span-3">
        <h2>Contact</h2>
        <p className="mt-4">{contact.description}</p>
        <a href={`mailto:${email}`} className="text-link mt-1 inline-block py-1">
          {email}
        </a>
      </div>
      <div className="mt-12 xl:col-span-9 xl:mt-0">
        <h2 className="mb-6">{cameraRoll.title}</h2>
        <PhotoCollage photos={cameraRoll.photos} places={PLACES} height="xl:h-[37rem]" />
      </div>
    </section>
  );
}
